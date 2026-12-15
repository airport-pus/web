'use client';
import styled from 'styled-components';

export const LandingEnding = styled.div`
  display: grid;
  grid-template-rows: 1fr auto;
  margin-top: 60px;
  min-height: calc(100svh - 60px);

  background: #fff;

  .closing-panel {
    display: grid;
    place-items: center;
    padding: clamp(48px, 10svh, 150px) 20px;
  }
  @media (max-width: 760px) { .closing-panel { padding: 32px 16px; } }
  .closing-content p {margin:18px 0 32px;color:#4e5968;font-size:19px}
  .closing-content { text-align: center; }
  .closing-content h2 {
    font-weight: 700;
    letter-spacing: -.02em;
    margin: 0;
    font-size: clamp(32px, 4.6vw, 54px);
    line-height: 1.3;
    color: var(--ink);
  }
  .store-picker { width: fit-content; margin: 0 auto; }
  summary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: fit-content;
    margin: 0 auto;
    min-height: 56px;
    padding: 0 28px;
    border-radius: 16px;
    background: #3182f6;
    color: white;
    font-size: 17px;
    font-weight: 700;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary span { font-size: 22px; line-height: 1; }
  details[open] summary span { transform: rotate(90deg); }
  .store-options { display: flex; gap: 8px; justify-content: center; margin-top: 12px; }
  .store-options > * {
    background: #fff; color: #343b45; font: inherit; font-size: 14px;
    border: 1px solid #e3e6e9; border-radius: 12px; padding: 10px 16px;
    text-decoration: none; cursor: pointer;
  }
`;
