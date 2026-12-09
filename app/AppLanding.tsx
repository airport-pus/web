'use client';

import styled from 'styled-components';
import PhoneMockup from './PhoneMockup';
import ProductStorySection from './ProductStorySection';

const Intro = styled.section`
  padding: 88px 24px 110px;
  background: white;
  text-align: center;

  h1 {
    font-size: clamp(38px, 6vw, 64px);
    line-height: 1.2;
  }

  p {
    margin: 20px auto 30px;
    font-size: 19px;
    line-height: 1.65;
  }

  .app-download {
    display: inline-flex;
    align-items: center;
    height: 56px;
    padding: 0 28px;
    border: 0;
    border-radius: 16px;
    background: var(--blue);
    color: white;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }

  .app-download:hover { filter: brightness(1.05); }

  .phone-stage {
    width: min(300px, 70vw);
    margin: 64px auto 0;
  }

  .phone-stage > div {
    width: 100%;
    margin: 0;
    box-shadow: 0 30px 80px rgb(18 33 74 / 16%);
  }

  @media (max-width: 760px) {
    padding: 56px 24px 80px;
    p { font-size: 17px; }
  }
`;

export default function AppLanding() {
  return (
    <main>
      <Intro aria-labelledby="intro-title">
        <h1 id="intro-title">집을 나서기 전에<br />공항이 먼저 보여요</h1>
        <p>내 비행기 출발 시각부터 보안검색 줄까지<br />오늘 이용할 공항을 산들에서 살펴보세요.</p>
        <button type="button" className="app-download">앱 다운로드</button>
        <div className="phone-stage"><PhoneMockup /></div>
      </Intro>
      <ProductStorySection />
    </main>
  );
}
