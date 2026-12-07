'use client';

import styled, { keyframes } from 'styled-components';
import { withBasePath } from '../src/site-path';

const hover = keyframes`
  0%,100% { transform:translateY(0) rotate(-2deg); }
  50% { transform:translateY(-8px) rotate(2deg); }
`;

const Hero = styled.main`
  min-height:100svh;
  box-sizing:border-box;
  display:grid;
  align-content:center;
  justify-items:center;
  padding:clamp(36px,7svh,84px) 20px;
  text-align:center;
  overflow:clip;
  background:linear-gradient(white 2%,#faf9f6 48%,white 96%);
  .cast { width:min(790px,92vw,94svh); aspect-ratio:2.75; position:relative; }
  .cast span { display:block; position:absolute; }
  img { display:block; width:100%; height:auto; }
  .breeze { width:37%; left:0; bottom:11%; rotate:-8deg; }
  .tag { width:31%; left:36%; top:0; rotate:4deg; }
  .ticket { width:34%; right:0; bottom:5%; rotate:8deg; }
  @media (prefers-reduced-motion:no-preference) {
    img { animation:${hover} 4.8s ease-in-out infinite; }
    .tag img { animation-delay:-1.5s; }
    .ticket img { animation-duration:6s; animation-delay:-3s; }
    @supports (animation-timeline:view()) {
      .cast { view-timeline-name:--cast; }
      .cast span { animation:character-depart linear both; animation-timeline:--cast; animation-range:exit 0% exit 100%; }
      @keyframes character-depart { to { translate:var(--travel,0) -24px; } }
      .breeze { --travel:9%; } .ticket { --travel:5%; }
    }
  }
`;

export default function CharacterHero() {
  return <Hero aria-label="산들 캐릭터">
    <div className="cast" role="img" aria-label="산들바람, 수하물 태그, 탑승권 캐릭터">
      <span className="breeze"><img src={withBasePath('/brand/breeze.webp')} alt="" /></span>
      <span className="tag"><img src={withBasePath('/brand/bag-tag.webp')} alt="" /></span>
      <span className="ticket"><img src={withBasePath('/brand/boarding-pass.webp')} alt="" /></span>
    </div>
  </Hero>;
}
