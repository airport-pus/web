import { useId } from 'react';
import { withBasePath } from '../src/site-path';

const frames = {
  wink: '880 563 334 350',
  luggage: '42 72 436 398',
  music: '565 56 450 381',
  ticket: '1104 82 346 357',
  nap: '250 566 483 401',
};

// The original pillow sits in front of the animated head.
function TravelPillow() {
  const id = useId();
  return <svg className="pillow" viewBox={frames.nap} aria-hidden="true" overflow="hidden">
    <defs>
      <clipPath id={id}>
        <path d="M250 710H326 C325 762 323 798 337 814 C350 828 382 838 419 849 C464 861 490 881 487 920 L487 959 H521 L521 918 C522 869 567 853 609 830 C648 811 648 800 645 715 H733 V967 H250Z" />
      </clipPath>
    </defs>
    <g clipPath={'url(#'+id+')'}>
      <image href={withBasePath('/brand/cast.png')} width="1536" height="1024"/>
    </g>
  </svg>;
}

export function Mascot({face}:{face:keyof typeof frames}) {
  const still = <svg viewBox={frames[face]} className={'mascot '+face} aria-hidden="true" overflow="hidden">
    <image href={withBasePath('/brand/cast.png')} width="1536" height="1024"/>
  </svg>;
  if (face === 'nap') return <span className="companion resting" aria-hidden="true">
    {still}
    <canvas width="480" height="480" />
    <TravelPillow />
  </span>;
  if (face !== 'wink') return still;
  return <span className="companion" aria-hidden="true">
    {still}
    <canvas width="480" height="480" />
  </span>;
}

export function AirportScene() {
  const flight = 'KE1533 · 김해 → 제주 · 15:10 출발';
  const request = '내 비행기 출발 1시간 전에 알려줘';
  const reply = '네, 출발 1시간 전에 알려드릴게요!';
  return (
    <div className="scene" role="img" aria-label={`공항 정보 예시. 보안검색 줄 길어? “${request}”라고 입력하면 산들이가 “${reply}”라고 답해요. 출발 1시간 전에 알림이 와요. ${flight}.`}>
      <div className="scene-stage" aria-hidden="true">
        <div className="scene-frame">
          <div className="scan">보안검색</div>
          <div className="queue-words">
            <span>줄</span><span>길어?</span>
          </div>
          <div className="push-light"/>
          <div className="dialogue">
            <svg className="listen" viewBox="0 0 60 60" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
              <path d="M6 35 22 38 M21 10 33 24 M50 4 49 19"/>
            </svg>
            <div className="composer">
              <span className="full-message">{request}</span>
              <svg className="add" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M12 3v18M3 12h18"/>
              </svg>
              <span className="typed"/>
              <svg className="send" viewBox="0 0 48 48" fill="none">
                <circle cx="24" cy="24" r="24" fill="currentColor"/>
                <path d="M24 35V13m-10 10 10-10 10 10" stroke="white" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <span className="chat-reply">{reply}</span>
            <div className="reminder">
              <img src={withBasePath('/brand/morning-180.png')} width="180" height="180" alt=""/>
              <strong>산들</strong>
              <span className="push-time">지금</span>
              <span className="push-body">출발까지 1시간 남았어요!</span>
              <span className="push-flight">{flight}</span>
            </div>
          </div>
          {['lead','waiting','tired','curious'].map(mood=>(
            <div className="traveller" key={mood} data-mood={mood}>
              <Mascot face="wink"/>
            </div>
          ))}
          <svg className="scroll-cue" width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path opacity=".42" d="m6 7 8 8 8-8"/><path d="m6 14 8 8 8-8"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
