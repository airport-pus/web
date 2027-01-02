import { useId } from 'react';
import { withBasePath } from '../src/site-path';

const frame = '250 566 483 401';
const cast = withBasePath('/brand/cast.png');

export default function SleepingMascot() {
  const pillowId = useId();

  return (
    <span className="companion resting" aria-hidden="true">
      <svg viewBox={frame} className="mascot nap" overflow="hidden">
        <image href={cast} width="1536" height="1024" />
      </svg>
      <canvas width="480" height="480" />
      {/* Keep the original pillow in front of the animated face. */}
      <svg className="pillow" viewBox={frame} overflow="hidden">
        <defs>
          <clipPath id={pillowId}>
            <path d="M250 710H326 C325 762 323 798 337 814 C350 828 382 838 419 849 C464 861 490 881 487 920 L487 959 H521 L521 918 C522 869 567 853 609 830 C648 811 648 800 645 715 H733 V967 H250Z" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${pillowId})`}>
          <image href={cast} width="1536" height="1024" />
        </g>
      </svg>
    </span>
  );
}
