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
  display: grid;
  grid-template-rows: 1fr auto;
  min-height: 72svh;
  background: #101216;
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

  .closing-panel {
    display: flex;
    flex-direction: column;
    justify-content: center;
    /* Keep the original panel height on short displays, independent of the copy. */
    min-height: calc(13.5svh + min(5.85svh, 46.8px) + 156.75px);
    padding: clamp(60px, 16svh, 160px) 16px 0;
    text-align: center;
  }
  .closing-panel h2 {
    margin: 0 0 clamp(18px, 2.8svh, 24px);
    font-size: clamp(27px, min(7.7vw, 5.2svh), 40px);
    font-weight: 600;
    line-height: 1.28;
    letter-spacing: -.035em;
    color: inherit;
  }
  .store-picker {
    position: relative;
    z-index: 2;
    width: fit-content;
    margin-inline: auto;
  }
  summary {
    display: flex;
    align-items: center;
    gap: 9px;
    min-height: 52px;
    padding: 0 25px;
    border-radius: 100px;
    background: #fff;
    color: #0b1525;
    font-size: 16px;
    font-weight: 600;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary:hover, details[open] summary { background: #e9eaec; }
  .store-options {
    position: absolute;
    top: calc(100% + 10px);
    left: 50%;
    transform: translateX(-50%);
    display: flex;
    gap: 8px;
    width: max-content;
  }
  .store-options > * {
    background: #24272d;
    color: inherit;
    font: inherit;
    font-size: 14px;
    border: 1px solid #40444c;
    border-radius: 12px;
    padding: 6px 16px;
    text-decoration: none;
    cursor: pointer;
  }
  @media (max-width: 940px) {
    .closing-panel { padding-block: clamp(52px, 12svh, 100px) 46px; }
  }
`;
