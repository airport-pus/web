'use client';

import { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import PhoneMockup from './PhoneMockup';

const steps = [
  { label: '운항정보', description: '내 항공편을 찾아 출발 시각과 탑승구를 확인하세요. 일정이 바뀌면 변경된 시각도 함께 볼 수 있어요.' },
  { label: '공항 혼잡도', description: '어느 구간이 붐비는지 미리 살펴보고, 공항으로 출발할 시간을 정하세요.' },
  { label: '주차 현황', description: '주차장마다 남은 자리를 비교하고 어디에 차를 세울지 골라보세요.' },
  { label: '주차 요금', description: '차를 세워 둘 시간과 할인 조건을 선택해 예상 주차 요금을 확인하세요.' },
  { label: '내 항공권', description: '여행 당일 다시 찾게 되는 내 항공편 정보를 한곳에서 살펴보세요.' },
];

const Story = styled.section`
  --side-inset: max(5%, calc((100% - 1280px) / 2));
  min-height: 300svh;
  scroll-margin-top: 60px;
  .stage {
  box-sizing: border-box;
  padding-inline: var(--side-inset);
  background: radial-gradient(
    ellipse closest-side at calc(86% - var(--side-inset) / 2) 76%,
    rgb(140 200 248 / 38%), rgb(192 222 248 / 22%) 49%, transparent 100%
  );
  position: sticky;
  top: 60px;
  height: calc(100svh - 60px);
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(32px, 7vw, 110px);
  }

  .row + .row { border-top: 1px solid #e1e3e8; }
  h3 { margin: 0; }
  button {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: clamp(17px, 2vw, 30px) 0;
    border: 0;
    background: transparent;
    color: #91959e;
    transition: color 280ms ease;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    font-size: clamp(32px, 4.1vw, 66px);
    line-height: 1.25;
    letter-spacing: -.04em;
    text-align: left;
  }
  button:hover, button:focus-visible, button[aria-expanded='true'] { color: #252b33; }
  .sign { font-size: .78em; font-weight: 300; line-height: 1; }
  .panel { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .32s ease, opacity .28s ease; }
  .panel[aria-hidden="false"] { grid-template-rows: 1fr; opacity: 1; }
  .clip { overflow: hidden; }
  .detail { margin: 0; max-width: 38em; padding-bottom: 22px; font-size: clamp(14px, 1.3vw, 18px); line-height: 1.65; color: #505965; word-break: keep-all; }
  .device { width: min(83%, 370px, 41svh); justify-self: center; }
  .device > div { width: 100%; margin: 0; }
  @media (max-width: 650px) {
    .stage { grid-template-columns: 1.3fr 1fr; column-gap: 5vw; }
    button { font-size: clamp(22px, 5.8vw, 34px); padding: 15px 0; }
  }
  @media (prefers-reduced-motion: reduce), (max-height: 640px) {
    min-height: auto;
    .stage { position: static; height: auto; padding-block: 60px; }
    .panel, button { transition: none; }
  }
`;

export default function PhoneStory() {
  const [open, setOpen] = useState<number | null>(null);
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const scrollStep = useRef<number | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!track.current || !stage.current) return;
      const style = getComputedStyle(stage.current);
      if (style.position !== 'sticky') {
        scrollStep.current = null;
        return;
      }
      const distance = track.current.offsetHeight - stage.current.offsetHeight;
      const progress = (parseFloat(style.top) - track.current.getBoundingClientRect().top) / distance;
      const next = progress < 0 ? null : Math.min(steps.length - 1, Math.floor(progress * steps.length));
      if (next !== scrollStep.current) {
        scrollStep.current = next;
        setOpen(next);
      }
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
    if (index === open || !track.current || !stage.current) {
      setOpen(null);
      return;
    }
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
      <div className="features">
        {steps.map(({ label, description }, index) => (
          <div className="row" key={label}>
            <h3>
              <button type="button" aria-expanded={open === index}
                aria-controls={`phone-detail-${index}`}
                onClick={() => select(index)}>
                {label}<span className="sign" aria-hidden="true">{open === index ? '−' : '+'}</span>
              </button>
            </h3>
            <div className="panel" id={`phone-detail-${index}`} aria-hidden={open !== index}>
              <div className="clip"><p className="detail">{description}</p></div>
            </div>
          </div>
        ))}
      </div>
      <div className="device"><PhoneMockup /></div>
      </div>
    </Story>
  );
}
