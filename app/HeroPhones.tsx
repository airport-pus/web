'use client';

import styled, { keyframes } from 'styled-components';
import { withBasePath } from '../src/site-path';
import { CrowdScreen, FlightScreen, HomeScreen } from './AppScreens';
import PhoneMockup from './PhoneMockup';

const rise = keyframes`from { transform: translateY(110px); opacity: 0; } to { transform: none; opacity: 1; }`;
const notice = keyframes`from { transform: translateY(-18px) scale(.94); opacity: 0; } to { transform: none; opacity: 1; }`;

const Stage = styled.div`
  position: relative;
  overflow: hidden;
  container-type: size;
  width: calc(100% - 80px);
  max-width: 1320px;
  margin: 0 auto;
  border-radius: 32px;
  background: #e8f1fd;

  .phones {
    position: absolute;
    top: clamp(28px, 9cqh, 60px);
    left: 50%;
    display: flex;
    align-items: flex-start;
    gap: clamp(20px, 5cqw, 72px);
    transform: translateX(-50%);
  }
  .phone > div:first-child { width: 100%; margin: 0; }
  .phone { position: relative; z-index: 1; flex: none; width: clamp(250px, 25cqw, 330px); }
  .phone.side { z-index: 0; width: clamp(220px, 21cqw, 280px); margin-top: clamp(40px, 13cqh, 84px); }

  .notice {
    position: absolute;
    z-index: 1;
    top: 16px;
    left: 50%;
    display: flex;
    align-items: center;
    gap: 12px;
    width: 112%;
    margin-left: -56%;
    padding: 14px 16px;
    border-radius: 20px;
    background: #fff;
    box-shadow: 0 14px 36px rgb(25 60 110 / 20%);
    color: #4e5968;
    font-size: 14px;
    line-height: 1.4;
  }
  .notice img { flex: none; width: 42px; height: 42px; border-radius: 11px; }
  .notice strong { display: block; color: #191f28; font-size: 15px; font-weight: 700; }

  @media (prefers-reduced-motion: no-preference) {
    .phone { animation: ${rise} 900ms cubic-bezier(.16, 1, .3, 1) both; }
    .phone.side { animation-delay: 140ms; }
    .notice { animation: ${notice} 520ms cubic-bezier(.2, 1.1, .3, 1) 1300ms both; }
  }
  @media (max-width: 800px) {
    width: calc(100% - 40px);
    border-radius: 24px;
    .phone { width: min(66cqw, 280px); }
    .phone.side { display: none; }
    .notice { top: 6px; width: 104%; margin-left: -52%; padding: 10px 12px; border-radius: 16px; font-size: 12.5px; gap: 10px; white-space: nowrap; }
    @media (max-width: 350px) { .notice { width: 122%; margin-left: -61%; } }
    .notice img { width: 36px; height: 36px; }
    .notice strong { font-size: 14px; }
  }
`;

export default function HeroPhones() {
  return (
    <Stage role="img" aria-label="운항정보, 내 항공권, 공항 혼잡도를 보여주는 산들 앱 화면 예시">
      <div className="phones" aria-hidden="true">
        <div className="phone side"><PhoneMockup><FlightScreen /></PhoneMockup></div>
        <div className="phone">
          <PhoneMockup><HomeScreen /></PhoneMockup>
          <div className="notice">
            <img src={withBasePath('/brand/app-icon.svg')} alt="" />
            <span><strong>곧 탑승을 시작해요</strong>제주행 KE1533 · 4번 탑승구</span>
          </div>
        </div>
        <div className="phone side"><PhoneMockup><CrowdScreen /></PhoneMockup></div>
      </div>
    </Stage>
  );
}
