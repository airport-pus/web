// Both the section entrances and the final sentence start at the same height.
const REVEAL_LINE = 0.64;
const FOCUS_DURATION_MS = 1100;
const FOCUS_END_LINE = 0.5;

export function mountScrollReveals(root: HTMLElement, signal: AbortSignal) {
  const targets = Array.from(
    root.querySelectorAll<HTMLElement>(
      [
        'main .section-title',
        '.overview-description',
        '.service-grid article',
        '.service-grid h3',
        '.service-grid p',
        '.privacy-actions',
        '.privacy-cards a',
        '.updates details',
        '.download-section .app-download',
      ].join(', '),
    ),
  );
  const pending = new Set(targets);
  const title = root.querySelector<HTMLElement>('#download-title');
  const words = title?.querySelectorAll('span');
  let frame = 0;
  let progress = -1;
  let lastTime = 0;

  // Follow slow scrolls directly, but pace a full wheel or swipe over 1.1s.
  // Limit the time step after a pause so the first frame cannot skip words.
  const focusWords = (goal: number, now: number, immediate: boolean) => {
    const step = Math.max(0, Math.min(50, now - lastTime)) / FOCUS_DURATION_MS;
    lastTime = now;
    if (!words || goal === progress) return;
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
    if (!height) return;
    // Give each entrance a short lead so the copy is readable at the center.
    const trigger = height * REVEAL_LINE;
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
    const bounds = title?.getBoundingClientRect();

    for (const { el, animate } of ready) {
      pending.delete(el);
      // Copy crossing the line with its card already moves with the parent.
      if (animate && el.parentElement?.dataset.reveal !== 'enter') {
        el.dataset.reveal = 'enter';
      } else {
        delete el.dataset.reveal;
      }
    }
    if (bounds) {
      const { top, bottom } = bounds;
      const direct = Boolean(title?.closest('section:target, section:focus-within'));
      const distance = trigger - height * FOCUS_END_LINE;
      const goal = direct ? 1 : Math.min(1, Math.max(0, (trigger - top) / distance));
      focusWords(goal, now, firstPaint || direct || bottom <= 0 || top >= height);
    }
  };
  function schedule() {
    if (!frame) frame = requestAnimationFrame(paint);
  }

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

  root.addEventListener(
    'animationend',
    (event) => {
      if (event.animationName === 'intro-rise' && event.target instanceof HTMLElement) {
        delete event.target.dataset.reveal;
      }
    },
    { signal },
  );

  signal.addEventListener(
    'abort',
    () => {
      cancelAnimationFrame(frame);
      layout.disconnect();
      for (const el of targets) delete el.dataset.reveal;
      words?.forEach((word) => word.style.removeProperty('--softness'));
      delete root.dataset.scrollReady;
    },
    { once: true },
  );
}
