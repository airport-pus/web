'use client';
import styled from 'styled-components';
import { withBasePath } from '../site-path';

export const SiteFooter = styled.footer`
  position: relative;
  z-index: 1;
  color: #a5adba;
  font-size: 13px;
  line-height: 1.8;
  .footer-wordmark {
    position: relative;
    overflow: hidden;
    width: min(95%, 148svh, 1760px);
    aspect-ratio: 180 / 31;
    margin-inline: auto;
    background: linear-gradient(#ffffff38, #ffffff12);
    mask: url('${withBasePath('/brand/wordmark.svg')}') center 31% / 100% auto no-repeat;
  }
  @media (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference) {
    .footer-wordmark::after {
      content: '';
      position: absolute;
      inset: 0 auto auto 0;
      width: clamp(240px, 36vw, 600px);
      aspect-ratio: 1;
      background: radial-gradient(closest-side, #fff4, #ffffff30 38%, transparent);
      transform: translate(var(--spot, -100%, -100%)) translate(-50%, -50%);
      pointer-events: none;
      opacity: 0;
      transition: opacity 360ms ease-out;
    }
    .footer-wordmark:hover::after {
      opacity: 1;
      transition-duration: 160ms;
    }
  }
  .section-shell {
    width: calc(100% - 48px);
    max-width: 1320px;
    margin-inline: auto;
    padding: clamp(14px, 2.4svh, 32px) 0;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .footer-brand {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .footer-brand img { filter: brightness(0) invert(1); opacity: .9; }
  nav {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    column-gap: clamp(14px, 2vw, 28px);
    color: #ced3db;
    font-size: 14px;
  }
  a {
    display: inline-flex;
    align-items: center;
    min-height: 40px;
    text-decoration: none;
  }
  a:hover { color: #fff; }
  @media (min-width: 761px) and (max-width: 1024px) {
    nav { font-size: 13px; }
    .footer-brand { gap: 10px; font-size: 12px; }
  }
  @media (max-width: 760px) {
    .section-shell { flex-direction: column-reverse; width: calc(100% - 32px); }
    .footer-brand { gap: 10px; font-size: 12px; }
    .footer-brand img { width: 90px; height: auto; }
    nav { font-size: clamp(12px, 3.4vw, 13px); column-gap: 10px; }
  }
  @media (max-width: 350px) {
    .section-shell { width: calc(100% - 24px); }
    .footer-brand { gap: 6px; }
    .footer-brand img { width: 84px; }
  }
`;
