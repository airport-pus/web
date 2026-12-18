'use client';

import styled from 'styled-components';

// 헤더 아래까지 하늘을 채우는 첫 화면.
export const SkyHeroLayout = styled.section`
  position: relative;
  isolation: isolate;
  overflow: clip;
  height: 100svh;
  min-height: 600px;
  max-height: 1200px;
  margin-top: -60px;
  color: #fff;
  background: linear-gradient(#17539c, #3d87cf 43%, #c3e0f5 56%, #eef5fb 74%, #d5e6f5);

  .view { position: absolute; inset: 0; z-index: -1; opacity: 0; transition: opacity 900ms ease-out; }
  &[data-ready] .view { opacity: 1; }
  canvas { display: block; width: 100%; height: 100%; }

  .copy {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: calc(60px + clamp(28px, 8.5svh, 96px)) 24px 0;
    text-align: center;
  }
  h1 {
    color: inherit;
    font-size: clamp(34px, min(4.7vw, 8svh), 72px);
    font-weight: 700;
    line-height: 1.24;
    letter-spacing: -.035em;
    text-wrap: balance;
  }
  p {
    margin: clamp(12px, 2svh, 20px) 0 clamp(18px, 3svh, 30px);
    font-size: clamp(16px, 1.3vw, 19px);
    font-weight: 500;
    line-height: 1.6;
  }
  button {
    min-height: 54px;
    padding: 0 28px;
    border: 0;
    border-radius: 16px;
    background: #fff;
    color: #12385f;
    font: 600 17px/1 Pretendard, sans-serif;
    cursor: pointer;
    transition: background 160ms ease-out, transform 160ms ease-out;
  }
  button:hover { background: #e8f2fc; }
  button:active { transform: scale(.97); }
  :focus-visible { outline-color: #fff; }

  @media (max-width: 800px) {
    .copy { padding-top: calc(60px + clamp(24px, 7svh, 64px)); padding-inline: 20px; }
    h1 { font-size: clamp(27px, 8.2vw, 46px); }
    p { font-size: clamp(14px, 4vw, 17px); }
    button { min-height: 50px; font-size: 16px; }
  }
`;
