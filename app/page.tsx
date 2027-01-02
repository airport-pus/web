import type { Metadata } from 'next';
import { SiteHeader } from '../src/styles/header';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';
import { homeUrl, siteMetadata } from '../src/site-metadata';
import { withBasePath } from '../src/site-path';
import { Mascot } from './AirportScene';
import PhoneShowcase from './PhoneShowcase';
import ServiceOverview from './ServiceOverview';
import SiteInfo from './SiteInfo';
import SiteFooter from './SiteFooter';
import IntroMotion from './IntroMotion';
import './intro.css';

export const metadata: Metadata = {
  alternates: { canonical: homeUrl },
  openGraph: { ...siteMetadata.openGraph, url: homeUrl },
};

const wordmark = withBasePath('/brand/wordmark.svg');

function ActionArrow() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
      <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader className="top">
        <div className="shell">
          <a className="brand" href="#" aria-label="산들 홈">
            <img className="brand-wordmark" src={wordmark} alt="" width="142" height="21" />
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
              <img className="brand" src={wordmark} width="180" height="27" alt="Sandeul" />
            </h1>
            <p className="tagline">공항 정보도, 여행 일정도 산들과 채팅으로</p>
            <div className="actions">
              <a className="action" href="#features">
                산들 시작하기
                <ActionArrow />
              </a>
            </div>
            <PhoneShowcase/>
          </section>
          <ServiceOverview />
          <SiteInfo />
        </main>
        <div className="landing-ending">
          <section id="download" className="download-section" lang="ko" aria-labelledby="download-title">
            <h2 id="download-title" className="section-title">
              <span>다음</span> <span>여행은</span> <span>산들로</span> <span>시작하세요.</span>
            </h2>
            <button type="button" className="action app-download">
              앱 다운로드
              <ActionArrow />
            </button>
          </section>
          <SiteFooter landing />
        </div>
      </div>
      <Toast id="ai-toast" role="status" aria-live="polite" />
      <LandingRuntime />
    </div>
  );
}
