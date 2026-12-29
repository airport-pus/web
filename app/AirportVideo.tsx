'use client';

import { useEffect, useRef, useState } from 'react';
import { withBasePath } from '../src/site-path';

const movie = withBasePath('/brand/airport.mp4');

export default function AirportVideo() {
  const video = useRef<HTMLVideoElement>(null);
  const userPaused = useRef(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const player = video.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    player.muted = true;

    function sync() {
      if (!visible || document.hidden || reduced.matches || userPaused.current) {
        player.pause();
      } else {
        // Low power mode may require a tap. Keep the play button available.
        player.play().catch(() => setPlaying(false));
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= .55) visible = true;
      else if (!entry.isIntersecting) visible = false;
      else return;
      sync();
    }, {threshold: [0, .55]});
    observer.observe(player);
    reduced.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      reduced.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      player.pause();
    };
  }, []);

  function toggle() {
    const player = video.current!;
    userPaused.current = !player.paused;
    if (userPaused.current) player.pause();
    else player.play().catch(() => setPlaying(false));
  }

  return (
    <div className="airport-film">
      <video ref={video} src={movie} poster={withBasePath('/brand/airport.png')}
        width="1920" height="1080" preload="metadata" muted loop playsInline
        aria-label="산들 소개 영상. 보안검색 줄 길어? 내 비행기 출발 1시간 전에 알려 달라고 채팅하면 산들이 답하고 출발 1시간 전에 알림이 와요. KE1533 김해에서 제주, 15시 10분 출발."
        onPlaying={() => setPlaying(true)} onPause={() => setPlaying(false)}
      />
      <button type="button" className="film-toggle" aria-label={playing ? '소개 영상 일시 정지' : '소개 영상 재생'}
        onClick={toggle}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M3 2h3.5v12H3zm6.5 0H13v12H9.5z"/> : <path d="M3 1.5 14 8 3 14.5Z"/>}
        </svg>
      </button>
      <noscript><a href={movie}>산들 소개 영상 보기</a></noscript>
    </div>
  );
}
