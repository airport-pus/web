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
  return () => controller.abort();
}

export default function IntroMotion() {
  useEffect(mountIntro,[]);
  return null;
}
