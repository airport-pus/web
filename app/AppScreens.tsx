'use client';

import styled from 'styled-components';

// airport-kr-client의 운항정보·혼잡도·주차 화면을 휴대폰 목업 크기에 맞춰 옮겼다.
// 수치와 항공편은 그 저장소의 샘플 데이터다. 390px 화면을 1로 보고 em으로 함께 줄어든다.
const Canvas = styled.div`
  container-type: inline-size;
  height: 100%;
  text-align: left;

  .app {
    position: relative;
    display: flex;
    flex-direction: column;
    height: 100%;
    overflow: hidden;
    background: #fff;
    color: #191f28;
    font-size: 4.1026cqw;
    line-height: 1.4;
    letter-spacing: -.01em;
  }
  .app.gray { background: #f2f4f6; }
  :where(.app *) { box-sizing: border-box; }
  :where(.app) :where(p, h3, ul) { margin: 0; padding: 0; color: inherit; font-size: 1em; line-height: inherit; }
  .status { display: flex; flex: none; justify-content: space-between; align-items: center; height: 3.3em; padding: .5em 1.9em 0; font-weight: 600; }
  .status i { width: 1.6em; height: .75em; border-radius: .25em; background: currentColor; }
  .body { flex: 1; min-height: 0; padding: 1em 1.3em 0; }
  .banner { height: 3.1em; }
  h3.title { font-size: 1.6em; font-weight: 700; letter-spacing: -.025em; }
  .sub { margin-top: .25em; color: #6b7684; font-size: .95em; }
  .card { margin-top: .9em; padding: 1.25em; border-radius: 1.3em; background: #fff; }
  .label { color: #6b7684; font-size: .92em; font-weight: 500; }
  .line { display: flex; align-items: center; justify-content: space-between; gap: .8em; }
  .chip { flex: none; padding: .28em .6em; border-radius: .5em; background: #f2f4f6; color: #4e5968; font-size: .82em; font-weight: 600; }
  .chip.blue { background: #e8f3ff; color: #1b64da; }
  .chip.red { background: #ffeeee; color: #d22030; }
  .chip.yellow { background: #fff3d9; color: #9a5b00; }

  .route { margin-top: .7em; font-size: 1.85em; font-weight: 700; letter-spacing: -.03em; }
  .route b { font-weight: 700; }
  .route svg { width: .8em; height: .8em; margin: 0 .3em; color: #b0b8c1; vertical-align: -.04em; }
  .facts { display: flex; gap: 2em; margin-top: 1em; padding-top: 1em; border-top: 1px solid #f2f4f6; }
  .facts strong { display: block; font-size: 1.15em; font-weight: 700; }
  .big { margin-top: .15em; font-size: 1.35em; font-weight: 700; letter-spacing: -.02em; }
  .round { display: grid; flex: none; place-items: center; width: 2.9em; height: 2.9em; border-radius: 1em; background: #e8f3ff; color: #3182f6; }
  .round svg { width: 1.5em; height: 1.5em; }

  .tabs { display: flex; gap: 1.3em; margin-top: 1em; border-bottom: 1px solid #e5e8eb; color: #8b95a1; font-weight: 600; }
  .tabs span { padding-bottom: .65em; }
  .tabs span:first-child { color: #191f28; box-shadow: inset 0 -2px #191f28; }
  .search { display: flex; align-items: center; gap: .55em; height: 3em; margin-top: .9em; padding: 0 1em; border-radius: .9em; background: #f2f4f6; color: #8b95a1; }
  .search svg { width: 1.15em; height: 1.15em; }
  .flight { display: grid; grid-template-columns: 3.9em 1fr auto; align-items: center; padding: 1em 0; }
  .flight time { font-size: 1.12em; font-weight: 700; }
  .flight s { display: block; color: #b0b8c1; font-size: .8em; font-weight: 500; }
  .flight strong { display: block; font-size: 1.06em; font-weight: 600; }
  .flight small { color: #8b95a1; font-size: .84em; }

  .meter { margin-top: 1.35em; }
  .meter strong { font-weight: 600; }
  .meter em { font-style: normal; font-weight: 600; color: #3182f6; }
  .meter.mid em { color: #b46b00; }
  .track { height: .6em; margin-top: .55em; border-radius: 1em; background: #f2f4f6; overflow: hidden; }
  .track i { display: block; height: 100%; border-radius: inherit; background: #3182f6; }
  .mid .track i { background: #ffb331; }
  .bars { display: flex; align-items: flex-end; gap: .5em; height: 8.2em; margin-top: 1.1em; }
  .bars i { flex: 1; border-radius: .4em .4em 0 0; background: #d5e6fd; }
  .bars i.now { background: #3182f6; }
  .spot { padding: 1.05em 0; }
  .spot + .spot { border-top: 1px solid #f2f4f6; }
  .spot strong { display: block; font-size: 1.06em; font-weight: 600; }
  .spot b { font-size: 1.5em; font-weight: 700; letter-spacing: -.02em; }
  .spot b small { font-size: .6em; font-weight: 500; color: #6b7684; }
  .wideButton { margin-top: 1.1em; padding: .95em; border-radius: .95em; background: #e8f3ff; color: #1b64da; font-weight: 600; text-align: center; }
  .times { display: grid; grid-template-columns: repeat(3, 1fr); gap: .5em; margin-top: .9em; text-align: center; font-weight: 600; color: #4e5968; }
  .times span { padding: .8em 0; border-radius: .8em; background: #f2f4f6; }
  .times .on { background: #3182f6; color: #fff; }

  .nav { display: flex; flex: none; justify-content: space-around; padding: .75em 0 1.5em; border-top: 1px solid #f2f4f6; background: #fff; color: #b0b8c1; font-weight: 600; }
  .nav span { display: grid; justify-items: center; gap: .2em; }
  .nav small { font-size: .72em; }
  .nav svg { width: 1.6em; height: 1.6em; }
  .nav .on { color: #191f28; }
`;

