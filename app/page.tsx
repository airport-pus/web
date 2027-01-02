import type { Metadata } from 'next';
import { homeUrl, siteMetadata } from '../src/site-metadata';
import { withBasePath } from '../src/site-path';
import IntroMotion from './IntroMotion';
import { NoticeButton, NoticeProvider } from './Notices';
import PhoneShowcase from './PhoneShowcase';
import ServiceOverview from './ServiceOverview';
import SiteFooter from './SiteFooter';
import SiteHeader from './SiteHeader';
import SiteInfo from './SiteInfo';
import SleepingMascot from './SleepingMascot';
import './intro.css';

export const metadata: Metadata = {
  alternates: { canonical: homeUrl },
  openGraph: { ...siteMetadata.openGraph, url: homeUrl },
};

function ActionArrow() {
  return (
    <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
      <path
        d="M4 16 16 4M5 4h11v11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function Opening() {
  return (
    <section className="opening shell">
      <div className="greeting" aria-hidden="true">
        <SleepingMascot />
      </div>
      <h1 className="signature">
        <span>나만의 든든한 공항 비서</span>
        <img
          className="brand"
          src={withBasePath('/brand/wordmark.svg')}
          width="180"
          height="27"
          alt="Sandeul"
        />
      </h1>
      <p className="tagline">공항 정보도, 여행 일정도 산들과 채팅으로</p>
      <div className="actions">
        <a className="action" href="#features">
          산들 시작하기
          <ActionArrow />
        </a>
      </div>
      <PhoneShowcase />
    </section>
  );
}

function DownloadSection() {
  return (
    <section id="download" className="download-section" lang="ko" aria-labelledby="download-title">
      <h2 id="download-title" className="section-title">
        <span>다음</span> <span>여행은</span> <span>산들로</span> <span>시작하세요.</span>
      </h2>
      <NoticeButton notice="download" className="action app-download">
        앱 다운로드
        <ActionArrow />
      </NoticeButton>
    </section>
  );
}

export default function HomePage() {
  return (
    <div id="top">
      <NoticeProvider>
        <SiteHeader />
        <IntroMotion>
          <main>
            <Opening />
            <ServiceOverview />
            <SiteInfo />
          </main>
          <div className="landing-ending">
            <DownloadSection />
            <SiteFooter landing />
          </div>
        </IntroMotion>
      </NoticeProvider>
    </div>
  );
}
