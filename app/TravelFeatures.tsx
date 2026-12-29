'use client';

import { useState } from 'react';
import { withBasePath } from '../src/site-path';
import TripRoom from './TripRoom';
import FlightReplay from './FlightReplay';
import './travel-features.css';


const stories = [
  {
    id: 'parking', label: 'AI 공항 비서', title: '지금 공항은 어때?', Preview: Airport,
    copy: <>보안검색 줄이 긴지, 주차할 곳은 있는지<br/>산들과 채팅으로 미리 확인해요.</>,
  },
  {
    id: 'alarm', label: '내 항공편', title: '출발 1시간 전에 알려줘', Preview: Alarm,
    copy: <>목록에서 내 항공편을 등록하고 알림을 켜요.<br/>지연 여부와 탑승구도 확인할 수 있어요.</>,
  },
  {
    id: 'plan', label: '여행방', title: '채팅으로 채우는 일정표', Preview: Plan,
    copy: <>친구와 함께 갈 곳과 시간을 채팅에 남겨요.<br/>산들이 날짜별로 일정을 정리해 줘요.</>,
  },
  {
    id: 'memories', label: '여행 기록', title: '날아온 길을 영상으로', Preview: FlightReplay,
    copy: <>출발부터 도착까지, 함께한 비행 경로를<br/>영상으로 저장하고 다시 볼 수 있어요.</>,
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

function Plan() {
  return <div className="travel-chat">
    <div className="travel-ask">내일 저녁 7시에 도쿄타워 갈 거야</div>
    <Reply>
      여행방 일정표에 추가했어요.
      <div className="travel-entry"><span>내일</span><b>19:00</b>도쿄타워</div>
    </Reply>
  </div>;
}

export default function TravelFeatures() {
  return <section className="shell services" aria-labelledby="features">
    <h2 id="features">산들과 함께하는 여행</h2>
    <div className="travel-stack">
      {stories.map(({id, label, title, copy, Preview})=>(
        <article id={id} key={id} aria-labelledby={id+'-title'}>
          <div className="travel-intro">
            <span>{label}</span>
            <h3 id={id+'-title'}>{title}</h3>
            <p>{copy}</p>
            {id==='plan' && <TripRoom/>}
          </div>
          <div className="travel-visual">
            <Preview/>
            {(id==='parking' || id==='alarm') && <small>체험용 정보</small>}
          </div>
        </article>
      ))}
    </div>
  </section>;
}
