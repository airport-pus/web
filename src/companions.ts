// The body has a fixed studio light. Project the eyes and the two trails
// separately so that turning the head changes their spacing and depth.
export function mountCompanions(root: HTMLElement, reduced: MediaQueryList, signal: AbortSignal) {
  const greeting = root.querySelector<HTMLElement>('.greeting')!;
  const actors = Array.from(root.querySelectorAll<HTMLCanvasElement>('.companion canvas'))
    .map((canvas, index) => ({
      canvas, index, ctx: canvas.getContext('2d'), visible: false,
      resting: canvas.parentElement!.classList.contains('resting'), time: 0,
      yaw: 0, pitch: 0, roll: -.14
    }));
  const { sin, cos, exp, PI } = Math;
  const sprite = document.createElement('canvas');
  sprite.width = sprite.height = 480;
  const light = sprite.getContext('2d');
  if (!light) return;
  light.scale(3,3);
  light.translate(80,80);
  light.beginPath();
  light.arc(0,0,78,0,2*PI);
  light.clip();
  light.fillStyle = '#edefff';
  light.fillRect(-80,-80,160,160);
  function glow(x:number,y:number,r:number,color:string) {
    const g = light!.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(.43,color+'b0');
    g.addColorStop(1,color+'00');
    light!.fillStyle = g;
    light!.fillRect(-80,-80,160,160);
  }
  glow(-66,35,99,'#96baff');
  glow(52,56,85,'#9db9ff');
  glow(-15,84,88,'#b6a0f6');
  glow(71,-38,79,'#c9f2e7');
  glow(2,-30,52,'#f9f8ff');
  const rim = light.createRadialGradient(0,0,0,0,0,78);
  rim.addColorStop(0,'#fff0');
  rim.addColorStop(.78,'#fff0');
  rim.addColorStop(.91,'#94a0eb18');
  rim.addColorStop(.985,'#ffffff60');
  rim.addColorStop(1,'#ffffffdd');
  light.fillStyle = rim;
  light.fillRect(-80,-80,160,160);

  // Time is measured from the first visible frame, independent of input.
  let raf = 0, lastTime = 0;
  function glide(time:number, start:number, end:number) {
    const u = Math.max(0, Math.min(1, (time-start)/(end-start)));
    return u*u*(3-2*u);
  }
  const intersect = new IntersectionObserver(entries=>{
    for(const entry of entries) {
      const actor=actors.find(a=>a.canvas===entry.target);
      if (actor) actor.visible=entry.isIntersecting;
    }
    wake();
  });
  actors.forEach(a=>intersect.observe(a.canvas));
  function wake() {
    if(!raf && !signal.aborted) raf=requestAnimationFrame(render);
  }
  reduced.addEventListener('change',wake,{signal});

  function render(now:number) {
    raf=0;
    const dt=lastTime ? Math.min(.05,(now-lastTime)/1000) : 0;
    lastTime=now;
    const still=reduced.matches;
    let active=false;
    for(const a of actors) {
      const {ctx:c,canvas,index}=a;
      if(!c || !a.visible) continue;
      const hero=index===0;
      const {resting}=a;
      if(still && resting) {
        delete canvas.parentElement!.dataset.live;
        if(hero) greeting.style.removeProperty('translate');
        continue;
      }
      active=true;
      if (!still) a.time+=dt;
      const t=still ? 0 : resting ? a.time : now/1000+index*1.7;
      const phase=t%7.2;
      const pose=(start:number,peak:number,hold:number,end:number)=>
        glide(phase,start,peak)-glide(phase,hold,end);
      // Doze, lift out of the pillow, look at the logo, wink and settle.
      const nod=resting ? pose(.24,1.28,1.45,2.05) : 0;
      const awake=resting ? pose(2.12,2.5,5.33,6.14) : 1;
      const glance=resting ? pose(2.75,3.12,3.5,3.95) : 0;
      const hop=resting ? pose(3.95,4.18,4.24,4.59) : 0;
      const wink=still || (resting ? phase>4.1 && phase<4.97 : t%6.8>6.1);
      const targetX=resting ? .06-.41*glance : .24*sin(t*1.1);
      const targetY=resting ? -.13+.22*nod+.07*awake : .08*sin(t*1.6)-.08;
      const ease=still?1:1-exp(-12*dt);
      const roll=wink?-.26:resting?-.18-.14*nod+.21*awake-.23*glance:-.07+targetX*.32+sin(t*2)*.045;
      a.yaw+=((wink ? .12 : targetX)-a.yaw)*ease;
      a.pitch+=((wink?-.1:targetY)-a.pitch)*ease;
      a.roll+=(roll-a.roll)*ease;
      const bob=still?0:resting?2*sin(4*PI*phase/7.2)+4*nod-8*awake-7*hop:5*sin(2.6*t)-9;
      if(hero) {
        greeting.style.translate=(-4*glance+3*hop).toFixed(2)+'% 0';
        greeting.style.setProperty('--shade',String(.94+bob*.009));
      }
      c.setTransform(2,0,0,2,0,0);
      c.clearRect(0,0,240,240);
      c.translate(120-4*glance,128+bob);
      c.save();
      c.rotate(a.roll+.2);
      // Two flexible contrails, each with a slightly delayed tip.
      for(const i of [0,1]){
        c.save();
        c.translate(-38-i*17-a.yaw*14,-54+i*18-a.pitch*12);
        c.rotate(-.75+.1*sin(3*t-i)+(resting ? .13*hop-.09*nod : 0));
        const tail=c.createLinearGradient(-8,-40,7,0);
        tail.addColorStop(0,'#ddfaf0');
        tail.addColorStop(.36,'#bce4e7');
        tail.addColorStop(1,'#809ee6');
        c.fillStyle=tail;
        c.beginPath();
        c.moveTo(-13,9);
        c.lineTo(-9,-29);
        c.bezierCurveTo(-8,-42,9,-42,10,-29);
        c.lineTo(15,9);
        c.fill();
        c.restore();
      }
      c.restore();
      c.drawImage(sprite,-80,-80,160,160);
      c.rotate(a.roll);
      const blink=still || wink ? 0 : resting
        ? Math.max(1-awake,pose(2.59,2.66,2.69,2.8))
        : Math.pow(Math.max(0,cos(2*PI*(t+.45)/3.65)),170);
      for(const side of [-1,1]){
        const angle=a.yaw+side*.247;
        const depth=cos(angle)*cos(a.pitch);
        c.save();
        c.translate(79*sin(angle)*cos(a.pitch),78*sin(a.pitch));
        c.scale(.5+.5*depth,1);
        if(resting) {
          c.save();
          c.translate(13*side,15);
          c.scale(1,.58);
          const blush=c.createRadialGradient(0,0,0,0,0,16);
          blush.addColorStop(0, wink ? '#ff789f85' : '#ff8da96b');
          blush.addColorStop(.52,'#ff94b13b');
          blush.addColorStop(1,'#ff94b100');
          c.fillStyle=blush;
          c.fillRect(-16,-16,32,32);
          c.restore();
        }
        c.shadowBlur=10;
        c.shadowOffsetY=3;
        c.shadowColor='#11143848';
        if((wink && side===-1) || blink>.75) {
          c.lineWidth=4.5;
          c.lineCap='round';
          c.strokeStyle='#20212c';
          c.beginPath();
          c.moveTo(-9,3);
          c.quadraticCurveTo(0,blink>.75?3:-10,9,3);
          c.stroke();
        } else {
          c.scale(1,(1-.95*blink)*(.85+.15*depth));
          const eye=c.createRadialGradient(-3,-10,1,0,0,17);
          eye.addColorStop(0,'#484855');
          eye.addColorStop(.78,'#171923');
          eye.addColorStop(1,'#404555');
          c.fillStyle=eye;
          c.beginPath(); c.ellipse(0,0,9.5,15.8,0,0,2*PI); c.fill();
          c.shadowColor='transparent';
          c.fillStyle='#fff';
          c.beginPath(); c.arc(-2.7-a.yaw*2,-8-a.pitch*2,3,0,2*PI); c.fill();
        }
        c.restore();
      }
      if (!canvas.parentElement!.hasAttribute('data-live')) canvas.parentElement!.dataset.live='';
    }
    if(active && !still) wake();
  }
  signal.addEventListener('abort',()=>{
    cancelAnimationFrame(raf);
    intersect.disconnect();
    actors.forEach(a=>delete a.canvas.parentElement!.dataset.live);
    greeting.style.removeProperty('translate');
    greeting.style.removeProperty('--shade');
  },{once:true});
}
