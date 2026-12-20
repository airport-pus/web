'use client';
import { useEffect } from 'react';
import { mountCompanions } from '../src/companions';

export function mountIntro() {
  const root = document.querySelector<HTMLElement>('.introPage')!;
  if (new URLSearchParams(location.search).get('logo') === 'en') {
    const signature = root.querySelector<HTMLElement>('.signature')!;
    const logo = signature.querySelector('img')!;
    signature.classList.add('english');
    logo.src = logo.src.replace('sandeul-round.svg','sandeul.svg');
    logo.width = 250;
    logo.height = 64;
    logo.alt = 'Sandeul';
  }
  const scene = root.querySelector<HTMLElement>('.scene')!;
  const rail = root.querySelector<HTMLElement>('.rail')!;
  const [prev,next] = Array.from(root.querySelectorAll<HTMLButtonElement>('.controls button'));
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const controller = new AbortController();
  mountCompanions(root, reduced, controller.signal);
  const options = {signal: controller.signal, passive:true};
  function update() {
    const bounds = scene.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, (innerHeight*.65 - bounds.top)/(innerHeight*.65 + bounds.height*.3)));
    scene.style.setProperty('--scroll', reduced.matches?'0':String(progress));
  }
  function paginate() {
    prev.disabled = rail.scrollLeft < 2;
    next.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 2;
  }
  [prev,next].forEach((button,i)=>button.addEventListener('click',()=>{
    rail.scrollTo({left:i?rail.scrollWidth:0,behavior:reduced.matches?'instant':'smooth'});
  },options));
  rail.addEventListener('scroll',paginate,options);
  window.addEventListener('scroll',update,options);
  window.addEventListener('resize',()=>{update(); paginate()},options);
  reduced.addEventListener('change', update, options);
  update();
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
