'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { CrowdScreen, FlightScreen, ParkingScreen, TicketScreen } from './AppScreens';
import PhoneMockup from './PhoneMockup';
import { landingTitle } from '../src/styles/hero';
import { withBasePath } from '../src/site-path';

const features = [
  ['운항정보', '출발 시각과 탑승구를 확인하세요.'],
  ['공항 혼잡도', '덜 붐비는 보안검색대를 찾아보세요.'],
  ['주차 안내', '빈자리와 예상 요금을 확인하세요.'],
  ['내 항공권', '원하는 시간에 출발 알림을 받으세요.'],
];

const screens = [FlightScreen, CrowdScreen, ParkingScreen, TicketScreen];

const FeatureTrack = styled.div`
  margin-block: 60px;
  @media (min-height: 540px) and (prefers-reduced-motion: no-preference) {
    height: calc(100svh - 60px + ${features.length * 36}svh);
    & > section { position: sticky; top: 60px; }
  }
`;

const Features = styled.section`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: calc(100svh - 60px);
  padding-block: clamp(8px, 2svh, 20px);
  scroll-margin-top: 0;
  @font-face {
    font-family: 'Sandeul Pretendard';
    src: url('${withBasePath('/fonts/PretendardVariable.woff2')}') format('woff2');
    font-weight: 100 900;
    font-display: swap;
  }
  font-family: 'Sandeul Pretendard', Pretendard, sans-serif;
  color: var(--ink);
  .intro { display: grid; text-align: center; max-width: 38em; margin: 0 auto; }
  h2 { ${landingTitle} font-family: inherit; margin: 0; }
  p { margin: 0; }
  .sky { position: relative; isolation: isolate; overflow: clip; container-type: size; display: grid; place-items: center; }
  .device > div { width: min(48vw, 310px, calc((94cqh - 23px) / 2.05)); margin: auto; }
  .screen { height: 100%; animation: reveal-feature 240ms ease-out; }
  .cloud { position: absolute; z-index: -1; width: clamp(110px, 24vw, 320px); aspect-ratio: 2; opacity: .9;
    background: radial-gradient(ellipse at 50% 49%, #f5faff 27%, transparent 28%),
      radial-gradient(ellipse at 34% 60%, #e9f3fa 26%, transparent 27%),
      radial-gradient(ellipse at 66% 63%, #ecf6fc 28%, transparent 29%),
      radial-gradient(ellipse at 50% 72%, #e0edf6 35%, transparent 36%);
    filter: blur(2px);
    animation: cloud-drift 5s ease-in-out infinite alternate;
  }
  .near-left { right: 54%; top: 48%; }
  .far-left { right: 73%; top: 12%; scale: .72; opacity: .65; animation-delay: -5s; }
  .near-right { left: 56%; top: 25%; animation-delay: -8s; }
  .far-right { left: 72%; top: 58%; scale: .68; opacity: .7; animation-delay: -3s; }
  @keyframes cloud-drift { from { transform: translateY(-3px); } to { transform: translateY(3px); } }
  .controls { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 auto; max-width: 100%; }
  .feature-nav { display: flex; align-items: center; justify-content: center; gap: 8px; padding-block: 6px; }
  .feature-nav button, .pause { flex: none; border: 0; border-radius: 999px; font: inherit; cursor: pointer; color: var(--ink); }
  .feature-nav button { white-space: nowrap; position: relative; isolation: isolate; overflow: hidden; background: white; padding: 10px 18px; box-shadow: 0 2px 9px #172a3f12; }
  .feature-nav button[aria-pressed=true] { font-weight: 600; }
  .pill-fill { position: absolute; inset: 0; z-index: -1; background: #e5e7e9; transform-origin: left; animation: fill-feature 6.5s linear forwards; }
  @keyframes fill-feature { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .pause { width: 36px; height: 36px; background: #f4f5f6; font-size: 13px; }
  .feature-label { color: var(--blue); font-size: 16px; font-weight: 600; margin-bottom: 8px; }
  .passage { grid-area: 2 / 1; visibility: hidden; }
  .passage[aria-hidden=false] { visibility: visible; animation: reveal-feature 240ms ease-out; }
  .passage h2 { margin-bottom: 12px; }
  .passage p { color: var(--ink2); font-size: 17px; line-height: 1.7; text-wrap: pretty; }
  @keyframes reveal-feature { from { opacity: 0; } to { opacity: 1; } }
  @media (max-width: 767px) {
    .passage p { font-size: 16px; }
    .feature-nav button { font-size: 14px; padding: 8px 12px; }
  }
  @media (max-width: 540px) {
    .feature-nav { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
    .controls { gap: 12px; }
  }
  @media (max-height: 500px) and (min-aspect-ratio: 3/2) {
    & { grid-template-columns: 1fr 0.65fr; grid-template-rows: 1fr auto; }
    .intro { align-self: center; }
    .sky { grid-column: 2; grid-row: 1 / 3; }
    .controls { grid-column: 1; flex-wrap: wrap; }
    .feature-nav { flex-wrap: wrap; }
    .passage h2 { font-size: 24px; line-height: 1.25; }
    .passage p { font-size: 14px; }

  }
  @media (prefers-reduced-motion: reduce) {
    .passage, .cloud, .screen { animation: none; }
  }
`;

