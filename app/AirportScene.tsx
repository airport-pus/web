import { useId } from 'react';
import { withBasePath } from '../src/site-path';

const frames = {
  wink: '880 563 334 350',
  luggage: '42 72 436 398',
  music: '565 56 450 381',
  ticket: '1104 82 346 357',
  nap: '250 566 483 401',
};

// The original pillow sits in front of the animated head.
function TravelPillow() {
  const id = useId();
  return <svg className="pillow" viewBox={frames.nap} aria-hidden="true" overflow="hidden">
    <defs>
      <clipPath id={id}>
        <path d="M250 710H326 C325 762 323 798 337 814 C350 828 382 838 419 849 C464 861 490 881 487 920 L487 959 H521 L521 918 C522 869 567 853 609 830 C648 811 648 800 645 715 H733 V967 H250Z" />
      </clipPath>
    </defs>
    <g clipPath={'url(#'+id+')'}>
      <image href={withBasePath('/brand/cast.png')} width="1536" height="1024"/>
    </g>
  </svg>;
}

// The lenses follow the tilt of the face in the luggage frame.
function Sunglasses() {
  const lens = useId();
  return (
    <g transform="translate(351 215) rotate(-9)" className="sunglasses">
      <defs>
        <linearGradient id={lens} x2="0" y2="1">
          <stop stopColor="#101423" />
          <stop offset=".68" stopColor="#27334b" />
          <stop offset="1" stopColor="#435880" />
        </linearGradient>
      </defs>
      <g stroke="#151828" strokeLinejoin="round" strokeLinecap="round">
        <path d="M-163-12Q-140-24-94-24M-16-19Q0-27 17-19M81-26L99-18"
          strokeWidth="12" fill="none" />
        <path d="M-101-32Q-62-43-13-33Q-5-31-9-10C-13 23-21 37-53 37S-95 19-101-32Z
                 M12-33Q46-42 84-32C88 17 77 36 52 36S18 21 10-11Q6-29 12-33Z"
          fill={`url(#${lens})`} strokeWidth="8" />
      </g>
      <path d="M-73-26h15l-24 31-5-13Zm107 0h14L25 3l-4-13Z" fill="#d6eeff" opacity=".55" />
    </g>
  );
}

export function Mascot({face}:{face:keyof typeof frames}) {
  const still = <svg viewBox={frames[face]} className={'mascot '+face} aria-hidden="true" overflow="hidden">
    <image href={withBasePath('/brand/cast.png')} width="1536" height="1024"/>
    {face === 'luggage' && <Sunglasses />}
  </svg>;
  if (face === 'nap') return <span className="companion resting" aria-hidden="true">
    {still}
    <canvas width="480" height="480" />
    <TravelPillow />
  </span>;
  if (face !== 'wink') return still;
  return <span className="companion" aria-hidden="true">
    {still}
    <canvas width="480" height="480" />
  </span>;
}
