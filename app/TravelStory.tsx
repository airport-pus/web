'use client';

import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { withBasePath } from '../src/site-path';
import { landingTitle } from '../src/styles/hero';

const Story = styled.section`
  scroll-margin-top: 0;
  padding-block: clamp(72px, 12svh, 130px);
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  h2 { ${landingTitle} font-family: inherit; }
  .lead { margin: 6px 0 clamp(28px, 5svh, 48px); color: #4e5968; font-size: 18px; line-height: 1.6; }
  .cards { display: grid; grid-template-columns: 7fr 5fr; gap: 20px; align-items: start; }

  article {
    position: relative;
    overflow: hidden;
    border-radius: 28px;
    background: #f2f4f6;
    /* 흰 육지가 카드 가장자리에 닿아도 카드 모양이 보이게 한다. outline은 지도 위에 그려진다. */
    outline: 1px solid #e5e8eb;
    outline-offset: -1px;
  }
  h3 { position: absolute; z-index: 1; top: 30px; left: 32px; margin: 0; color: #191f28; font-size: 26px; font-weight: 700; line-height: 1.4; letter-spacing: -.025em; }
  .mapbox { height: 540px; background: #e9ecf0; }
  svg.map { display: block; width: 100%; height: 100%; }

  .route { fill: none; stroke: #3182f6; stroke-width: 3; stroke-linecap: round; stroke-dasharray: 1 8; }
  .end { fill: #fff; stroke: #3182f6; stroke-width: 3.5; }
  .city { fill: #4e5968; font-size: 16px; font-weight: 600; paint-order: stroke; stroke: #fff; stroke-width: 4px; stroke-linejoin: round; }
  .pin circle { stroke: #fff; stroke-width: 3; }
  .visit circle { fill: #191f28; stroke: #fff; stroke-width: 3; }
  .visit text { fill: #191f28; font-size: 17px; font-weight: 700; paint-order: stroke; stroke: #fff; stroke-width: 5px; stroke-linejoin: round; }

  .sheet { margin: 0; padding: 6px 32px 14px; border-top: 1px solid #e5e8eb; list-style: none; }
  .sheet li { display: flex; align-items: center; gap: 14px; padding: 14px 0; color: #6b7684; font-size: 15px; line-height: 1.4; }
  .sheet li + li { border-top: 1px solid #e5e8eb; }
  .sheet strong { display: block; color: #191f28; font-size: 17px; font-weight: 600; }
  .sheet .left { margin-left: auto; color: #3182f6; font-weight: 600; white-space: nowrap; }
  .face { display: grid; flex: none; place-items: center; width: 44px; height: 44px; border-radius: 50%; }
  .face img { width: 28px; height: 28px; object-fit: contain; }
  .group { display: flex; margin-left: auto; }
  .group .face { width: 36px; height: 36px; border: 2.5px solid #f2f4f6; box-sizing: content-box; }
  .group .face + .face { margin-left: -12px; }
  .group img { width: 22px; height: 22px; }

  @media (prefers-reduced-motion: no-preference) {
    .pin { transition: offset-distance 2600ms cubic-bezier(.2, .7, .2, 1); }
    article:not([data-on]) .pin { offset-distance: 6%; }
    .visit > g { transition: transform 420ms cubic-bezier(.2, 1.3, .4, 1), opacity 160ms ease-out; transition-delay: var(--wait); }
    article:not([data-on]) .visit > g { transform: scale(.3); opacity: 0; }
  }
  @media (max-width: 900px) {
    .cards { grid-template-columns: 1fr; gap: 16px; }
    article { border-radius: 24px; }
    h3 { top: 24px; left: 22px; font-size: 22px; }
    .mapbox { height: 420px; }
    .city, .visit text { font-size: 20px; }
    .sheet { padding: 4px 22px 10px; }
    .lead { font-size: 16px; }
    padding-block: 72px 56px;
  }
  @media (max-width: 400px) {
    .sheet { padding: 4px 18px 8px; }
    .sheet li { gap: 10px; font-size: 13px; }
    .sheet strong { font-size: 16px; }
    .sheet li > span:not(.face, .group, .left) { white-space: nowrap; }
    .sheet .left { font-size: 13px; }
    .face { width: 38px; height: 38px; }
    .face img { width: 24px; height: 24px; }
    .group .face { width: 30px; height: 30px; }
    .group img { width: 19px; height: 19px; }
  }
`;

// travel-map.svg와 같은 메르카토르 투영: 인천이 x=800, 1도는 18단위.
const RAD = Math.PI / 180;
function project(lon: number, lat: number) {
  const x = 800 + (lon - 126.45) * 18;
  const y = 972 - Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2)) / RAD * 18;
  // 서버와 브라우저의 값이 같도록 반올림한다.
  return [Math.round(x * 10) / 10, Math.round(y * 10) / 10];
}
const home = project(126.45, 37.46);

