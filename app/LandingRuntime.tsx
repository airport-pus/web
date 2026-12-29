'use client';

import { useEffect } from 'react';
import { mountNotices } from '../src/mount-landing';

export default function LandingRuntime() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>('header.top');
    if (!header) return;
    let previousY = Math.max(0, window.scrollY);
    // 미세한 스크롤에는 반응하지 않아 헤더가 반복해서 떨리는 것을 막습니다.
    const updateHeader = () => {
      const currentY = Math.max(0, window.scrollY);
      header.dataset.scrolled = String(currentY > 60);
      const delta = currentY - previousY;
      if (currentY <= 60) header.dataset.hidden = 'false';
      else if (Math.abs(delta) >= 8) header.dataset.hidden = String(delta > 0);
      else return;
      previousY = currentY;
    };
    updateHeader();
    window.addEventListener('scroll', updateHeader, { passive: true });
    return () => { window.removeEventListener('scroll', updateHeader); delete header.dataset.hidden; delete header.dataset.scrolled; };
  }, []);
  useEffect(mountNotices, []);
  return null;
}
