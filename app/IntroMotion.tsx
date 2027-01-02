'use client';

import { useEffect, useRef } from 'react';
import { createCompanionRenderer, mountCompanions } from '../src/companions';
import { mountScrollReveals } from '../src/scroll-reveals';

function mountWordmark(root: HTMLElement, signal: AbortSignal) {
  const wordmark = root.querySelector<HTMLElement>('.ending-wordmark');
  if (!wordmark) return;

  const illuminate = (event: PointerEvent) => {
    wordmark.style.setProperty('--light-x', event.offsetX + 'px');
    wordmark.style.setProperty('--light-y', event.offsetY + 'px');
    if (!wordmark.hasAttribute('data-lit')) wordmark.dataset.lit = '';
  };
  const fade = () => {
    delete wordmark.dataset.lit;
  };
  const options = { signal, passive: true };
  wordmark.addEventListener('pointerenter', illuminate, options);
  wordmark.addEventListener('pointermove', illuminate, options);
  wordmark.addEventListener('pointerleave', fade, options);
  wordmark.addEventListener('pointercancel', fade, options);
  signal.addEventListener('abort', fade, { once: true });
}

export default function IntroMotion({ children }: React.PropsWithChildren) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const showLogo = new URLSearchParams(location.search).get('logo') === 'en';
    root.querySelector('.signature')?.classList.toggle('english', showLogo);

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    // Preserve the mascot's pose while motion is paused.
    let renderer: ReturnType<typeof createCompanionRenderer>;
    let motion: AbortController | undefined;
    const syncMotion = () => {
      motion?.abort();
      if (reduced.matches) return;
      motion = new AbortController();
      renderer ??= createCompanionRenderer(root);
      if (renderer) mountCompanions(renderer, motion.signal);
      mountScrollReveals(root, motion.signal);
      mountWordmark(root, motion.signal);
    };
    reduced.addEventListener('change', syncMotion);
    syncMotion();

    return () => {
      motion?.abort();
      reduced.removeEventListener('change', syncMotion);
    };
  }, []);

  return (
    <div ref={rootRef} className="introPage">
      {children}
    </div>
  );
}
