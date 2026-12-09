'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import PhoneMockup from './PhoneMockup';

const steps = [
  ['운항정보', '내 항공편의 출발 시각과', '탑승구를 확인하세요'],
  ['공항 혼잡도', '공항에 가기 전,', '보안검색 줄을 살펴보세요'],
  ['주차 현황', '주차장마다 남은 자리를', '한눈에 비교하세요'],
  ['주차 요금', '차를 세워 둘 시간으로', '예상 요금을 확인하세요'],
  ['내 항공권', '내 항공편을 담아 두고', '원하는 시간에 알림을 받으세요'],
];

const Story = styled.section`
  position: relative;
  height: ${steps.length * 100}svh;
  background: #fff;

  .stage {
    position: sticky;
    top: 0;
    height: 100svh;
    width: min(920px, 100% - 64px);
    margin: auto;
    display: grid;
    grid-template-columns: 1fr 1fr;
    column-gap: clamp(48px, 7vw, 100px);
    align-items: center;
    padding-block: 62px 26px;
  }
  .choices { grid-area: 1 / 1; }
  .row { border-bottom: 1px solid #e4e7eb; }
  .row:first-child { border-top: 1px solid #e4e7eb; }
  button {
    display: flex; align-items: center; justify-content: space-between;
    width: 100%; padding: clamp(10px, 1.8vh, 20px) 0;
    border: 0; background: transparent; color: #74808c;
    text-align: left; font: inherit; font-weight: 650;
    font-size: clamp(24px, 2.7vw, 38px); line-height: 1.2;
    letter-spacing: -.04em; cursor: pointer;
  }
  button[aria-pressed='true'] { color: var(--ink); }
  button span { font-size: .72em; font-weight: 400; }
  .detail { margin: 0; padding-bottom: 18px; font-size: 16px; line-height: 1.6; color: var(--ink2); }
  .device { grid-area: 1 / 2; width: min(332px, 100%, calc((100svh - 96px) / 2.05)); }
  .device > div { width: 100%; margin: 0; }
  .mobile-detail { display: none; }
  @media (max-width: 760px) {
    .stage {
      width: 100%; padding: 68px 16px 16px;
      grid-template: auto auto auto / 1fr; justify-items: center;
      align-content: safe center; gap: 16px; overflow: clip;
    }
    .choices { display: flex; justify-content: center; flex-wrap: wrap; gap: 0 12px; }
    .row, .row:first-child { border: 0; }
    button { font-size: 14px; padding: 9px 0; border-bottom: 2px solid transparent; }
    button[aria-pressed='true'] { border-color: currentColor; }
    button span, .detail { display: none; }
    .mobile-detail { display: block; grid-row: 2; margin: 0; font-size: 24px; font-weight: 700; line-height: 1.3; text-align: center; color: var(--ink); }
    .device { grid-area: 3 / 1; width: min(300px, 70vw); }
  }
  @media (prefers-reduced-motion: reduce), (max-height: 540px) {
    height: auto;
    .stage { position: static; height: auto; padding-block: 64px; }
    .device { width: min(300px, 70vw, 100%); }
  }
`;

export default function PhoneStory() {
  const [open, setOpen] = useState(0);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!track.current || !stage.current) return;
      const style = getComputedStyle(stage.current);
      if (style.position !== 'sticky') return;
      const distance = Math.max(1, track.current.offsetHeight - stage.current.offsetHeight);
      const progress = Math.max(0, -track.current.getBoundingClientRect().top / distance);
      setOpen(Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    preference.addEventListener('change', schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      preference.removeEventListener('change', schedule);
    };
  }, []);

  function select(index: number) {
    if (!track.current || !stage.current || index === open) return;
    setOpen(index);
    const style = getComputedStyle(stage.current);
    if (style.position === 'sticky') {
      const start = window.scrollY + track.current.getBoundingClientRect().top - parseFloat(style.top);
      const distance = track.current.offsetHeight - stage.current.offsetHeight;
      window.scrollTo({ top: start + distance * (index + 0.5) / steps.length, behavior: 'instant' });
    }
  }

  return (
    <Story ref={track} id="phone-story" aria-label="산들 앱 기능">
      <div className="stage" ref={stage}>
        <div className="choices" role="group" aria-label="기능 선택">
          {steps.map(([label, first, second], index) => (
            <div className="row" key={label}>
              <button type="button" aria-pressed={open === index} onClick={() => select(index)}>
                {label}<span aria-hidden="true">{open === index ? '−' : '+'}</span>
              </button>
              {open === index && <p className="detail">{first} {second}</p>}
            </div>
          ))}
        </div>
        <p className="mobile-detail">{steps[open][1]}<br />{steps[open][2]}</p>
        <div className="device"><PhoneMockup /></div>
      </div>
    </Story>
  );
}
