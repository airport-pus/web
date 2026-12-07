(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72041,e=>{"use strict";var t=e.i(43476),i=e.i(71645),n=e.i(97053);let a=n.U.div.withConfig({displayName:"JourneyFilm__HomeFilm",componentId:"sc-1f0d1ba5-0"})`
  position:absolute; inset:0; overflow:hidden; background:#5386b9;
  .home-poster,.home-world { position:absolute; inset:0; width:100%; height:100%; }
  .home-poster img { display:block; width:100%; height:100%; object-fit:cover; }
  .home-poster { transition:opacity 700ms ease; }
  .home-world { opacity:0; transition:opacity 700ms ease; }
  &[data-ready='true'] .home-poster { opacity:0; }
  &[data-ready='true'] .home-world { opacity:1; }
  canvas { display:block; width:100%; height:100%; }
`;function r(){let n=(0,i.useRef)(null),r=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t,i=!1,a=0,o=-1,s=!1,d=!0,l=0,p=0,c=0,h=new IntersectionObserver(([e])=>{d=e.isIntersecting});n.current&&h.observe(n.current);let u=(e=performance.now())=>{if(i)return;let r=p?Math.max(0,Math.min((e-p)/1e3,.05)):0;p=e;let h=d&&!document.hidden;if(h&&(l+=r),n.current&&t&&h){let i=parseFloat(getComputedStyle(n.current).getPropertyValue("--journey-progress"))||0,a=window.innerWidth<800;(Math.abs(i-o)>1e-4||a!==s||e-c>=1e3/30)&&(t.updateFlight(i,a,l),c=e,o=i,s=a)}a=requestAnimationFrame(u)};return e.A(6413).then(({createExperience:e})=>{!i&&r.current&&(t=e(r.current),u(),n.current?.setAttribute("data-ready","true"))}).catch(()=>{}),()=>{i=!0,cancelAnimationFrame(a),h.disconnect(),t?.dispose()}},[]),(0,t.jsxs)(a,{ref:n,role:"img","aria-label":"공항 터미널의 큰 창 너머 비행기를 따라가는 연속된 3D 장면",children:[(0,t.jsx)("div",{className:"home-poster","aria-hidden":"true"}),(0,t.jsx)("div",{className:"home-world",ref:r,"aria-hidden":"true"})]})}let o=n.q`
  from { background-position:0% 50%; }
  to { background-position:100% 50%; }
`,s=n.q`
  from { opacity:0; transform:translateY(16px); }
  to { opacity:1; transform:translateY(0); }
`,d=n.q`
  from { opacity:0; transform:translateY(44px); }
  to { opacity:1; transform:translateY(0); }
`,l=n.U.section.withConfig({displayName:"journey-hero__JourneyHeroLayout",componentId:"sc-2bd8bc6f-0"})`
  height:360svh; position:relative; background:#fff;
  &::after {
    content: '';
    position: absolute;
    inset: auto 0 0;
    z-index: 1;
    height: clamp(64px, 12svh, 144px);
    pointer-events: none;
    background: linear-gradient(to bottom, transparent, rgb(255 255 255 / 18%) 32%, rgb(255 255 255 / 76%) 76%, #fff);
  }
  .journey-stage { position:sticky; top:0; height:100svh; overflow:hidden; isolation:isolate; --expand:0; --aperture:0; --product:0; --screen:0; --title-opacity:1; }
  .journey-stage::before {
    content:''; position:absolute; inset:0; z-index:-1; pointer-events:none;
    background-image:linear-gradient(rgba(83,134,185,.075) 1px,transparent 1px),linear-gradient(90deg,rgba(83,134,185,.075) 1px,transparent 1px);
    background-size:128px 128px;
    mask-image:linear-gradient(transparent,#000 20%,#000 80%,transparent);
  }
  .journey-title { position:absolute; top:calc(51svh - 60px); width:100%; padding:0 30px; text-align:center; opacity:var(--title-opacity); transform:translateY(calc(-50% - var(--expand) * 100px)); }
  h1 { font-family:Outfit,sans-serif; font-size:clamp(40px,5.625vw,108px); font-weight:500; letter-spacing:-.025em; line-height:1; color:#171c23; word-break:normal; }
  .title-break { display:none; }
  .journey-brand {
    display:inline-block; white-space:nowrap;
    color:transparent; -webkit-text-fill-color:transparent;
    background:linear-gradient(110deg,#2563b9 0%,#3182f6 25%,#8bd2f5 50%,#3182f6 75%,#2563b9 100%);
    background-size:250% 100%; background-position:0% 50%;
    background-clip:text; -webkit-background-clip:text;
    animation:${o} 3.5s ease-in-out infinite alternate;
  }
  .journey-scene { position:absolute; top:calc((73.3svh - 60px) * (1 - var(--expand))); left:calc(11.85% * (1 - var(--expand))); width:calc(76.3% + 23.7% * var(--expand)); height:100svh; border-radius:calc(170px * (1 - var(--expand))) calc(170px * (1 - var(--expand))) 0 0; background:#5386b9; overflow:hidden; isolation:isolate; }
  h1 { animation:${s} 1200ms cubic-bezier(.22,.7,.3,1) both paused; }
  .journey-scene { animation:${d} 2700ms cubic-bezier(.22,.7,.3,1) 550ms both paused; }
  &[data-intro='playing'] {
    h1,.journey-scene { animation-play-state:running; }
  }
  @media(max-width:800px) {
    height:330svh;
    .journey-title { top:calc(38svh - 60px); padding:0 20px; }
    h1 { font-size:8vw; }
    .brand-phrase, .title-break { display:block; }
    .journey-scene { top:calc((55svh - 60px) * (1 - var(--expand))); left:calc(5% * (1 - var(--expand))); width:calc(90% + 10% * var(--expand)); border-radius:calc(80px * (1 - var(--expand))) calc(80px * (1 - var(--expand))) 0 0; }
  }
`;e.s(["default",0,function(){let e=(0,i.useRef)(null),n=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let t=!1,i=0,n=0;return Promise.race([document.fonts.load("500 81px Outfit").catch(()=>{}),new Promise(e=>{n=window.setTimeout(e,300)})]).then(()=>{clearTimeout(n),t||(i=requestAnimationFrame(()=>{i=requestAnimationFrame(()=>{t||e.current?.setAttribute("data-intro","playing")})}))}),()=>{t=!0,clearTimeout(n),cancelAnimationFrame(i)}},[]),(0,i.useEffect)(()=>{let t=0,i=0,a=matchMedia("(prefers-reduced-motion: reduce)");function r(){if(t=0,!e.current||!n.current)return;let a=Math.max(1,e.current.offsetHeight-n.current.offsetHeight),o=Math.max(0,Math.min(1,-e.current.getBoundingClientRect().top/a));i+=(o-i)*.075,5e-4>Math.abs(o-i)&&(i=o),n.current.style.setProperty("--journey-progress",String(i)),n.current.style.setProperty("--expand",String(Math.min(1,i/.392))),n.current.style.setProperty("--title-opacity",String(Math.max(0,1-4*i))),i!==o&&(t=requestAnimationFrame(r))}let o=()=>{t||(t=requestAnimationFrame(r))};return window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),a.addEventListener("change",o),r(),()=>{cancelAnimationFrame(t),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),a.removeEventListener("change",o)}},[]),(0,t.jsx)(l,{ref:e,"aria-labelledby":"journey-title",children:(0,t.jsxs)("div",{className:"journey-stage",ref:n,children:[(0,t.jsx)("div",{className:"journey-title",children:(0,t.jsxs)("h1",{id:"journey-title","aria-label":"Fly light, Sandeul.",children:[(0,t.jsx)("span",{"aria-hidden":"true",children:"Fly light, "}),(0,t.jsx)("span",{className:"journey-brand","aria-hidden":"true",children:"Sandeul."})]})}),(0,t.jsx)("div",{className:"journey-scene",children:(0,t.jsx)(r,{})})]})})}],72041)},22229,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),i=()=>{let i=Math.max(0,window.scrollY);e.dataset.scrolled=String(i>60);let n=i-t;if(i<=60)e.dataset.hidden="false";else{if(!(Math.abs(n)>=8))return;e.dataset.hidden=String(n>0)}t=i};return i(),window.addEventListener("scroll",i,{passive:!0}),()=>{window.removeEventListener("scroll",i),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(()=>{let t,i=!1;return e.A(23050).then(({mountLanding:e})=>{i||(t=e())}).catch(console.error),()=>{i=!0,t?.()}},[]),null}])},8223,e=>{"use strict";var t=e.i(43476),i=e.i(71645),n=e.i(97053);let a=n.U.div.withConfig({displayName:"PhoneMockup__Frame",componentId:"sc-5ea90d80-0"})`
  position: relative;
  box-sizing: border-box;
  width: min(78vw, 320px);
  aspect-ratio: 600 / 1230;
  margin: 0 auto clamp(56px, 8vw, 112px);
  padding: 3px;
  border-radius: 18% / 8.8%;
  background: linear-gradient(105deg, #aaaeb2, #e8e9ea 18%, #a4a6a8 48%, #d9dbde 82%, #909397);
  box-shadow: 0 4px 32px rgb(44 57 82 / 12%);

  &::before, &::after {
    content: '';
    position: absolute;
    width: 3px;
    border-radius: 2px;
    background: linear-gradient(to right, #93969a, #d9dbde);
  }

  &::before {
    left: -2px;
    top: 24%;
    height: 7%;
    box-shadow: 0 3.5em #b0b3b6;
    font-size: clamp(12px, 3.9vw, 16px);
  }

  &::after {
    right: -2px;
    top: 29%;
    height: 11%;
  }
`,r=n.U.div.withConfig({displayName:"PhoneMockup__Screen",componentId:"sc-5ea90d80-1"})`
  box-sizing: border-box;
  height: 100%;
  overflow: hidden;
  border: 8px solid #151516;
  border-radius: inherit;
  background: white;

  img {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: contain;
  }
`;function o({screenSrc:e,alt:i="",children:n}){return(0,t.jsx)(a,{"aria-hidden":!e&&!n||void 0,children:(0,t.jsxs)(r,{children:[e&&(0,t.jsx)("img",{src:e,alt:i,loading:"lazy"}),n]})})}let s=[{label:"운항정보",description:"내 항공편을 찾아 출발 시각과 탑승구를 확인하세요. 일정이 바뀌면 변경된 시각도 함께 볼 수 있어요."},{label:"공항 혼잡도",description:"어느 구간이 붐비는지 미리 살펴보고, 공항으로 출발할 시간을 정하세요."},{label:"주차 현황",description:"주차장마다 남은 자리를 비교하고 어디에 차를 세울지 골라보세요."},{label:"주차 요금",description:"차를 세워 둘 시간과 할인 조건을 선택해 예상 주차 요금을 확인하세요."},{label:"내 항공권",description:"여행 당일 다시 찾게 되는 내 항공편 정보를 한곳에서 살펴보세요."}],d=n.U.section.withConfig({displayName:"PhoneStory__Story",componentId:"sc-af551e33-0"})`
  --side-inset: max(5%, calc((100% - 1280px) / 2));
  min-height: 300svh;
  scroll-margin-top: 60px;
  .stage {
  box-sizing: border-box;
  padding-inline: var(--side-inset);
  background: radial-gradient(
    ellipse closest-side at calc(86% - var(--side-inset) / 2) 76%,
    rgb(140 200 248 / 38%), rgb(192 222 248 / 22%) 49%, transparent 100%
  );
  position: sticky;
  top: 60px;
  height: calc(100svh - 60px);
  display: grid;
  grid-template-columns: minmax(0, 1.4fr) minmax(0, 1fr);
  align-items: center;
  column-gap: clamp(32px, 7vw, 110px);
  }

  .row + .row { border-top: 1px solid #e1e3e8; }
  h3 { margin: 0; }
  button {
    display: flex;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: clamp(17px, 2vw, 30px) 0;
    border: 0;
    background: transparent;
    color: #91959e;
    transition: color 280ms ease;
    cursor: pointer;
    font: inherit;
    font-weight: 700;
    font-size: clamp(32px, 4.1vw, 66px);
    line-height: 1.25;
    letter-spacing: -.04em;
    text-align: left;
  }
  button:hover, button:focus-visible, button[aria-expanded='true'] { color: #252b33; }
  .sign { font-size: .78em; font-weight: 300; line-height: 1; }
  .panel { display: grid; grid-template-rows: 0fr; opacity: 0; transition: grid-template-rows .32s ease, opacity .28s ease; }
  .panel[aria-hidden="false"] { grid-template-rows: 1fr; opacity: 1; }
  .clip { overflow: hidden; }
  .detail { margin: 0; max-width: 38em; padding-bottom: 22px; font-size: clamp(14px, 1.3vw, 18px); line-height: 1.65; color: #505965; word-break: keep-all; }
  .device { width: min(83%, 370px, 41svh); justify-self: center; }
  .device > div { width: 100%; margin: 0; }
  @media (max-width: 650px) {
    .stage { grid-template-columns: 1.3fr 1fr; column-gap: 5vw; }
    button { font-size: clamp(22px, 5.8vw, 34px); padding: 15px 0; }
  }
  @media (prefers-reduced-motion: reduce), (max-height: 640px) {
    min-height: auto;
    .stage { position: static; height: auto; padding-block: 60px; }
    .panel, button { transition: none; }
  }
`;e.s(["default",0,function(){let[e,n]=(0,i.useState)(null),a=(0,i.useRef)(null),r=(0,i.useRef)(null),l=(0,i.useRef)(null);return(0,i.useEffect)(()=>{let e=0,t=()=>{if(e=0,!a.current||!r.current)return;let t=getComputedStyle(r.current);if("sticky"!==t.position){l.current=null;return}let i=a.current.offsetHeight-r.current.offsetHeight,o=(parseFloat(t.top)-a.current.getBoundingClientRect().top)/i,d=o<0?null:Math.min(s.length-1,Math.floor(o*s.length));d!==l.current&&(l.current=d,n(d))},i=()=>{e||(e=requestAnimationFrame(t))},o=matchMedia("(prefers-reduced-motion: reduce)");return t(),window.addEventListener("scroll",i,{passive:!0}),window.addEventListener("resize",i),o.addEventListener("change",i),()=>{cancelAnimationFrame(e),window.removeEventListener("scroll",i),window.removeEventListener("resize",i),o.removeEventListener("change",i)}},[]),(0,t.jsx)(d,{ref:a,id:"phone-story","aria-label":"산들 앱 기능",children:(0,t.jsxs)("div",{className:"stage",ref:r,children:[(0,t.jsx)("div",{className:"features",children:s.map(({label:i,description:o},d)=>(0,t.jsxs)("div",{className:"row",children:[(0,t.jsx)("h3",{children:(0,t.jsxs)("button",{type:"button","aria-expanded":e===d,"aria-controls":`phone-detail-${d}`,onClick:()=>(function(t){if(t===e||!a.current||!r.current)return void n(null);n(t);let i=getComputedStyle(r.current);if("sticky"===i.position){let e=window.scrollY+a.current.getBoundingClientRect().top-parseFloat(i.top),n=a.current.offsetHeight-r.current.offsetHeight;window.scrollTo({top:e+n*(t+.5)/s.length,behavior:"instant"})}})(d),children:[i,(0,t.jsx)("span",{className:"sign","aria-hidden":"true",children:e===d?"−":"+"})]})}),(0,t.jsx)("div",{className:"panel",id:`phone-detail-${d}`,"aria-hidden":e!==d,children:(0,t.jsx)("div",{className:"clip",children:(0,t.jsx)("p",{className:"detail",children:o})})})]},i))}),(0,t.jsx)("div",{className:"device",children:(0,t.jsx)(o,{})})]})})}],8223)},23050,e=>{e.v(t=>Promise.all(["static/chunks/2wy1gxw4kzlqj.js","static/chunks/060gu8xigz0q0.js"].map(t=>e.l(t))).then(()=>t(99200)))},6413,e=>{e.v(t=>Promise.all(["static/chunks/060gu8xigz0q0.js"].map(t=>e.l(t))).then(()=>t(15288)))},28755,e=>{"use strict";var t=e.i(97053);let i=t.U.footer.withConfig({displayName:"footer__SiteFooter",componentId:"sc-6b749aec-0"})`
  position: relative;
  z-index: 1;
  background: #f9fafb;
  padding: 44px 0 56px;
  color: #63717e;
  font-size: 12px;
  line-height: 1.8;
  .section-shell { display:grid; grid-template-columns:auto 1fr auto; gap:12px 24px; align-items:center; }
  img { display:block; filter:grayscale(1); opacity:.55; }
  .footer-info { display:grid; gap:2px; }
  .contact, nav { display:flex; align-items:center; flex-wrap:wrap; column-gap:8px; }
  nav { column-gap:20px; }
  nav a { display:inline-flex; align-items:center; min-height:36px; }
  a { text-decoration:none; }
  a:hover { text-decoration:underline; text-underline-offset:4px; }
  @media (max-width:760px) {
    padding:24px 0 32px;
    .section-shell { grid-template-columns:auto 1fr; gap:6px 12px; }
    .footer-info { grid-row:2; grid-column:1 / -1; }
    nav { grid-column:2; grid-row:1; justify-self:end; column-gap:12px; }
  }
`;e.s(["SiteFooter",0,i])},52399,e=>{"use strict";var t=e.i(97053);let i=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
  :where(&).top {
    position: sticky;
    top: 0;
    z-index: 10;
    background: transparent;
    transition: transform 280ms cubic-bezier(.22,.7,.3,1);
  }
  :where(&).top[data-scrolled='true'] {
    background: rgba(255,255,255,.68);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
  }
  :where(&).top[data-hidden='true'] {
    transform: translateY(-100%);
    pointer-events: none;
  }
  :where(&).top:focus-within {
    transform: translateY(0);
    pointer-events: auto;
  }
  :where(&).top .wrap {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: 60px;
  }
  :where(&) .brand {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
    white-space: nowrap;
    text-decoration: none;
    color: var(--ink);
    font-weight: 700;
    font-size: 18px;
    line-height: 1;
  }
  :where(&) .brand img {
    display: block;
    width: auto;
    height: 30px;
    object-fit: contain;
    border-radius: 0;
  }
  :where(&).top nav {
    display: flex;
    align-items: center;
    gap: 20px;
    font-size: 15px;
    white-space: nowrap;
    min-width: 0;
  }
  :where(&).top nav a,
  :where(&).top nav button {
    text-decoration: none;
    font: inherit;
    color: var(--ink2);
    border: 0;
    background: none;
    padding: 0;
    cursor: pointer;
  }
  :where(&).top nav a:hover,
  :where(&).top nav button:hover {
    color: var(--ink);
  }
  :where(&).top nav .app-download {
    padding: 8px 13px;
    border-radius: 12px;
    background: #202124;
    color: #fff;
    font-weight: 500;
    line-height: 20px;
  }
  :where(&).top nav .app-download:hover { background: #35363a; color: #fff; }
  @media (max-width:400px) {
    :where(&).top .wrap, :where(&).top nav { gap: 8px; }
    :where(&) .brand img { height: 24px; }
    :where(&).top nav .app-download { padding-inline: 10px; }
  }
  @media (max-width:800px) {
    :where(&).top nav {
      font-size: 14px;
    }
  }
  :where(&).top .wrap {
    max-width: 1320px;
    width: calc(100% - 80px);
    padding: 0;
  }
  @media (max-width:800px) {
    :where(&).top .wrap {
      width: calc(100% - 48px);
    }
  }
`;e.s(["SiteHeader",0,i])},3108,e=>{"use strict";var t=e.i(97053);let i=t.U.div.withConfig({displayName:"landing-ending__LandingEnding",componentId:"sc-ed3474a1-0"})`
  display: grid;
  grid-template-rows: 1fr auto;

  background: #fff;

  .closing-panel {
    display: grid;
    place-items: center;
    padding:150px 20px;
  }
  @media(max-width:760px){.closing-panel{padding:110px 16px}}
  .closing-content p {margin:18px 0 32px;color:#4e5968;font-size:19px}
  .closing-content { text-align: center; }
  .closing-content h2 {
    font-weight: 700;
    letter-spacing: -.02em;
    margin: 0;
    font-size: clamp(32px, 4.6vw, 54px);
    line-height: 1.3;
    color: var(--ink);
  }
  .store-picker { width: fit-content; margin: 0 auto; }
  summary {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    width: fit-content;
    margin: 0 auto;
    min-height: 56px;
    padding: 0 28px;
    border-radius: 16px;
    background: #3182f6;
    color: white;
    font-size: 17px;
    font-weight: 700;
    cursor: pointer;
    list-style: none;
  }
  summary::-webkit-details-marker { display: none; }
  summary span { font-size: 22px; line-height: 1; }
  details[open] summary span { transform: rotate(90deg); }
  .store-options { display: flex; gap: 8px; justify-content: center; margin-top: 12px; }
  .store-options > * {
    background: #fff; color: #343b45; font: inherit; font-size: 14px;
    border: 1px solid #e3e6e9; border-radius: 12px; padding: 10px 16px;
    text-decoration: none; cursor: pointer;
  }
`;e.s(["LandingEnding",0,i])},95036,e=>{"use strict";var t=e.i(97053);let i=t.U.div.withConfig({displayName:"toast__Toast",componentId:"sc-7c10f9a7-0"})`
  :where(&)#ai-toast {
    position: fixed;
    bottom: 32px;
    left: 50%;
    transform: translateX(-50%);
    z-index: 100;
    background: #191f28;
    color: #fff;
    padding: 14px 22px;
    border-radius: 12px;
    font-size: 14px;
    box-shadow: 0 8px 24px #191f2826;
    max-width: calc(100% - 40px);
    width: max-content;
    opacity: 0;
    visibility: hidden;
    transition: opacity .2s;
  }
  :where(&)#ai-toast.show {
    opacity: 1;
    visibility: visible;
  }
`;e.s(["Toast",0,i])}]);