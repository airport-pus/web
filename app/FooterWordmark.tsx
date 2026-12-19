'use client';

import { useEffect, useRef } from 'react';
import { withBasePath } from '../src/site-path';

// 낮은 글자(a, n, e, u) 위에 앉는 캐릭터. left는 워드마크 폭에 대한 비율이다.
const sitters = [
  { face: 'boarding-pass', left: 21, width: 9 },
  { face: 'bag-tag', left: 35.5, width: 6.4 },
  { face: 'breeze', left: 64, width: 9.4 },
];

export default function FooterWordmark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // 본문이 걷혀 워드마크가 드러날 때 빛이 한 번 지나가고 캐릭터가 올라온다.
    const main = document.querySelector('main');
    const stage = ref.current!;
    const sync = () => {
      const bottom = main ? main.getBoundingClientRect().bottom : 0;
      if (bottom < innerHeight * .55) stage.setAttribute('data-shown', '');
      else if (bottom > innerHeight) stage.removeAttribute('data-shown');
    };
    sync();
    addEventListener('scroll', sync, { passive: true });
    return () => removeEventListener('scroll', sync);
  }, []);

  return (
    <div ref={ref} className="wordmark-stage" aria-hidden="true">
      <div className="sitters">
        {sitters.map(({ face, left, width }, index) => (
          <span key={face} style={{ left: `${left}%`, width: `${width}%`, '--wait': `${250 + index * 130}ms` } as React.CSSProperties}>
            <img src={withBasePath(`/brand/${face}.webp`)} alt="" />
          </span>
        ))}
      </div>
      <div
        className="footer-wordmark"
        onPointerMove={({ currentTarget, nativeEvent }) => {
          if (nativeEvent.pointerType === 'touch') return;
          const { offsetX, offsetY } = nativeEvent;
          currentTarget.style.setProperty('--spot', `${offsetX}px, ${offsetY}px`);
        }}
      />
    </div>
  );
}
