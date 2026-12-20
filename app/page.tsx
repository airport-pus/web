import type { Metadata } from 'next';
import { SiteHeader } from '../src/styles/header';
import { Toast } from '../src/styles/toast';
import LandingRuntime from './LandingRuntime';
import { withBasePath } from '../src/site-path';
import { AirportScene, Mascot } from './AirportScene';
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

const features = [
  ['flight', '운항 정보', '내 비행기, 제때 뜰까?', '편명으로 내 항공편을 찾아보세요. 출발 시각과 탑승구, 지연 여부를 한눈에 확인할 수 있어요.'],
  ['security', '공항 혼잡도', '어느 줄이 더 짧을까?', '보안검색대마다 기다리는 시간이 달라요. 줄을 서기 전에 덜 붐비는 곳을 찾아보세요.'],
  ['parking', '주차 안내', '주차할 자리 있을까?', '공항에 도착하기 전에 주차장별로 남은 자리와 예상 요금을 미리 확인해 보세요.'],
  ['alarm', '내 항공권', '출발 알림은 언제 받을까?', '내 항공편을 등록하고 알림을 받을 시간을 정해 두세요. 출발 시간이 가까워지면 산들이 알려드려요.'],
];

function Brand() {
  return <img className="brand" src={withBasePath('/brand/sandeul-round.svg')} width="165" height="80" alt="산들" />;
}

function Plane() {
  return <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="m2 16 2-1 3 2 4-4L5 4l2-1 9 6 4-4c3-3 5 0 2 3l-4 4 5 9-2 1-8-6-4 4 1 3-1 1-3-4z" /></svg>
}

function Example({ type }: { type: string }) {
  return <div className={'art '+type} aria-hidden="true">
    <div className="orb" />
    {type==='flight' && <div className="ticket paper">
      <div className="strip"><Plane/> KE1533 <span>정상 운항</span></div>
      <div className="route"><div>김해<b>PUS</b>14:20</div><i><Plane/></i><div>제주<b>CJU</b>15:20</div></div>
      <div className="stub">탑승구 <b>5</b><i/></div>
    </div>}
    {type==='security' && <div className="paper wait">
      <strong>국내선 보안검색</strong>
      {['1번','2번','3번'].map((label,i)=><div key={label}>{label}<i/><b>{[12,5,18][i]}분</b></div>)}
    </div>}
    {type==='parking' && <div className="lot">
      {['국내선 주차장','국제선 주차장'].map((label,i)=><div key={label} className="paper"><b>P{i+1}</b><span>{label}<strong>주차 가능</strong></span><em>{i?43:20}대</em></div>)}
    </div>}
    {type==='alarm' && <div className="alert">
      <b>13:20</b><div className="paper"><img src={withBasePath('/brand/morning-180.png')} alt=""/><span><strong>제주행 비행기 출발 1시간 전</strong>KE1533 · 14:20 출발 · 5번 탑승구</span></div>
    </div>}
    <div className="buddy"><Mascot face={type==='alarm'?'nap':type==='security'?'music':type==='parking'?'luggage':'ticket'}/></div>
  </div>
}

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
            <img src={withBasePath('/brand/sandeul-round.svg')} alt="" width="66" height="32" />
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
            <h1>
              <span>비행기 타는 날, 집에서 탑승구까지</span>
              나만의 든든한 공항 비서
              <span className="signature">
                <Brand />
                <span className="greeting" aria-hidden="true"><Mascot face="nap" /></span>
              </span>
            </h1>
            <div className="actions">
              <a className="action" href="#features">
                산들 시작하기
                <svg aria-hidden="true" width="1em" height="1em" viewBox="0 0 20 20" fill="none">
                  <path d="M4 16 16 4M5 4h11v11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <AirportScene/>
            <Banners/>
          </section>
          <section className="shell block">
            <h2 id="features">산들과 함께 공항 가는 날</h2>
            <p>집을 나설 때부터 비행기에 오를 때까지</p>
            <div className="stack">
              {features.map(([id,label,title,copy])=><article key={id} id={id}>
                <div className="copy"><span>{label}</span><h3>{title}</h3><p>{copy}</p></div>
                <Example type={id}/>
              </article>)}
            </div>
            <small className="sample">화면 속 운항 시각과 대기 시간, 주차 대수는 예시예요.</small>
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
            <details open><summary>내 항공편은 어떻게 찾나요?</summary><p>항공권에 적힌 편명이나 출발지와 도착지로 검색하세요. 탑승 날짜를 확인하고 내 항공권에 등록하면 출발 알림도 설정할 수 있어요.</p></details>
            <details><summary>공항마다 확인할 수 있는 정보가 다른가요?</summary><p>네. 공항마다 제공하는 정보와 갱신 시점이 달라요. 탑승 전에는 공항 전광판과 항공사 안내도 함께 확인해 주세요.</p></details>
          </section>
          <section className="closing"><div className="shell"><h2>다음 여행도 산들과<br/>가볍게 출발하세요</h2><a href="#top" className="action">처음으로 돌아가기<div><Mascot face="wink"/></div></a></div></section>
        </main>
        <footer className="shell"><a href="#top"><Brand/></a><a href="mailto:contact@sandeul.app">contact@sandeul.app</a><span>© 2026 Sandeul</span></footer>
      </div>
      <Toast id="ai-toast" role="status" aria-live="polite" />
      <LandingRuntime />
    </div>
  );
}