// 소개용 예시. 이름과 일정은 실제 사용자 정보가 아니다.
const friends = [
  { name: '하은', face: 'breeze', color: '#ffd9a8', city: '삿포로', at: project(141.35, 43.06), bend: [-40, -70], distance: 62, status: '삿포로 가는 중', left: '1시간 5분 남음' },
  { name: '서준', face: 'bag-tag', color: '#c5e8d0', city: '도쿄', at: project(139.8, 35.6), bend: [10, -56], distance: 74, status: '도쿄 가는 중', left: '40분 남음' },
  { name: '민지', face: 'boarding-pass', color: '#d9d2fb', city: '타이베이', at: project(121.5, 25.05), bend: [-70, 0], distance: 55, status: '타이베이 가는 중', left: '1시간 10분 남음' },
].map(friend => ({
  ...friend,
  path: `M${home[0]} ${home[1]}Q${(home[0] + friend.at[0]) / 2 + friend.bend[0]} ${(home[1] + friend.at[1]) / 2 + friend.bend[1]} ${friend.at[0]} ${friend.at[1]}`,
}));
const visits = [
  { city: '오사카', at: project(135.5, 34.69) },
  { city: '삿포로', at: project(141.35, 43.06) },
  { city: '타이베이', at: project(121.5, 25.05) },
  { city: '제주', at: project(126.53, 33.4) },
];
const trips = [
  { place: '오사카', when: '4월 11일부터 3박 4일', who: [0, 1, 2] },
  { place: '제주', when: '2월 7일부터 2박 3일', who: [1, 2] },
  { place: '타이베이', when: '1월 16일부터 3박 4일', who: [0, 2] },
];

function Face({ index }: { index: number }) {
  const { face, color } = friends[index];
  return <span className="face" style={{ background: color }}><img src={withBasePath(`/brand/${face}.webp`)} alt="" /></span>;
}
function Map({ children }: React.PropsWithChildren) {
  return (
    <div className="mapbox">
      <svg className="map" viewBox="650 0 500 550" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
        <image href={withBasePath('/assets/travel-map.svg')} x="-40" y="-560" width="1520" height="1500" />
        {children}
      </svg>
    </div>
  );
}

export default function TravelStory() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        target.setAttribute('data-on', '');
        observer.unobserve(target);
      }
    }, { threshold: .45 });
    ref.current!.querySelectorAll('article').forEach(card => observer.observe(card));
    return () => observer.disconnect();
  }, []);

  return (
    <Story ref={ref} id="travel" aria-labelledby="travel-title">
      <div className="landing-grid">
        <h2 id="travel-title">공항을 넘어, 여행까지.</h2>
        <p className="lead">친구와 여행을 나누는 기능도 준비하고 있어요.</p>
        <div className="cards">
          <article>
            <h3>친구가 지금<br />어디쯤 날고 있는지</h3>
            <Map>
              {friends.map(({ name, path }) => <path key={name} className="route" d={path} />)}
              {friends.map(({ city, at }) => (
                <g key={city}><circle className="end" cx={at[0]} cy={at[1]} r="6" /><text className="city" x={at[0] + 13} y={at[1] + 5}>{city}</text></g>
              ))}
              <circle cx={home[0]} cy={home[1]} r="8" fill="#3182f6" stroke="#fff" strokeWidth="3" />
              {friends.map(({ name, face, color, path, distance }) => (
                <g key={name} className="pin" style={{ offsetPath: `path("${path}")`, offsetDistance: `${distance}%`, offsetRotate: '0deg' }}>
                  <circle r="25" fill={color} />
                  <image href={withBasePath(`/brand/${face}.webp`)} x="-16" y="-16" width="32" height="32" />
                </g>
              ))}
            </Map>
            <ul className="sheet" aria-label="친구 비행 예시">
              {friends.map(({ name, status, left }, index) => (
                <li key={name}><Face index={index} /><span><strong>{name}</strong>{status}</span><span className="left">{left}</span></li>
              ))}
            </ul>
          </article>
          <article>
            <h3>함께 다녀온 여행은<br />지도에 차곡차곡</h3>
            <Map>
              {visits.map(({ city, at }, index) => (
                <g key={city} className="visit" transform={`translate(${at[0]} ${at[1]})`} style={{ '--wait': `${index * 130}ms` } as React.CSSProperties}>
                  <g><circle r="7" /><text x="14" y="6">{city}</text></g>
                </g>
              ))}
            </Map>
            <ul className="sheet" aria-label="여행 기록 예시">
              {trips.map(({ place, when, who }) => (
                <li key={place}><span><strong>{place}</strong>{when}</span><span className="group">{who.map(index => <Face key={index} index={index} />)}</span></li>
              ))}
            </ul>
          </article>
        </div>
      </div>
    </Story>
  );
}
