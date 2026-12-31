import type { Metadata } from 'next';
import { SiteHeader } from '../src/styles/header';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';
import { withBasePath } from '../src/site-path';
import { Mascot } from './AirportScene';
import PhoneShowcase from './PhoneShowcase';
import ServiceOverview from './ServiceOverview';
import SiteInfo from './SiteInfo';
import SavedTripRoom from './TripRoom';
import SiteFooter from './SiteFooter';
import IntroMotion from './IntroMotion';
import './intro.css';

const homeUrl = 'https://airport-pus.github.io/web/';
const title = '산들';
const description = '나만의 든든한 공항 비서';
const shareImage = {
  url: new URL('brand/sandeul-og.png', homeUrl).href,
  width: 1200,
  height: 600,
  type: 'image/png',
  alt: '비행기 타는 날, 집에서 탑승구까지. 문구 아래에 산들 로고와 동그란 산들 캐릭터가 나란히 있어요.',
};

export const metadata: Metadata = {
  alternates: { canonical: homeUrl },
  openGraph: {
    type: 'website',
    siteName: '산들',
    locale: 'ko_KR',
    url: homeUrl,
    title,
    description,
    images: [shareImage],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: [{ url: shareImage.url, alt: shareImage.alt }],
  },
};

const wordmark = withBasePath('/brand/wordmark.svg');
const appIcon = withBasePath('/brand/morning-180.png');

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader className="top">
        <div className="shell">
          <a className="brand" href="#" aria-label="산들 홈">
            <img className="brand-icon" src={appIcon} alt="" width="32" height="32" />
            <img src={wordmark} alt="" width="90" height="32" />
          </a>
          <nav aria-label="주요 메뉴">
            <button type="button" id="mcp-button" className="mcp-connect">
              MCP
            </button>
            <button type="button" className="app-download">
              앱 다운로드
            </button>
          </nav>
        </div>
      </SiteHeader>
      <div className="introPage">
        <IntroMotion/>
        <main>
          <section className="opening shell">
            <div className="greeting" aria-hidden="true"><Mascot face="nap" /></div>
            <h1 className="signature">
              <span>나만의 든든한 공항 비서</span>
              <img className="brand" src={wordmark} width="180" height="64" alt="Sandeul" />
            </h1>
            <p className="tagline">공항 정보도, 여행 일정도 산들과 채팅으로</p>
            <div className="actions">
              <a className="action" href="#features">
                산들 시작하기
                <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
                  <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <PhoneShowcase/>
          </section>
          <ServiceOverview />
          <SiteInfo />
          <section id="download" className="download-section" aria-labelledby="download-title">
            <h2 id="download-title">다음 여행은<br /> 산들과 함께 떠나요</h2>
            <p>나만의 공항 비서, 곧 앱으로 만나요.</p>
            <button type="button" className="app-download">산들 앱 다운로드</button>
          </section>
          <SavedTripRoom />
        </main>
        <SiteFooter />
      </div>
      <Toast id="ai-toast" role="status" aria-live="polite" />
      <LandingRuntime />
    </div>
  );
}
