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
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  root.querySelectorAll('.services article').forEach(card=>observer.observe(card));
  return ()=>{ controller.abort(); observer.disconnect(); };
}

export default function IntroMotion() {
  useEffect(mountIntro,[]);
  return null;
}
