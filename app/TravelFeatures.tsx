'use client';

import { useEffect, useRef, useState } from 'react';
import { withBasePath } from '../src/site-path';
import TripRoom from './TripRoom';
import FlightReplay from './FlightReplay';
import './travel-features.css';

const stories = [
  {
    id: 'alarm',
    image: 'flight',
    alt: '부산 김해에서 도쿄 나리타로 가는 항공편의 출발 시각과 탑승구 예시',
    title: '내 항공편을 한눈에',
    copy: '내 항공편을 등록하면 탑승구와 지연 여부를 확인하고 원하는 시간에 출발 알림을 받아요.',
    Preview: Alarm,
  },
  {
    id: 'parking',
    image: 'airport',
    alt: '김해공항 국제선 보안검색 예상 대기 시간 예시, 약 12분',
    title: '집에서 미리 보는 공항 상황',
    copy: '보안검색에 걸리는 시간과 주차장별로 남은 자리를 출발 전에 확인해요.',
    Preview: Airport,
  },
  {
    id: 'plan',
    image: 'plan',
    alt: '나리타공항 도착 일정이 담긴 도쿄 여행방의 날짜별 일정표',
    title: '친구와 함께 보는 일정표',
    copy: '여행방에 시간과 장소를 남기면 친구들과 함께 보는 일정표에 날짜별로 정리돼요.',
    Preview: null,
  },
  {
    id: 'memories',
    image: 'memories',
    alt: '부산에서 도쿄까지 이어지는 비행 경로 지도',
    title: '영상으로 남기는 비행 기록',
    copy: '어느 도시 위를 날았는지 지도에서 다시 보고, 비행 경로를 영상으로 저장해요.',
    Preview: FlightReplay,
  },
];

function Reply({children}: {children: React.ReactNode}) {
  return <div className="travel-reply">
    <img src={withBasePath('/brand/morning-180.png')} width="36" height="36" alt="산들" />
    <div className="travel-answer">{children}</div>
  </div>;
}

function Airport() {
  const [parking, setParking] = useState(false);
  const [international, setInternational] = useState(true);
  return <div id="security" className="travel-chat">
    <div className="travel-ask">{parking ? '김해공항에 주차할 곳 있어?' : '김해공항 보안검색 줄 길어?'}</div>
    <Reply>
      <div aria-live="polite">
        {parking ? <>
          국제선 쪽에 여유가 있어요.
          <div className="travel-lot"><span>P1 국내선</span><strong>만차</strong></div>
          <div className="travel-lot"><span>P2 국제선</span><b>48자리</b></div>
        </> : <>{international ? '국제선' : '국내선'}은 지금 <b>약 {international ? 12 : 5}분</b> 걸려요.</>}
      </div>
      <div className="travel-actions">
        {!parking && <button onClick={()=>setInternational(!international)}>
          {international ? '국내선' : '국제선'}은?
        </button>}
        <button onClick={()=>setParking(!parking)}>{parking ? '보안검색은?' : '주차장은?'}</button>
      </div>
    </Reply>
  </div>;
}

function Alarm() {
  const [minutes, setMinutes] = useState(60);
  const time = minutes===60 ? '14:10' : '14:40';
  return <div className="travel-chat">
    <div className="travel-ask">출발 {minutes === 60 ? '1시간' : minutes+'분'} 전에 알려줘</div>
    <Reply>
      <div aria-live="polite">도쿄행은 15:10에 출발해요.<br/><b>{time}</b>에 알려드릴게요.</div>
      <div className="travel-actions" role="group" aria-label="출발 알림 시간">
        {[30,60].map(m=><button key={m} aria-pressed={minutes === m} onClick={()=>setMinutes(m)}>
          {m === 60 ? '1시간 전' : '30분 전'}
        </button>)}
      </div>
    </Reply>
  </div>;
}

export default function TravelFeatures() {
  const [current, setCurrent] = useState(0);
  const [preview, setPreview] = useState('');
  const swipe = useRef<{ x: number; y: number } | null>(null);

  // Direct links still expose the original interactive demos, including the privacy page's #plan.
  useEffect(() => {
    function sync() {
      const hash = location.hash === '#security' ? 'parking' : location.hash.slice(1);
      const index = stories.findIndex(story => story.id === hash);
      setPreview(index < 0 ? '' : hash);
      if (index >= 0 || hash === 'features') setCurrent(Math.max(0, index));
    }
    sync();
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    if (preview) document.getElementById(preview)?.scrollIntoView({ block: 'start' });
  }, [preview]);

  function move(step: number) {
    setCurrent(index => (index + step + stories.length) % stories.length);
    if (preview) {
      setPreview('');
      history.replaceState(history.state, '', '#features');
    }
  }

  return (
    <section className="shell services travel-features" aria-labelledby="travel-title">
      <h2 id="travel-title" className="travel-sr">산들로 할 수 있는 일</h2>
      <div
        className="travel-grid"
        id="features"
        onPointerDown={event => {
          if (event.button !== 0 || !event.isPrimary || !matchMedia('(max-width: 859px)').matches) return;
          if ((event.target as Element).closest('button, input, dialog, a')) return;
          swipe.current = { x: event.clientX, y: event.clientY };
          event.currentTarget.setPointerCapture(event.pointerId);
        }}
        onPointerCancel={() => { swipe.current = null; }}
        onPointerUp={event => {
          if (!swipe.current || !event.isPrimary) return;
          const dx = event.clientX - swipe.current.x;
          const dy = event.clientY - swipe.current.y;
          swipe.current = null;
          if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
        }}
      >
        {stories.map(({ id, image, title, copy, alt, Preview }, index) => {
          const Demo = preview === id ? Preview : null;
          return (
            <article key={id} id={id} className="travel-feature" data-feature={image}
              data-current={index === current} aria-labelledby={id + '-title'}>
              <div className={Demo ? 'travel-visual travel-demo' : 'travel-visual'}>
                {Demo ? <>
                  <Demo />
                  {id !== 'memories' && <small>체험용 정보</small>}
                </> : (
                  <img src={withBasePath('/assets/features/' + image + '.png')} width="760" height="502"
                    alt={alt} draggable={false} />
                )}
              </div>
              <h3 id={id + '-title'}>{title}</h3>
              <p>{copy}</p>
              {id === 'plan' && preview === id && <TripRoom />}
            </article>
          );
        })}
      </div>
      <div className="travel-controls" role="group" aria-label="기능 넘기기">
        <button type="button" aria-label="이전 기능" aria-controls="features" onClick={() => move(-1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m12.5 4-6 6 6 6" /></svg>
        </button>
        <span aria-live="polite" aria-atomic="true">
          {current + 1} / {stories.length}
          <span className="travel-sr"> {stories[current].title}</span>
        </span>
        <button type="button" aria-label="다음 기능" aria-controls="features" onClick={() => move(1)}>
          <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7.5 4 6 6-6 6" /></svg>
        </button>
      </div>
    </section>
  );
}
