import type { Metadata } from 'next';
import { SiteHeader } from '../src/styles/header';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';
import { withBasePath } from '../src/site-path';
import { Mascot } from './AirportScene';
import PhoneShowcase from './PhoneShowcase';
import TravelFeatures from './TravelFeatures';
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

const updates = [
  {
    date: '2026-12-29',
    title: '여행방에서 일정을 등록할 수 있어요',
    body: '‘내 여행방 열기’에서 날짜와 시간, 장소를 입력하면 일정표에 시간순으로 정리돼요. 일정은 현재 브라우저에 저장되고, 알림을 설정해 캘린더로 옮길 수 있어요.',
  },
  {
    date: '2026-12-28',
    title: '홈페이지 첫 화면을 새롭게 단장했어요',
    body: '상단에 산들 앱 아이콘과 영문 로고를 나란히 배치했어요. 첫 화면에서는 목베개를 한 산들이 반겨요.',
  },
  {
    date: '2026-12-20',
    title: '출발 알림 설정 과정을 애니메이션으로 소개해요',
    body: '채팅으로 알림을 요청하고 출발 1시간 전에 알림을 받는 과정을 애니메이션으로 소개했어요.',
  },
];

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
          <TravelFeatures/>
          <section className="shell updates" aria-labelledby="updates">
            <h2 id="updates">산들 업데이트 내역</h2>
            {updates.map(({date, title, body}, index) => (
              <details key={date} open={index === 0}>
                <summary>
                  <span>{title}</span>
                </summary>
                <p>{body}</p>
                <time dateTime={date}>{date.replaceAll('-', '.')}</time>
              </details>
            ))}
          </section>
          <div className="closing">
            <div className="shell">
              <p>나만의 든든한 공항 비서, 산들<br/>공항 정보도, 여행 일정도 채팅으로</p>
              <a className="action" href="#features">
                산들 시작하기
                <Mascot face="luggage" />
              </a>
            </div>
          </div>
        </main>
        <SiteFooter />
      </div>
      <Toast id="ai-toast" role="status" aria-live="polite" />
      <LandingRuntime />
    </div>
  );
}
