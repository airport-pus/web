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

export function Mascot({face}:{face:keyof typeof frames}) {
  const still = <svg viewBox={frames[face]} className={'mascot '+face} aria-hidden="true" overflow="hidden">
    <image href={withBasePath('/brand/cast.png')} width="1536" height="1024"/>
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
