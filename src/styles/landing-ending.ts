'use client';
import styled from 'styled-components';

const revealMotion = '(min-height: 540px) and (prefers-reduced-motion: no-preference)';

// Keep the travel story above the stationary download panel as it scrolls away.
export const LandingMain = styled.main`
  padding-bottom: 60px;
  @media ${revealMotion} {
    position: relative;
    z-index: 1;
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
  background: #0a0f1a;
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
    background:
      radial-gradient(90% 46% at 50% 100%, rgb(58 110 178 / 34%), transparent),
      linear-gradient(#0a0f1a 30%, #0f1c33);
  }
  .closing-panel {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: clamp(64px, 12svh, 130px) 20px clamp(32px, 6svh, 72px);
    text-align: center;
  }
  .closing-panel h2 {
    margin: 0 0 clamp(26px, 4.4svh, 44px);
    font-size: clamp(36px, min(5.6vw, 9svh), 80px);
    font-weight: 700;
    line-height: 1.2;
    letter-spacing: -.035em;
    color: #fff;
  }
  .stores {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 10px;
  }
  .stores > * {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    min-height: 58px;
    padding: 0 26px 0 22px;
    border: 0;
    border-radius: 16px;
    background: #fff;
    color: #101826;
    font: 600 17px/1 Pretendard, sans-serif;
    text-decoration: none;
    cursor: pointer;
    transition: background 160ms ease-out, transform 160ms ease-out;
  }
  .stores > *:hover { background: #dceafa; }
  .stores > *:active { transform: scale(.97); }
  .stores svg { flex: none; }
  @media (max-width: 540px) {
    .stores { width: 100%; max-width: 340px; }
    .stores > * { flex: 1; justify-content: center; min-height: 54px; padding: 0 12px; font-size: 15px; white-space: nowrap; }
  }
`;
