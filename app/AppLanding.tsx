import { HeroFrame, HeroIntro } from '../src/styles/hero';
import { LandingMain } from '../src/styles/landing-ending';
import HeroPhones from './HeroPhones';
import ProductStorySection from './ProductStorySection';

export default function AppLanding() {
  return (
    <LandingMain>
      <HeroFrame>
        <HeroIntro className="hero-intro">
          <h1>
            공항 정보는 한눈에,
            <br />
            여행 전 산들에서 시작하세요.
          </h1>
          <div className="hero-action">
            <p className="hero-desc">
              비행기 출발과 도착 시간부터 공항 혼잡도, 주차 정보까지{' '}
              <br />
              여행에 필요한 국내 공항 정보를 한곳에 모아, 산들과 가볍게 출발하세요.
            </p>
            <button className="download app-download">앱 다운로드</button>
          </div>
        </HeroIntro>
        <HeroPhones />
      </HeroFrame>
      <ProductStorySection />
    </LandingMain>
  );
}