const stroke = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round' } as const;
const PlaneIcon = () => <svg viewBox="0 0 24 24" fill="currentColor"><path d="M21.5 4.2c-.8-1-2.3-1-3.3-.1L14.5 7.3 5.6 4.9 4 6.4l6.9 4.2-3.5 3.3-2.8-.4-1.3 1.2 3.5 1.9 1.7 3.6 1.3-1.2-.2-2.8 3.5-3.3 3.9 7.1 1.7-1.5-1.9-9 3.5-3.1c1-.9 1.1-2.3.2-3.2Z" /></svg>;
const PeopleIcon = () => <svg {...stroke}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20c.4-3.8 3-6 6.500-6s6.100 2.200 6.500 6M16 5a3.300 3.300 0 0 1 0 6.200M18 14.500c2 .800 3.200 2.700 3.500 5.500" /></svg>;
const CarIcon = () => <svg {...stroke}><path d="M4 16v-4l2-5.500h12L20 12v4H4ZM4 12h16M6 16v2.500M18 16v2.500" /></svg>;
const Arrow = () => <svg {...stroke} strokeWidth={2.6}><path d="M4 12h16m-6-6 6 6-6 6" /></svg>;

function Shell({ gray, tab, children }: React.PropsWithChildren<{ gray?: boolean; tab?: number }>) {
  const tabs = [['운항정보', <PlaneIcon key="p" />], ['혼잡도', <PeopleIcon key="c" />], ['주차', <CarIcon key="r" />]] as const;
  return (
    <Canvas aria-hidden="true">
      <div className={`app${gray ? ' gray' : ''}`}>
        <div className="status"><span>1:28</span><i /></div>
        <div className="body">{children}</div>
        <div className="nav">
          {tabs.map(([name, icon], index) => <span key={name} className={index === tab ? 'on' : undefined}>{icon}<small>{name}</small></span>)}
        </div>
      </div>
    </Canvas>
  );
}

const Pass = () => (
  <div className="card">
    <div className="line"><span className="label">대한항공 KE1533</span><span className="chip blue">탑승 준비</span></div>
    <p className="route"><b>김해</b><Arrow /><b>제주</b></p>
    <div className="facts">
      <span><span className="label">출발</span><strong>14:20</strong></span>
      <span><span className="label">탑승구</span><strong>4번</strong></span>
      <span><span className="label">남은 시간</span><strong>52분</strong></span>
    </div>
  </div>
);

