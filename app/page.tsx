import type { Metadata } from 'next';
import { SiteHeader } from '../src/styles/header';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';
import { withBasePath } from '../src/site-path';
import { AirportScene, Mascot } from './AirportScene';
import IntroMotion from './IntroMotion';
import PhoneStory from './PhoneStory';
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

const features = [
  ['alarm', '출발 알림', '출발 1시간 전에 알려줘', '목록에서 내 항공편을 등록하고 채팅으로 알림을 부탁하세요. 출발 1시간 전에 산들이가 알려드려요.', 'nap'],
  ['flight', '운항 정보', '출발 시각이 바뀌었나요?', '편명으로 내 항공편을 찾아 지연 여부와 탑승구를 확인하세요.', 'ticket'],
  ['security', '보안검색', '보안검색 줄이 길까요?', '공항에 가기 전, 보안검색대가 얼마나 붐비는지 확인해 보세요.', 'music'],
  ['parking', '주차 안내', '어디에 주차할까요?', '주차장별로 남은 자리와 예상 주차 요금을 확인하세요.', 'luggage'],
] as const;

const wordmark = withBasePath('/brand/sandeul-ko.svg');

function Banners() {
  return <div className="tips" aria-label="산들 이용 팁" role="region">
    <div className="rail">
      <a href="#alarm"><span>여행 전 미리 준비해요</span><strong>내 항공편 출발 알림 받기</strong><small>자세히 보기 〉</small><div><Mascot face="wink"/></div></a>
      <a href="#parking"><span>차를 타고 공항에 간다면</span><strong>주차장 빈자리 확인하기</strong><small>자세히 보기 〉</small><div><Mascot face="luggage"/></div></a>
    </div>
    <div className="controls">{['이전','다음'].map((text,i)=><button key={text} aria-label={text+' 배너'} disabled={!i}><svg width="18" height="18" viewBox="0 0 18 18"><path d="m6 3 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/></svg></button>)}</div>
  </div>
}

export default function HomePage() {
  return (
    <div id="top">
      <SiteHeader className="top">
        <div className="wrap landing-grid">
          <a className="brand" href="#" aria-label="산들 홈">
            <img className="brand-icon" src={withBasePath('/brand/morning-180.png')} alt="" width="32" height="32" />
            <img src={withBasePath('/brand/wordmark.svg')} alt="" width="90" height="32" />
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
              <img className="brand" src={wordmark} width="90" height="47" alt="산들" />
            </h1>
            <p className="tagline">비행기 타는 날, 집에서 탑승구까지</p>
            <div className="actions">
              <a className="action" href="#features">
                산들 시작하기
                <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
                  <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <AirportScene/>
          </section>
          <PhoneStory />
          <section className="shell block services">
            <h2>산들과 함께하는 출발 준비</h2>
            <div className="stack">
              {features.map(([id,label,title,copy,face])=><article key={id} id={id}>
                <div className="copy"><span>{label}</span><h3>{title}</h3><p>{copy}</p></div>
                <div className="buddy"><Mascot face={face}/></div>
              </article>)}
            </div>
            <Banners/>
          </section>
          <section className="sources block"><div className="shell">
            <h2>산들의 공항 정보</h2><p>두 공항공사가 공개하는 운항 정보를 모았어요.</p>
            <div className="directory">
              <a href="https://www.data.go.kr/data/15160195/openapi.do" target="_blank" rel="noreferrer"><span>한국공항공사 ↗</span>김해 · 김포 · 제주 등 국내 공항</a>
              <a href="https://www.data.go.kr/data/15140153/openapi.do" target="_blank" rel="noreferrer"><span>인천국제공항공사 ↗</span>인천국제공항</a>
            </div>
          </div></section>
          <section className="shell block questions">
            <h2>자주 묻는 질문</h2>
            <details open><summary>내 항공편은 어떻게 찾나요?</summary><p>편명이나 출발지와 도착지로 검색하세요. 목록에서 탑승 날짜와 편명을 확인한 뒤 내 항공편으로 등록하면 출발 알림을 설정할 수 있어요.</p></details>
            <details><summary>공항마다 확인할 수 있는 정보가 다른가요?</summary><p>네. 공항마다 제공하는 정보와 갱신 시점이 달라요. 탑승 전에는 공항 전광판과 항공사 안내도 함께 확인해 주세요.</p></details>
          </section>
          <section className="closing"><div className="shell"><h2>다음 여행도 산들과<br/>가볍게 출발하세요</h2><a href="#top" className="action">처음으로 돌아가기<div><Mascot face="wink"/></div></a></div></section>
        </main>
        <footer className="shell"><a href="#top"><img className="brand" src={wordmark} width="165" height="86" alt="산들" /></a><a href="mailto:contact@sandeul.app">contact@sandeul.app</a><span>© 2026 Sandeul</span></footer>
      </div>
      <Toast id="ai-toast" role="status" aria-live="polite" />
      <LandingRuntime />
    </div>
  );
}
