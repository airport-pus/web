'use client';
import { useEffect } from 'react';
import { mountCompanions } from '../src/companions';

export function mountIntro() {
  const root = document.querySelector<HTMLElement>('.introPage')!;
  if (new URLSearchParams(location.search).get('logo') === 'en') {
    root.querySelector('.signature')?.classList.add('english');
  }
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const controller = new AbortController();
  mountCompanions(root, reduced, controller.signal);

  const wordmark = root.querySelector<HTMLElement>('.ending-wordmark');
  if (wordmark) {
    const options = { signal: controller.signal, passive: true };
    const illuminate = (event: PointerEvent) => {
      if (reduced.matches) return;
      wordmark.style.setProperty('--light-x', event.offsetX + 'px');
      wordmark.style.setProperty('--light-y', event.offsetY + 'px');
      if (!wordmark.hasAttribute('data-lit')) wordmark.dataset.lit = '';
    };
    const fade = () => { delete wordmark.dataset.lit; };
    wordmark.addEventListener('pointerenter', illuminate, options);
    wordmark.addEventListener('pointermove', illuminate, options);
    wordmark.addEventListener('pointerleave', fade, options);
    wordmark.addEventListener('pointercancel', fade, options);
  }
  return () => controller.abort();
}

export default function IntroMotion() {
  useEffect(mountIntro,[]);
  return null;
}
