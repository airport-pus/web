'use client';

import { useEffect, useState } from 'react';
import { withBasePath } from '../src/site-path';
import './flight-replay.css';

const duration = 10;
const coast = withBasePath('/assets/korea-japan.svg');
const airports = [
  { x: 58, y: 177, city: '부산', code: 'PUS' },
  { x: 342, y: 159, city: '도쿄', code: 'NRT' },
];

export default function FlightReplay() {
  const [seconds, setSeconds] = useState(4);
  const [playing, setPlaying] = useState(false);
  const finished = seconds >= duration;

  useEffect(() => {
    if (!playing) return;
    let frame: number;
    let last = performance.now();
    function advance(now: number) {
      const elapsed = Math.max(0, now - last) / 1000;
      last = now;
      setSeconds(t => Math.min(duration, t + elapsed));
      frame = requestAnimationFrame(advance);
    }
    frame = requestAnimationFrame(advance);
    return () => cancelAnimationFrame(frame);
  }, [playing]);

  useEffect(() => {
    if (finished) setPlaying(false);
  }, [finished]);

  // Split the quadratic at the playhead so the line ends exactly at the jet.
  const p = seconds / duration;
  const x = 58 + 284 * p;
  const y = 177 - 318 * p + 300 * p * p;
  const angle = Math.atan2(600 * p - 318, 284) * 180 / Math.PI;

  return (
    <div className="flight-replay">
      <svg className="flight-map" preserveAspectRatio="xMidYMid slice" viewBox="0 0 400 380" role="img"
        aria-label="부산 김해공항에서 도쿄 나리타공항까지 비행 경로">
        <image href={coast} x="-30" y="-60" width="460" height="500" />
        <g strokeLinecap="round" fill="none">
          <path d="M58 177 Q200 18 342 159" stroke="#6e9fd7" strokeWidth="3" strokeDasharray="3 7" />
          <path d={`M58 177 Q${58 + 142*p} ${177 - 159*p} ${x} ${y}`} stroke="#146ff6" strokeWidth="4" />
        </g>
        {airports.map(({ x, y, city, code }) => (
          <g key={code} transform={`translate(${x} ${y})`} textAnchor="middle">
            <circle fill="#176ef6" r="8" stroke="white" strokeWidth="3.5"/>
            <text y="35" fill="#163457" fontSize="18" fontWeight="750">{city}</text>
            <text y="53" fill="#47688b" fontSize="13" fontWeight="630" letterSpacing="1">{code}</text>
          </g>
        ))}
        <path transform={`translate(${x} ${y}) rotate(${angle.toFixed(4)})`} fill="#1269ee" stroke="white"
          strokeWidth="4" strokeLinejoin="round" paintOrder="stroke"
          d="M22 0Q21-3 15-3H6L-5-18H-9L-4-3H-14L-19-9H-22L-20 0L-22 9H-19L-14 3H-4L-9 18H-5L6 3H15Q21 3 22 0Z"/>
      </svg>
      <div className="flight-controls">
        <button type="button"
          aria-label={finished ? '비행 경로 다시 재생' : playing ? '비행 경로 일시 정지' : '비행 경로 재생'}
          onClick={() => {
            if (finished) setSeconds(0);
            setPlaying(!playing);
          }}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            {finished
              ? <path d="M4 10a8.5 8.5 0 1 1 1 7M4 4v6h6" stroke="currentColor" fill="none" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round"/>
              : <path d={playing ? 'M5 4h5v16H5zM14 4h5v16h-5z' : 'M6 4Q6 2 8 3L21 11Q22 12 21 13L8 21Q6 22 6 20Z'}/>}
          </svg>
        </button>
        <input type="range" aria-label="비행 경로 재생 위치" aria-valuetext={`${duration}초 중 ${Math.floor(seconds)}초`}
          min="0" max={duration} step="0.1" value={seconds}
          onChange={event => { setPlaying(false); setSeconds(event.currentTarget.valueAsNumber); }}/>
        <span>0:{String(Math.floor(seconds)).padStart(2, '0')} / 0:{duration}</span>
      </div>
    </div>
  );
}
