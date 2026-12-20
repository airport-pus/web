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

export function AirportScene(){
  return <div className="scene" role="img" aria-label="보안검색 줄, 지금 길까요? 서로 다른 표정의 산들 넷이 한 줄로 기다리는 공항">
    <svg viewBox="0 0 780 437" className="sky" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x2="0" y2="1">
          <stop stopColor="#bfdeff"/><stop offset=".78" stopColor="#f3fbff"/>
        </linearGradient>
        <linearGradient id="tile" x2="0" y2="1">
          <stop stopColor="#e0efff"/><stop offset="1" stopColor="#f7faff"/>
        </linearGradient>
        <linearGradient id="cloud" x2="0" y2="1">
          <stop stopColor="white"/><stop offset="1" stopColor="white" stopOpacity=".12"/>
        </linearGradient>
      </defs>
      <path fill="url(#sky)" d="M0 0h780v437H0z"/>
      <g fill="url(#cloud)">
        <path d="M0 78q50-16 69 36 48-13 58 32 32-3 44 27H0z"/>
        <path d="M780 125q-63-2-70 55-43-13-61 32h131z"/>
        <path d="M571 73q7-15 25-14 22-29 50 1 14-1 21 13z"/>
      </g>
      <g fill="#b3d3f4">
        <path d="M0 304v-75l152 38 28 39zm780-51-124 17v35h124z"/>
        <path d="M60 257h25l-5-67H66zm-3-67h31l9-22H48zM52 165h41l-12-6H64z"/>
        <path stroke="#b3d3f4" strokeWidth="3" d="M73 160v-29"/>
        <g fill="#e8f6ff"><path d="M53 172h39l-4 10H57zM0 241l145 32v6L0 251zM665 277l115-15v8l-115 13z"/></g>
      </g>
      <path fill="url(#tile)" d="M0 297h780v140H0z"/>
      <path d="M0 298h780" stroke="white" strokeWidth="5"/>
      <g stroke="#fff" strokeWidth="1.5"><path d="m150 298-150 110m278-110-74 139m295-139 75 139m52-139 154 111M0 365h780"/></g>
      <g className="plane">
        <path d="M608 135q48 0 94-33" stroke="#fff" fill="none" strokeWidth="3" strokeLinecap="round" strokeDasharray="6 9"/>
        <g transform="translate(691 100) rotate(-26)">
          <path fill="#509af8" d="m2 3-7-19h8L16-3h30L26-27h10L62-4h14q22 0 22 8t-29 7H23Z"/>
          <path fill="#fff" d="M2 3q20-6 70-7 18-1 25 5 7 9-24 10L53 11 24 10Z"/>
          <path fill="#3182f6" d="M36 5h24L27 29H16z"/>
        </g>
      </g>
    </svg>
    <div className="question">보안검색 <em>줄,</em><br/>지금 길까요?</div>
    <div className="line">
      {(['luggage','music','ticket','wink'] as const).map(face=><div key={face}><Mascot face={face}/></div>)}
    </div>
    <div className="barrier">{[0,1,2,3,4].map(n=><div key={n}/>)}</div>
  </div>
}
