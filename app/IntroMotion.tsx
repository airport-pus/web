'use client';
import { useEffect } from 'react';
import { mountCompanions } from '../src/companions';

function mountScrollReveals(root: HTMLElement, reduced: MediaQueryList, signal: AbortSignal) {
  if (reduced.matches) return;

  const targets = Array.from(root.querySelectorAll<HTMLElement>([
    'main .section-title', '.overview-description',
    '.service-grid article', '.service-grid h3', '.service-grid p',
    '.privacy-actions', '.privacy-cards a', '.updates details',
    '.download-section .app-download',
  ].join(', ')));
  const pending = new Set(targets);
  const title = root.querySelector<HTMLElement>('#download-title')!;
  const words = title.querySelectorAll('span');
  let frame = 0;
  let progress = -1;
  let lastTime = 0;
  const focusDuration = 1100;

  // Follow slow scrolls directly, but pace a full wheel or swipe over 1.1s.
  // Limit the time step after a pause so the first frame cannot skip words.
  const focusWords = (goal: number, now: number, immediate: boolean) => {
    const step = Math.max(0, Math.min(50, now - lastTime)) / focusDuration;
    lastTime = now;
    if (goal === progress) return;
    progress = immediate ? goal : Math.max(progress - step, Math.min(goal, progress + step));
    if (progress !== goal) schedule();

    // Overlap consecutive words by half their fade, easing both ends.
    const stage = progress * (words.length + 1);
    words.forEach((word, index) => {
      const t = Math.min(1, Math.max(0, (stage - index) / 2));
      const focus = t * t * (3 - 2 * t);
      word.style.setProperty('--softness', String(1 - focus));
    });
  };

  const paint = (now: number, firstPaint = false) => {
    frame = 0;
    const height = window.innerHeight;
    // Give each entrance a short lead so the copy is readable at the center.
    const trigger = height * .64;
    const destination = root.querySelector('section:target');

    // Read all positions before animating anything. A fast scroll can skip
    // entire sections, so clear those without playing an offscreen entrance.
    const ready = [];
    for (const el of pending) {
      const top = el.getBoundingClientRect().top;
      const direct = destination?.contains(el) || el.matches(':focus-within');
      if (top <= trigger || direct) {
        ready.push({ el, animate: !firstPaint && !direct && top >= 0 });
      }
    }
    const { top, bottom } = title.getBoundingClientRect();
    const direct = title.closest('section:target, section:focus-within');
    const goal = direct ? 1 : Math.min(1, Math.max(0, (trigger - top) / (trigger - height / 2)));

    for (const { el, animate } of ready) {
      pending.delete(el);
      // Copy crossing the line with its card already moves with the parent.
      if (animate && el.parentElement?.dataset.reveal !== 'enter') {
        el.dataset.reveal = 'enter';
      } else {
        delete el.dataset.reveal;
      }
    }
    focusWords(goal, now, firstPaint || !!direct || bottom <= 0 || top >= height);
  };
  const schedule = () => {
    if (!frame) frame = requestAnimationFrame(paint);
  };

  paint(performance.now(), true);
  for (const el of pending) el.dataset.reveal = 'pending';
  root.dataset.scrollReady = '';
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });
  window.addEventListener('hashchange', schedule, { signal });
  root.addEventListener('focusin', schedule, { signal });
  root.addEventListener('focusout', schedule, { signal });
  const layout = new ResizeObserver(schedule);
  layout.observe(root);

  root.addEventListener('animationend', event => {
    if (event.animationName === 'intro-rise' && event.target instanceof HTMLElement) {
      delete event.target.dataset.reveal;
    }
  }, { signal });

  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame);
    layout.disconnect();
    for (const el of targets) delete el.dataset.reveal;
    for (const word of words) word.style.removeProperty('--softness');
    delete root.dataset.scrollReady;
  }, { once: true });
}

export function mountIntro() {
  const root = document.querySelector<HTMLElement>('.introPage')!;
  if (new URLSearchParams(location.search).get('logo') === 'en') {
    root.querySelector('.signature')?.classList.add('english');
  }
  const reduced = matchMedia('(prefers-reduced-motion:reduce)');
  const controller = new AbortController();
  mountCompanions(root, reduced, controller.signal);
  let motion = new AbortController();
  mountScrollReveals(root, reduced, motion.signal);
  reduced.addEventListener('change', () => {
    motion.abort();
    motion = new AbortController();
    mountScrollReveals(root, reduced, motion.signal);
  }, { signal: controller.signal });
  controller.signal.addEventListener('abort', () => motion.abort(), { once: true });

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
