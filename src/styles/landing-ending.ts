'use client';
import styled from 'styled-components';

const revealMotion = '(min-height: 540px) and (prefers-reduced-motion: no-preference)';

// Keep the travel story above the stationary download panel as it scrolls away.
export const LandingMain = styled.main`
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
  background: #070c18;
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
    background: linear-gradient(#070c18 20%, #0c1a38 72%, #123068);
  }
  .closing-panel {
    position: relative;
    z-index: 2;
    display: grid;
    grid-template-columns: 1fr auto;
    align-content: end;
    align-items: end;
    column-gap: 40px;
    width: calc(100% - 48px);
    max-width: 1320px;
    margin-inline: auto;
    padding: clamp(96px, 20svh, 220px) 0 clamp(28px, 5svh, 52px);
  }
  .closing-panel h2 {
    font-size: clamp(44px, min(7vw, 13svh), 104px);
    font-weight: 800;
    line-height: 1.1;
    letter-spacing: -.04em;
    color: #fff;
  }
  .closing-panel p { grid-row: 2; margin: 14px 0 0; color: #a9b9d2; font-size: clamp(16px, 1.4vw, 20px); }
  .stores { grid-column: 2; grid-row: 1 / 3; display: flex; gap: 10px; }
  .stores > * {
    display: flex;
    align-items: center;
    gap: 13px;
    min-width: 176px;
    min-height: 64px;
    padding: 0 22px 0 18px;
    border: 1px solid rgb(255 255 255 / 34%);
    border-radius: 12px;
    background: #000;
    color: #fff;
    font: 600 20px/1.15 Pretendard, sans-serif;
    letter-spacing: -.01em;
    text-align: left;
    text-decoration: none;
    cursor: pointer;
    transition: border-color 160ms ease-out, background 160ms ease-out;
  }
  .stores small { display: block; margin-bottom: 2px; color: #c3cad6; font-size: 12px; font-weight: 500; letter-spacing: 0; }
  .stores > *:hover { border-color: #fff; background: #16181c; }
  .stores svg { flex: none; width: 26px; height: 28px; }
  @media (max-width: 800px) {
    .closing-panel { grid-template-columns: 1fr; width: calc(100% - 40px); }
    .stores { grid-column: 1; grid-row: 3; margin-top: 30px; }
    .stores > * { flex: 1; min-width: 0; min-height: 60px; gap: 10px; padding: 0 12px; font-size: clamp(14px, 4.3vw, 18px); white-space: nowrap; }
    .stores svg { width: 22px; }
  }
`;