export function HomeScreen() {
  return (
    <Shell gray>
      <div className="banner" />
      <h3 className="title">오늘 제주로 떠나요</h3>
      <Pass />
      <div className="card line">
        <span><span className="label">보안검색</span><p className="big">보통이에요</p></span>
        <span className="round"><PeopleIcon /></span>
      </div>
      <div className="card line">
        <span><span className="label">P1 국내선 주차장</span><p className="big">342면 남았어요</p></span>
        <span className="round"><CarIcon /></span>
      </div>
    </Shell>
  );
}

const flights = [
  { time: '14:20', city: '제주', line: '대한항공 KE1533', status: '탑승 준비', tone: 'blue' },
  { time: '14:30', city: '도쿄 나리타', line: '에어부산 BX112', status: '탑승 준비', tone: 'blue' },
  { time: '15:10', before: '14:40', city: '서울 김포', line: '제주항공 7C208', status: '지연', tone: 'red' },
  { time: '14:50', city: '오사카 간사이', line: '진에어 LJ251', status: '정상', tone: '' },
  { time: '15:00', city: '타이베이', line: '에어부산 BX793', status: '정상', tone: '' },
  { time: '15:20', city: '후쿠오카', line: '대한항공 KE2135', status: '정상', tone: '' },
];

export function FlightScreen() {
  return (
    <Shell tab={0}>
      <h3 className="title">김해공항 운항정보</h3>
      <div className="tabs"><span>출발</span><span>도착</span></div>
      <div className="search">
        <svg {...stroke}><circle cx="11" cy="11" r="6.500" /><path d="m16 16 4.500 4.500" /></svg>
        항공편·항공사·도시 검색
      </div>
      {flights.map(({ time, before, city, line, status, tone }) => (
        <div key={line} className="flight">
          <span><time>{time}</time>{before && <s>{before}</s>}</span>
          <span><strong>{city}</strong><small>{line}</small></span>
          <span className={`chip ${tone}`}>{status}</span>
        </div>
      ))}
    </Shell>
  );
}

const zones = [['체크인', 24, '여유'], ['보안검색', 48, '보통'], ['탑승 대기', 32, '여유']] as const;
const passengers = [420, 780, 1120, 910, 1380, 1050, 720, 460];

export function CrowdScreen() {
  return (
    <Shell gray tab={1}>
      <h3 className="title">김해공항은<br />지금 여유로워요</h3>
      <div className="card">
        <strong>구역별 혼잡도</strong>
        {zones.map(([name, load, state]) => (
          <div key={name} className={`meter${state === '보통' ? ' mid' : ''}`}>
            <div className="line"><strong>{name}</strong><em>{state} {load}%</em></div>
            <div className="track"><i style={{ width: `${load}%` }} /></div>
          </div>
        ))}
      </div>
      <div className="card">
        <strong>시간대별 승객 수</strong>
        <div className="bars">{passengers.map(count => <i key={count} className={count === 1380 ? 'now' : undefined} style={{ height: `${count / 13.8}%` }} />)}</div>
      </div>
    </Shell>
  );
}

const lots = [['P1 국내선', '여유', 342], ['P2 국제선', '보통', 128], ['P3 여객·화물', '여유', 516]] as const;

export function ParkingScreen() {
  return (
    <Shell gray tab={2}>
      <h3 className="title">P1 주차장에<br />자리가 넉넉해요</h3>
      <div className="card">
        {lots.map(([name, state, left]) => (
          <div key={name} className="spot line">
            <span><strong>{name}</strong><span className={`chip ${state === '보통' ? 'yellow' : 'blue'}`}>{state}</span></span>
            <b>{left}<small>면 남음</small></b>
          </div>
        ))}
        <p className="wideButton">주차요금 계산하기</p>
      </div>
    </Shell>
  );
}

export function TicketScreen() {
  return (
    <Shell gray>
      <h3 className="title">내 항공권</h3>
      <Pass />
      <div className="card">
        <strong>출발 알림</strong>
        <p className="sub">언제 알려드릴까요?</p>
        <div className="times"><span>30분 전</span><span className="on">1시간 전</span><span>2시간 전</span></div>
      </div>
    </Shell>
  );
}
