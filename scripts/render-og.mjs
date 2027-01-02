// Run "node scripts/render-og.mjs" when the logo or homepage artwork changes.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';
import { skyGrain } from './sky-textures.mjs';

const asset = (path, type) =>
  `data:${type};base64,${readFileSync(new URL('../' + path, import.meta.url)).toString('base64')}`;

const grain = await skyGrain();
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.setContent(`<!DOCTYPE html>
    <html lang="ko">
    <meta charset="utf-8">
    <style>
      @font-face {
        font-family: Pretendard;
        font-weight: 100 900;
        src: url("${asset('app/fonts/PretendardVariable.woff2', 'font/woff2')}");
      }
      body {
        margin: 0;
        height: 100vh;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background: linear-gradient(#fff 12%, #f3f9ff 78%, #e1f1ff);
        color: #191919;
        font: 570 44px/1.2 Pretendard;
        letter-spacing: -.035em;
      }
      body::before {
        content: "";
        position: absolute;
        inset: 0;
        z-index: -1;
        background: url("data:image/webp;base64,${grain.toString('base64')}");
        opacity: .2;
      }
      .mascot {
        position: relative;
        width: 198px;
        margin-bottom: 32px;
      }
      .mascot::after {
        content: "";
        position: absolute;
        bottom: -1%;
        left: 21%;
        width: 58%;
        height: 9%;
        background: #437ae733;
        border-radius: 50%;
        filter: blur(10px);
        z-index: -1;
      }
      svg { display: block; }
      img { margin-bottom: 31px; }
    </style>
    <div class="mascot">
      <svg viewBox="250 566 483 401">
        <image href="${asset('public/brand/cast.png', 'image/png')}" width="1536" height="1024"/>
      </svg>
    </div>
    <img src="${asset('public/brand/wordmark.svg', 'image/svg+xml')}" width="498" alt="Sandeul">
    나만의 든든한 공항 비서
    </html>`);
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: fileURLToPath(new URL('../public/brand/sandeul-og.png', import.meta.url)) });
} finally {
  await browser.close();
}
