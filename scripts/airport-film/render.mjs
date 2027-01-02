// Run from the project root with Node, Playwright Chromium and FFmpeg installed.
import { chromium } from 'playwright';
import ts from 'typescript';
import { mkdir, readFile, writeFile, rename } from 'node:fs/promises';
import { spawn } from 'node:child_process';
import { once } from 'node:events';

const fps = 60;
const duration = 15;
const destination = 'dist/airport';
const assets = {
  '/': 'scripts/airport-film/scene.html',
  '/scene.css': 'scripts/airport-film/scene.css',
  '/faces.js': 'src/companions.ts',
  '/motion.js': 'scripts/airport-film/motion.ts',
  '/fonts/PretendardVariable.woff2': 'app/fonts/PretendardVariable.woff2',
  '/brand/morning-180.png': 'public/brand/morning-180.png',
};

// Seconds and progress in the original sequence. Leave time to read both replies.
const cues = [
  [0,0], [.42,0], [1.6,.09], [2.35,.161], [4.42,.383], [5.3,.465],
  [6.3,.55], [8.1,.69], [8.48,.705], [9.55,.798], [11.35,.86],
  [12.8,.985], [14.35,1], [15,1],
];
function progress(seconds) {
  const i = cues.findIndex(([end]) => end > seconds);
  const [start, from] = cues[i-1], [end, to] = cues[i];
  return from + (to-from)*(seconds-start)/(end-start);
}

const browser = await chromium.launch();
let ffmpeg;
try {
  const page = await browser.newPage({viewport:{width:1920,height:1080}});
  await page.route('**/*', async route => {
    const path = new URL(route.request().url()).pathname;
    const file = assets[path];
    if (!file) return route.abort();
    if (!file.endsWith('.ts')) return route.fulfill({path:file});
    const body = ts.transpile(await readFile(file,'utf8'), {target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext});
    return route.fulfill({contentType:'text/javascript',body});
  });
  await page.goto('http://film.local/');
  await page.evaluate(async () => {
    const {createTimeline} = await import('/motion.js');
    const {createCompanionRenderer} = await import('/faces.js');
    const scene = document.querySelector('.scene');
    const draw = createTimeline(scene);
    const {actors,render} = createCompanionRenderer(scene);
    actors.forEach(a => a.visible = true);
    window.paint = ([seconds,progress]) => {
      draw(progress);
      render(1700+seconds*1000,false);
    };
    for (let i=-36; i<=0; i++) window.paint([i/60,0]);
    await document.fonts.ready;
    await Promise.all([...document.images].map(img=>img.decode()));
  });
  const cdp = await page.context().newCDPSession(page);
  const frame = async () => Buffer.from((await cdp.send('Page.captureScreenshot',{
    format:'png',optimizeForSpeed:true,
  })).data,'base64');
  const first = await frame();
  if (first.readUInt32BE(16)!==1920 || first.readUInt32BE(20)!==1080) throw Error('Unexpected frame size');
  await page.evaluate(data => {
    const cover = new Image();
    cover.src = 'data:image/png;base64,'+data;
    cover.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;opacity:0';
    document.body.append(cover);
    window.wrap = mix => {cover.style.opacity = String(mix);};
    return cover.decode();
  }, first.toString('base64'));
  await mkdir('dist', { recursive: true });
  const file = 'dist/airport.tmp.mp4';
  ffmpeg=spawn('ffmpeg', ['-y','-loglevel','error','-f','image2pipe','-framerate',String(fps),
    '-vcodec','png','-i','pipe:0','-an','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p',
    '-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-c:v','libx264',
    '-crf','15','-preset','fast','-movflags','+faststart',file], {stdio:['pipe','ignore','inherit']});
  const done = once(ffmpeg,'close');
  for (let i=0;i<duration*fps;i++) {
    const t=i/fps;
    await page.evaluate(([t,p])=>{
      window.paint([t,p]);
      if(t>=14.35) {
        const q=Math.min(1,(t-14.35)/.6);
        window.wrap(q*q*(3-2*q));
      }
    }, [t,progress(t)]);
    if(!ffmpeg.stdin.write(await frame())) await once(ffmpeg.stdin,'drain');
    if(i%120===0) console.log(i,'/',fps*duration);
  }
  ffmpeg.stdin.end();
  if ((await done)[0] !== 0) throw Error('FFmpeg failed');
  await rename(file,destination+'.mp4');
  const sharp = (await import('sharp')).default;
  await writeFile(destination+'.png',await sharp(first).png({compressionLevel:9}).toBuffer());
} finally {
  ffmpeg?.kill();
  await browser.close();
}
