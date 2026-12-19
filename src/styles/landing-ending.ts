'use client';
import styled from 'styled-components';
import { landingTitle } from './hero';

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
    box-shadow: 0 14px 48px -10px rgb(0 0 0 / 30%);
  }
`;

export const LandingEnding = styled.div`
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  grid-template-rows: 1fr auto;
  min-height: 100svh;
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
    padding: 72px 20px 24px;
    text-align: center;
  }
  .closing-panel h2 {
    ${landingTitle}
    margin: 0 0 28px;
    color: #fff;
  }
  @media (min-width: 1151px) { .closing-panel h2 { font-size: 56px; } }
  .closing-panel br { display: none; }
  .stores { display: flex; justify-content: center; gap: 8px; }
  .stores > * {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 52px;
    padding: 0 22px;
    border: 0;
    border-radius: 14px;
    background: #fff;
    color: #191f28;
    font: 600 16px/1 Pretendard, sans-serif;
    text-decoration: none;
    white-space: nowrap;
    cursor: pointer;
    transition: background 160ms ease-out;
  }
  .stores > *:hover { background: #dfe3e8; }
  .stores svg { flex: none; width: 18px; height: 20px; }
  @media (max-width: 800px) { .closing-panel br { display: inline; } }
  @media (max-width: 540px) { .stores > * { padding: 0 clamp(12px, 4.4vw, 17px); font-size: 15px; } }
`;
