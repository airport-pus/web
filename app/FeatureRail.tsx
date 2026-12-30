'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

const intervalMs = 4500;

function move(rail: HTMLUListElement, direction: number, from = rail.scrollLeft) {
  const [first, second] = rail.children;
  if (!second) return;
  const step = second.getBoundingClientRect().left - first.getBoundingClientRect().left;
  // The last visible group may stop between two full steps.
  const index = direction > 0 ? Math.floor((from + 1) / step) : Math.ceil((from - 1) / step);
  rail.scrollTo({ left: (index + direction) * step });
}

export default function FeatureRail({ children }: { children: ReactNode }) {
  const list = useRef<HTMLUListElement>(null);
  const drag = useRef<{ x: number; left: number } | null>(null);
  const touchStart = useRef({ x: 0, y: 0 });
  const [playing, setPlaying] = useState(true);
  const [interacting, setInteracting] = useState(false);
  const direction = useRef(1);

  useEffect(() => {
    if (!playing || interacting) return;
    const rail = list.current!;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let timer: number | undefined;
    let inView = false;
    function advance() {
      if (rail.scrollLeft <= 1) direction.current = 1;
      else if (rail.scrollWidth - rail.clientWidth - rail.scrollLeft <= 1) direction.current = -1;
      move(rail, direction.current);
    }
    function syncPlayback() {
      window.clearInterval(timer);
      if (inView && !document.hidden && !reduced.matches) {
        timer = window.setInterval(advance, intervalMs);
      }
    }
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= 0.6;
      syncPlayback();
    }, { threshold: 0.6 });
    observer.observe(rail);
    document.addEventListener('visibilitychange', syncPlayback);
    reduced.addEventListener('change', syncPlayback);
    return () => {
      window.clearInterval(timer);
      observer.disconnect();
      document.removeEventListener('visibilitychange', syncPlayback);
      reduced.removeEventListener('change', syncPlayback);
    };
  }, [playing, interacting]);

  return (
    <ul id="feature-list" ref={list} tabIndex={0} aria-label="산들 주요 기능"
      aria-keyshortcuts="ArrowLeft ArrowRight"
      onFocus={() => setPlaying(false)}
      onKeyDown={event => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        event.preventDefault();
        move(event.currentTarget, event.key === 'ArrowLeft' ? -1 : 1);
      }}
      onPointerEnter={event => { if (event.pointerType === 'mouse') setInteracting(true); }}
      onPointerLeave={event => { if (event.pointerType === 'mouse') setInteracting(false); }}
      onPointerDown={event => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        const rail = event.currentTarget;
        rail.setPointerCapture(event.pointerId);
        drag.current = { x: event.clientX, left: rail.scrollLeft };
        rail.dataset.dragging = '';
        setPlaying(false);
      }}
      onPointerMove={event => {
        if (drag.current) event.currentTarget.scrollLeft = drag.current.left + drag.current.x - event.clientX;
      }}
      onLostPointerCapture={event => {
        if (!drag.current) return;
        const rail = event.currentTarget;
        const distance = rail.scrollLeft - drag.current.left;
        delete rail.dataset.dragging;
        if (Math.abs(distance) > 40) move(rail, Math.sign(distance), drag.current.left);
        drag.current = null;
      }}
      onTouchStart={({ touches }) => {
        setInteracting(true);
        touchStart.current = { x: touches[0].clientX, y: touches[0].clientY };
      }}
      onTouchMove={({ touches }) => {
        const dx = Math.abs(touches[0].clientX - touchStart.current.x);
        const dy = Math.abs(touches[0].clientY - touchStart.current.y);
        if (dx > 8 && dx > dy) setPlaying(false);
      }}
      onTouchEnd={() => setInteracting(false)}
      onTouchCancel={() => setInteracting(false)}
      onWheel={event => { if (event.deltaX || event.shiftKey) setPlaying(false); }}>
      {children}
    </ul>
  );
}
