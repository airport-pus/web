'use client';

import styled from 'styled-components';

// 공항 안내판 한 벽을 그대로 첫 화면으로 쓴다. 작은 칸의 폭(--u) 하나로 모든 크기를 정한다.
export const FlapHeroLayout = styled.section`
  --tile: #1b61d1;
  --shade: #1957bf;
  --gap: #0d469f;
  --u: min(100vw / 21, (100svh - 176px) / 11.5);
  --big: 2;
  /* 칸 수가 짝수면 화면 한가운데가 칸 경계다. */
  --shift: .5;
  position: relative;
  display: flex;
  flex-direction: column;
  overflow: clip;
  min-height: 100svh;
  margin-top: -60px;
  padding-top: 60px;
  background: var(--gap);
  color: #fff;

  .sr { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; }
  .row { position: relative; display: flex; justify-content: center; height: var(--h); font-weight: 600; }
  .large { --w: calc(var(--u) * var(--big)); --h: calc(var(--w) * 1.25); --fs: calc(var(--w) * .8); font-weight: 800; }
  .small { --w: var(--u); --h: calc(var(--u) * 1.3); --fs: calc(var(--u) * .66); }
  .narrow { display: none; }
  /* 글자가 없는 칸도 화면 양 끝까지 이어진다. */
  .row::before, .lintel, .fill {
    content: '';
    position: absolute;
    inset: 0;
    background:
      linear-gradient(var(--gap) 1px, transparent 1px) 0 calc(var(--h) / 2 - .5px) / 100% var(--h),
      linear-gradient(90deg, var(--gap) 1.5px, transparent 1.5px calc(100% - 1.5px), var(--gap) calc(100% - 1.5px)) calc(50% + var(--w) * var(--shift)) 0 / var(--w) 100%,
      linear-gradient(var(--gap) 1.5px, var(--shade) 1.5px 50%, var(--tile) 50% calc(100% - 1.5px), var(--gap) calc(100% - 1.5px)) 0 0 / 100% var(--h);
  }
  .fill { position: relative; flex: 1; --w: var(--u); --h: calc(var(--u) * 1.3); }
  .lintel { --w: calc(var(--u) * var(--big)); --h: 60px; inset: 0 0 auto; height: 60px; }

  .cell {
    position: relative;
    flex: none;
    width: var(--w);
    height: 100%;
    border: 1.5px solid var(--gap);
    font-size: var(--fs);
    perspective: calc(var(--w) * 5);
    cursor: default;
    user-select: none;
  }
  .half { position: absolute; inset: 0 0 50%; overflow: hidden; background: var(--shade); color: #fff; backface-visibility: hidden; }
  .half b { display: block; height: calc(var(--h) - 3px); line-height: calc(var(--h) - 3px); font-weight: inherit; text-align: center; }
  .down { inset: 50% 0 0; background: var(--tile); border-top: 1px solid rgb(13 70 159 / 60%); }
  .down b { transform: translateY(calc(var(--h) / -2)); }
  .up.turn { transform-origin: 50% 100%; }
  .down.turn { transform-origin: 50% 0; }
  .half.calm { background: #f1f6fd; color: #0f3f8f; }
  .half.down.calm { background: #fff; }
  .half.alert { background: #f7c52b; color: #2b2205; }
  .half.down.alert { background: #ffd044; }
  .half img { display: block; width: 78%; height: 100%; margin: auto; object-fit: contain; }

  .foot {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    width: min(calc(var(--u) * 20), 100vw - 40px);
    margin: 0 auto;
    padding-block: clamp(18px, 3svh, 30px);
  }
  .foot p { margin: 0; font-size: clamp(16px, 1.35vw, 20px); font-weight: 500; line-height: 1.5; }
  .foot small { display: block; color: #c9dcfa; font-size: 13px; font-weight: 400; }
  .foot small button { border: 0; padding: 6px 4px; background: none; color: #fff; font: inherit; text-decoration: underline; text-underline-offset: 3px; cursor: pointer; }
  .foot > a {
    flex: none;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 56px;
    padding: 0 30px;
    text-decoration: none;
    border-radius: 6px;
    background: #fff;
    color: #0f3f8f;
    font: 700 18px/1 Pretendard, sans-serif;
    cursor: pointer;
    transition: background 160ms ease-out;
  }
  .foot > a:hover { background: #ffd044; color: #2b2205; }
  :focus-visible { outline-color: #fff; }

  @media (max-width: 800px) {
    --u: min(100vw / 15.6, (100svh - 236px) / 21.25);
    --big: 3;
    --shift: 0;
    .wide { display: none; }
    .narrow { display: flex; }
    .small, .fill { --h: calc(var(--u) * 2); }
    .small { --fs: calc(var(--u) * .8); font-weight: 700; }
    .small .extra { display: none; }
    .foot { flex-direction: column; align-items: stretch; gap: 14px; padding-block: 16px 20px; }
    .foot > a { min-height: 54px; }
  }
`;
