'use client';
import styled from 'styled-components';

const revealMotion = '(min-height: 540px) and (prefers-reduced-motion: no-preference)';

// Keep the travel story above the stationary download panel as it scrolls away.
export const LandingMain = styled.main`
  /* 투명한 헤더 뒤까지 흰 바탕을 잇는다. 푸터의 어두운 바탕이 비치지 않게 한다. */
  margin-top: -60px;
  padding-top: 60px;

  @media ${revealMotion} {
    position: relative;
    z-index: 1;
    overflow: clip;
    background: #fff;
    border-radius: 0 0 clamp(28px, 5vw, 60px) clamp(28px, 5vw, 60px);
    box-shadow: 0 14px 48px -10px rgb(29 51 81 / 16%);
  }
`;

export const LandingEnding = styled.div`
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: min(88svh, 960px);
  background: #14171c;
  color: #f9fafb;

  @media ${revealMotion} {
    position: sticky;
    bottom: 0;
    z-index: 0;

    /* Continue the dark surface behind the rounded corners at the last scroll position. */
    &::before {
      content: '';
      position: absolute;
      inset: -64px 0 calc(100% - 2px);
      background: inherit;
      pointer-events: none;
    }

    /* Let hash links and keyboard focus scroll covered controls into view. */
    &:target, &:has(:focus-visible) { position: relative; }
  }

  .night {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    pointer-events: none;
    background: #14171c;
  }
  .closing-panel {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: clamp(80px, 14svh, 150px) 20px clamp(36px, 7svh, 72px);
    text-align: center;
  }
  .app-icon { display: block; width: 88px; height: 88px; border-radius: 22px; }
  .closing-panel h2 {
    margin: 28px 0 32px;
    font-size: clamp(34px, min(4.2vw, 7.5svh), 60px);
    font-weight: 700;
    line-height: 1.32;
    letter-spacing: -.03em;
    color: #fff;
  }
  .closing-panel p { margin: 18px 0 0; color: #9ea7b3; font-size: 15px; }
  .stores { display: flex; justify-content: center; gap: 10px; }
  .stores > * {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    min-width: 168px;
    min-height: 58px;
    padding: 0 24px;
    border: 0;
    border-radius: 16px;
    background: #2b303a;
    color: #fff;
    font: 600 17px/1 Pretendard, sans-serif;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 160ms ease-out;
  }
  .stores > *:hover { background: #3a404c; }
  .stores svg { flex: none; width: 20px; height: 22px; }
  @media (max-width: 540px) {
    .stores { width: 100%; max-width: 360px; }
    .stores > * { flex: 1; min-width: 0; min-height: 54px; padding: 0 10px; font-size: 15px; }
    .app-icon { width: 76px; height: 76px; border-radius: 19px; }
  }
`;
