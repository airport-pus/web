'use client';
import { mountAirportScroll } from '../src/airport-scroll';
import { useEffect } from 'react';
import { mountCompanions } from '../src/companions';
import { withBasePath } from '../src/site-path';

export function mountIntro() {
  const root = document.querySelector<HTMLElement>('.introPage')!;
  if (new URLSearchParams(location.search).get('logo') === 'en') {
    const signature = root.querySelector<HTMLElement>('.signature')!;
    const logo = signature.querySelector('img')!;
    signature.classList.add('english');
    logo.src = withBasePath('/brand/sandeul.svg');
    logo.width = 250;
    logo.height = 64;
    logo.alt = 'Sandeul';
  }
  const scene = root.querySelector<HTMLElement>('.scene')!;
  const rail = root.querySelector<HTMLElement>('.rail')!;
  const [prev,next] = Array.from(root.querySelectorAll<HTMLButtonElement>('.tips .controls button'));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const controller = new AbortController();
  mountCompanions(root, reduced, controller.signal);
  const options = {signal: controller.signal, passive:true};
  mountAirportScroll(scene, reduced, controller.signal);
  function paginate() {
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  [prev,next].forEach((button,i)=>button.addEventListener('click',()=>{
    rail.scrollTo({left:i?rail.scrollWidth:0,behavior:reduced.matches?'instant':'smooth'});
  },options));
  rail.addEventListener('scroll',paginate,options);
  window.addEventListener('resize',paginate,options);
  paginate();
  const observer = new IntersectionObserver(entries=>{
    for(const entry of entries) if(entry.isIntersecting) {
      entry.target.classList.add('arrived');
      observer.unobserve(entry.target);
    }
  },{threshold:.12});
  root.querySelectorAll('article').forEach(card=>observer.observe(card));
  return ()=>{ controller.abort(); observer.disconnect() };
}

export default function IntroMotion() {
  useEffect(mountIntro,[]);
  return null;
}