export default function PhoneStory() {
  const track = useRef<HTMLDivElement>(null);
  const nav = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState(0);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const Screen = screens[selected];
  const headlines = ['내 항공편을 바로 찾아보세요', '보안검색 줄을 미리 살펴보세요', '빈자리부터 주차 요금까지', '출발 알림은 원하는 시간에'];
  const chips = ['✈️ 운항정보', '🧳 공항 혼잡도', '🅿️ 주차 안내', '🎫 내 항공권'];

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncMotion = () => setPaused(motion.matches);
    syncMotion();
    motion.addEventListener('change', syncMotion);
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    if (nav.current) observer.observe(nav.current);
    return () => { observer.disconnect(); motion.removeEventListener('change', syncMotion); };
  }, []);

  useEffect(() => {
    const container = track.current!;
    const panel = container.firstElementChild!;
    let frame = 0;
    let previous = 0;
    function syncStep() {
      frame = 0;
      const distance = container.clientHeight - panel.clientHeight;
      if (distance <= 0) return;
      const progress = (60 - container.getBoundingClientRect().top) / distance;
      const step = Math.max(0, Math.min(features.length - 1, Math.floor(progress * features.length)));
      // Leave manual selections and timed playback alone within a step.
      if (step !== previous) {
        previous = step;
        setSelected(step);
      }
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(syncStep);
    }
    const resize = new ResizeObserver(schedule);
    resize.observe(container);
    window.addEventListener('scroll', schedule, { passive: true });
    return () => {
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const [pageVisible, setPageVisible] = useState(true);
  useEffect(() => {
    const sync = () => setPageVisible(!document.hidden);
    sync();
    document.addEventListener('visibilitychange', sync);
    return () => document.removeEventListener('visibilitychange', sync);
  }, []);

  return (
    <FeatureTrack ref={track} id="phone-story">
      <Features className="landing-grid" aria-label="산들 기능 소개">
        <div className="intro" id="feature-description">
          <span className="feature-label">Features</span>
          {features.map(([title, text], index) => (
            <div className="passage" key={title} aria-hidden={index !== selected}>
              <h2>{headlines[index]}</h2>
              <p>{text}</p>
            </div>
          ))}
        </div>
        <div className="sky" aria-hidden="true">
          <span className="cloud far-left" /><span className="cloud near-left" />
          <span className="cloud near-right" /><span className="cloud far-right" />
          <div className="device"><PhoneMockup><div className="screen" key={selected}><Screen /></div></PhoneMockup></div>
        </div>
        <div className="controls">
          <div className="feature-nav" ref={nav} role="group" aria-label="기능 선택">
            {features.map(([title], index) => (
              <button key={title} type="button" aria-label={title} aria-pressed={selected === index}
                aria-controls="feature-description" onClick={() => { setSelected(index); setPaused(true); }}>
                {selected === index && (
                  <span aria-hidden="true" className="pill-fill"
                    style={{ animationPlayState: visible && pageVisible && !paused ? 'running' : 'paused' }}
                    onAnimationEnd={() => setSelected((index + 1) % features.length)} />
                )}
                {chips[index]}
              </button>
            ))}
          </div>
          <button className="pause" type="button" aria-label={paused ? '자동 재생' : '자동 전환 일시정지'}
            onClick={() => setPaused(value => !value)}>{paused ? '▶' : 'Ⅱ'}</button>
        </div>
      </Features>
    </FeatureTrack>
  );
}
