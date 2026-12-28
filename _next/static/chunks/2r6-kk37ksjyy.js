(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32613,e=>{"use strict";var t=e.i(71645),a=e.i(88058);function r(){let e=document.querySelector(".introPage");if("en"===new URLSearchParams(location.search).get("logo")){let t=e.querySelector(".signature"),r=t.querySelector("img");t.classList.add("english"),r.src=(0,a.f)("/brand/sandeul.svg"),r.width=250,r.height=64,r.alt="Sandeul"}let t=e.querySelector(".scene"),r=e.querySelector(".rail"),[i,n]=Array.from(e.querySelectorAll(".tips .controls button")),o=matchMedia("(prefers-reduced-motion:reduce)"),l=new AbortController;!function(e,t,a){let r=e.querySelector(".greeting"),i=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,traveller:e.closest("[data-mood]"),ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14,confirmedAt:null})),{sin:n,cos:o,exp:l,PI:s}=Math,d=document.createElement("canvas");d.width=d.height=480;let c=d.getContext("2d");if(!c)return;function p(e,t,a,r){let i=c.createRadialGradient(e,t,0,e,t,a);i.addColorStop(0,r),i.addColorStop(.43,r+"b0"),i.addColorStop(1,r+"00"),c.fillStyle=i,c.fillRect(-80,-80,160,160)}c.scale(3,3),c.translate(80,80),c.beginPath(),c.arc(0,0,78,0,2*s),c.clip(),c.fillStyle="#edefff",c.fillRect(-80,-80,160,160),p(-66,35,99,"#96baff"),p(52,56,85,"#9db9ff"),p(-15,84,88,"#b6a0f6"),p(71,-38,79,"#c9f2e7"),p(2,-30,52,"#f9f8ff");let h=c.createRadialGradient(0,0,0,0,0,78);h.addColorStop(0,"#fff0"),h.addColorStop(.78,"#fff0"),h.addColorStop(.91,"#94a0eb18"),h.addColorStop(.985,"#ffffff60"),h.addColorStop(1,"#ffffffdd"),c.fillStyle=h,c.fillRect(-80,-80,160,160);let f=0,m=0;function u(e,t,a){let r=Math.max(0,Math.min(1,(e-t)/(a-t)));return r*r*(3-2*r)}let x=new IntersectionObserver(e=>{for(let t of e){let e=i.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}g()});function g(){f||a.aborted||(f=requestAnimationFrame(w))}function w(e){f=0;let a=m?Math.min(.05,(e-m)/1e3):0;m=e;let c=t.matches,p=!1;for(let t of i){let{ctx:i,canvas:h,index:f}=t;if(!i||!t.visible)continue;let m=0===f,{resting:x,traveller:g}=t;if(g?.style.opacity==="0")continue;let w=g?.dataset.expression??g?.dataset.mood;if(c&&x){delete h.parentElement.dataset.live,m&&r.style.removeProperty("translate");continue}p=!0,c||(t.time+=a);let b=c?0:x?t.time:e/1e3+1.7*f,v=b%7.2,y=(e,t,a,r)=>u(v,e,t)-u(v,a,r),S=x?y(.24,1.28,1.45,2.05):0,k=x?y(2.12,2.5,5.33,6.14):1,z=x?y(2.75,3.12,3.5,3.95):0,C=x?y(3.95,4.18,4.24,4.59):0,E=w?function(e,t){switch(e){case"scan":return{yaw:-.46+.25*t,pitch:-.03-.1*t,roll:-.13+.22*t};case"question":return{yaw:.28,pitch:-.1,roll:.18};case"lead":case"check-line":return{yaw:-.39,pitch:-.05,roll:-.2};case"waiting":return{yaw:.22,pitch:-.04,roll:.05};case"tired":return{yaw:.1,pitch:.13,roll:.07};case"curious":return{yaw:.34,pitch:-.12,roll:-.16};case"read":return{yaw:-.49+.64*t,pitch:.27,roll:.07};case"reply":case"confirm":return{yaw:.3,pitch:.02,roll:-.11};case"notice":return{yaw:-.24,pitch:.26,roll:.1};default:return{yaw:-.04,pitch:-.06,roll:.03}}}(w,Number(g?.dataset.focus??0)):null;"confirm"!==w||c?t.confirmedAt=null:t.confirmedAt??=e;let M=null===t.confirmedAt?0:(e-t.confirmedAt)/1e3,P=u(M,.14,.36)-u(M,.45,.74)-.25*(u(M,0,.12)-u(M,.12,.28)+.55*(u(M,.6,.75)-u(M,.75,.88))),q="smile"===w,j="tired"===w,A=!g&&(c||(x?v>4.1&&v<4.97:b%6.8>6.1)),I=E?E.yaw+.035*n(1.4*b):x?.06-.41*z:.24*n(1.1*b),L=E?E.pitch+.025*n(1.6*b):x?-.13+.22*S+.07*k:.08*n(1.6*b)-.08,N=c?1:1-l(-12*a),_=E?E.roll+.03*n(2*b):A?-.26:x?-.18-.14*S+.21*k-.23*z:-.07+.32*I+.045*n(2*b);t.yaw+=((A?.12:I)-t.yaw)*N,t.pitch+=((A?-.1:L)-t.pitch)*N,t.roll+=(_-t.roll)*N;let R=c?0:x?2*n(4*s*v/7.2)+4*S-8*k-7*C:5*n(2.6*b)-9,T=t.pitch+.56*P;for(let e of(m&&(r.style.translate=(-4*z+3*C).toFixed(2)+"% 0",r.style.setProperty("--shade",String(.94+.009*R))),i.setTransform(2,0,0,2,0,0),i.clearRect(0,0,240,240),i.translate(120-4*z,128+R+15*P),i.save(),i.rotate(t.roll+.2+.18*P),[0,1])){i.save(),i.translate(-38-17*e-14*t.yaw,-54+18*e-12*T),i.rotate(-.75+.1*n(3*b-e)+(x?.13*C-.09*S:0));let a=i.createLinearGradient(-8,-40,7,0);a.addColorStop(0,"#ddfaf0"),a.addColorStop(.36,"#bce4e7"),a.addColorStop(1,"#809ee6"),i.fillStyle=a,i.beginPath(),i.moveTo(-13,9),i.lineTo(-9,-29),i.bezierCurveTo(-8,-42,9,-42,10,-29),i.lineTo(15,9),i.fill(),i.restore()}i.restore(),i.drawImage(d,-80,-80,160,160),i.rotate(t.roll);let U=c||A?0:M>0&&M<.88?u(M,.235,.33)-u(M,.455,.56):x?Math.max(1-k,y(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,o(2*s*(b+.45)/3.65)),170);for(let e of[-1,1]){let a=t.yaw+.247*e,r=o(a)*o(T);if(i.save(),i.translate(79*n(a)*o(T),78*n(T)),i.scale(.5+.5*r,1),x){i.save(),i.translate(13*e,15),i.scale(1,.58);let t=i.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,A?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),i.fillStyle=t,i.fillRect(-16,-16,32,32),i.restore()}if(i.shadowBlur=10,i.shadowOffsetY=3,i.shadowColor="#11143848",j||q||A&&-1===e||U>.75)i.lineWidth=4.5,i.lineCap="round",i.strokeStyle="#20212c",i.beginPath(),i.moveTo(-9,3),i.quadraticCurveTo(0,q||A?-10:3,9,3),i.stroke();else{"waiting"===w&&i.scale(1,.72),i.scale(1,(1-.95*U)*(.85+.15*r));let e=i.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),i.fillStyle=e,i.beginPath(),i.ellipse(0,0,9.5,15.8,0,0,2*s),i.fill(),i.shadowColor="transparent",i.fillStyle="#fff",i.beginPath(),i.arc(-2.7-2*t.yaw,-8-2*T,3,0,2*s),i.fill()}i.restore()}h.parentElement.hasAttribute("data-live")||(h.parentElement.dataset.live="")}p&&!c&&g()}i.forEach(e=>x.observe(e.canvas)),t.addEventListener("change",g,{signal:a}),window.addEventListener("scroll",g,{passive:!0,signal:a}),a.addEventListener("abort",()=>{cancelAnimationFrame(f),x.disconnect(),i.forEach(e=>delete e.canvas.parentElement.dataset.live),r.style.removeProperty("translate"),r.style.removeProperty("--shade")},{once:!0})}(e,o,l.signal);let s={signal:l.signal,passive:!0};function d(){i.disabled=r.scrollLeft<2,n.disabled=r.scrollLeft+r.clientWidth>=r.scrollWidth-2}!function(e,t,a){let r=e.querySelector(".scene-stage"),i=e.querySelector(".scan"),n=e.querySelector(".scroll-cue"),[o,l]=e.querySelectorAll(".queue-words span"),s=Array.from(e.querySelectorAll(".traveller")),d=s[0],c=e.querySelector(".dialogue"),p=c.querySelector(".listen"),h=c.querySelector(".composer"),f=h.querySelector(".typed"),m=h.querySelector(".full-message").textContent,u=h.querySelector(".send"),x=c.querySelector(".chat-reply"),g=e.querySelector(".push-light"),w=c.querySelector(".reminder"),b=e=>Math.max(0,Math.min(1,e));function v(e,t,a,r,i=1,n=0){e.style.opacity=String(r),e.style.transform=`translate(${t}cqw,${a}cqw) rotate(${n}deg) scale(${i})`}let y=[i,n,o,l,...s,p,h,u,x,g,w];function S(){e.removeAttribute("data-motion"),delete d.dataset.expression,delete d.dataset.focus,y.forEach(e=>e.removeAttribute("style"))}let k=0,z=0,C=-1;function E(){if(!z)return;let e=b((window.scrollY-k)/z);e!==C&&(C=e,function(e){function t(t,a){let r=b((e-t)/(a-t));return r*r*(3-2*r)}let a=(e,a)=>t(.7*e,.7*a),r=a(.105,.22),c=a(.18,.229),y=t(.466,.512),S=Math.sin(Math.PI*r),k=a(0,.128);i.style.setProperty("--sweep",100*k+"%"),i.style.setProperty("--beam",String(1-a(.12,.15))),v(i,-10*(1-r),-16*r,1-a(.125,.19),1-.43*r),v(n,0,0,1-a(0,.06));let z=[1,a(.248,.323),a(.359,.434),a(.47,.545)],C=z[1]+z[2]+z[3],E=7.6+5.85*C,M=6*(1-c)-11*y;v(o,-7.6-E-9*(1-c),M,c*(1-y)),v(l,-7.6+E+9*(1-c)+4*y,M-9*y,c*(1-y));let P=e=>{let t=.55+(3-e)*.022;return Math.sin(Math.PI*a(t,t+.048))};for(let e=1;e<s.length;e++){let a=z[e],r=Math.sin(Math.PI*a),i=t(.467-.005*e,.52-.005*e),n=-7.6+5.85*C-11.7*e+5.85*(1-a);v(s[e],n,-6*r-13*i-3.2*P(e),a*(1-i),.08+.92*a+.19*r,-16*r+10*i+9*P(e))}let q=z.slice(1).reduce((e,t)=>e+Math.sin(Math.PI*t),0),j=27-34.6*a(.139,.203)+5.85*C,A=8*S-1.6*q-3.2*P(0),I=t(.5,.55),L=Math.round(m.length*b((e-.55)/.139));f.textContent?.length!==L&&(f.textContent=m.slice(0,L));let N=Math.sin(Math.PI*t(.704,.731)),_=t(.718,.772),R=t(.765,.797),T=t(.86,.915),U=t(.542,.568)*(1-t(.702,.721));v(p,1,-17,U,.6+.4*U),h.style.setProperty("--draft",String(1-_)),h.style.setProperty("--controls",String(1-t(.718,.743))),u.style.transform=`scale(${1-.26*N})`,v(h,10*_,21-14*I-16*_-11*T,I*(1-T),.88+.12*I),v(x,3-8*(1-R),8+3*(1-R)-12*T,R*(1-T),.82+.18*R);let F=t(.707,.738),H=t(.723,.766),Y=t(.74,.779),O=t(.883,.944),$=Math.sin(Math.PI*t(.9,.969)),B=t(.477,.55),G=A-8*B-2*Math.sin(Math.PI*B)+15*F+Y-16*O-3*Math.sin(Math.PI*Y)-5*$,W=1.66-.66*r+1.02*B-1.22*F+.54*Y+1.12*O;v(d,j+(14-j)*B-52*H+63*O,G,1,W,-13*S-9*P(0)-11*B+20*H-20*O+13*$);let X=t(.923,.963),K=t(.963,.985),D=r<.5?"scan":z[1]<.25?"question":B<.45?"check-line":H<.5?"read":R<1?"reply":O<.1?"confirm":X<.9?"notice":"smile";d.dataset.expression!==D&&(d.dataset.expression=D),"scan"===D?d.dataset.focus=String(k):"read"===D?d.dataset.focus=String(L/m.length):d.hasAttribute("data-focus")&&delete d.dataset.focus,v(g,0,4,t(.9,.965),.68+.32*X),v(w,0,9*X-1.5*K,t(.923,.95),.84+.17*X-.01*K)}(e))}function M(){if(t.matches){S(),z=0,C=-1;return}e.setAttribute("data-motion",""),z=e.offsetHeight-r.offsetHeight,k=e.getBoundingClientRect().top+window.scrollY-parseFloat(getComputedStyle(r).top),E()}let P=new ResizeObserver(M);P.observe(e),P.observe(r),P.observe(e.closest(".opening")),window.addEventListener("scroll",E,{passive:!0,signal:a}),window.addEventListener("resize",M,{signal:a}),t.addEventListener("change",M,{signal:a}),a.addEventListener("abort",()=>{P.disconnect(),S()},{once:!0}),M()}(t,o,l.signal),[i,n].forEach((e,t)=>e.addEventListener("click",()=>{r.scrollTo({left:t?r.scrollWidth:0,behavior:o.matches?"instant":"smooth"})},s)),r.addEventListener("scroll",d,s),window.addEventListener("resize",d,s),d();let c=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add("arrived"),c.unobserve(t.target))},{threshold:.12});return e.querySelectorAll("article").forEach(e=>c.observe(e)),()=>{l.abort(),c.disconnect()}}e.s(["default",0,function(){return(0,t.useEffect)(r,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),a=()=>{let a=Math.max(0,window.scrollY);e.dataset.scrolled=String(a>60);let r=a-t;if(a<=60)e.dataset.hidden="false";else{if(!(Math.abs(r)>=8))return;e.dataset.hidden=String(r>0)}t=a};return a(),window.addEventListener("scroll",a,{passive:!0}),()=>{window.removeEventListener("scroll",a),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(()=>{let t,a=!1;return e.A(23050).then(({mountLanding:e})=>{a||(t=e())}).catch(console.error),()=>{a=!0,t?.()}},[]),null}])},8223,e=>{"use strict";var t=e.i(43476),a=e.i(71645),r=e.i(97053);let i=r.U.div.withConfig({displayName:"PhoneMockup__Frame",componentId:"sc-5ea90d80-0"})`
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
`,n=r.U.div.withConfig({displayName:"PhoneMockup__Screen",componentId:"sc-5ea90d80-1"})`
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
`;function o({screenSrc:e,alt:a="",children:r}){return(0,t.jsx)(i,{"aria-hidden":!e&&!r||void 0,children:(0,t.jsxs)(n,{children:[e&&(0,t.jsx)("img",{src:e,alt:a,loading:"lazy"}),r]})})}let l=r.m`
  font-family: Pretendard,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  font-size: 48px;
  font-weight: 600;
  line-height: 70px;
  letter-spacing: -.02em;
  color: #08090b;

  @media (min-width:801px) and (max-width:1400px) { font-size: 44px; }
  @media (min-width:801px) and (max-width:1150px) { font-size: 36px; line-height: 1.55; }
  @media (max-width:800px) { font-size: 32px; line-height: 1.5; }
`;r.U.section.withConfig({displayName:"hero__HeroIntro",componentId:"sc-18f79302-0"})`
  :where(&).hero-intro {
    text-align: center;
    padding: 70px 24px 48px;
  }
  :where(&) .kicker {
    font-size: 15px;
    color: #3182f6;
    font-weight: 600;
    margin: 0 0 18px;
  }
  :where(&).hero-intro h1 {
    font-size: clamp(44px,4.5vw,68px);
    line-height: 1.22;
    letter-spacing: -.025em;
  }
  :where(&) .hero-desc {
    font-size: 19px;
    line-height: 1.7;
    margin: 23px 0 26px;
    color: #687382;
  }
  :where(&) .download {
    display: inline-flex;
    gap: 24px;
    align-items: center;
    border: 0;
    border-radius: 13px;
    background: #3182f6;
    color: #fff;
    padding: 16px 25px;
    font: 600 16px Pretendard,sans-serif;
    cursor: pointer;
  }
  :where(&) .download:hover {
    background: #206fe0;
  }
  :where(&).hero-intro>small {
    display: block;
    font-size: 12px;
    color: #9098a5;
    margin-top: 12px;
  }
  @media (max-width:800px) {
    :where(&).hero-intro {
      padding: 48px 20px 36px;
    }
    :where(&).hero-intro h1 {
      font-size: 43px;
    }
    :where(&) .hero-desc {
      font-size: 15px;
    }
  }
  :where(&).hero-intro {
    max-width: 1320px;
    margin: 0 auto;
    padding: 80px 0 60px;
    display: grid;
    grid-template-columns: 1.55fr 1fr;
    gap: 48px;
    align-items: start;
    text-align: left;
  }
  :where(&).hero-intro h1 {
    font-size: 52px;
    line-height: 1.35;
    letter-spacing: -.035em;
    color: #08090b;
  }
  :where(&) .hero-desc {
    font-size: 17px;
    line-height: 1.7;
    color: #191f28;
    margin: 0 0 26px;
  }
  :where(&) .hero-action .download {
    background: #242427;
    border-radius: 999px;
    font-size: 16px;
    padding: 13px 23px;
    line-height: 1.5;
  }
  :where(&) .hero-action .download:hover {
    background: #414147;
  }
  @media (max-width:1400px) {
    :where(&).hero-intro {
      margin: 0 40px;
      padding-top: 65px;
      padding-bottom: 48px;
      gap: 35px;
    }
    :where(&).hero-intro h1 {
      font-size: 48px;
    }
    :where(&) .hero-desc {
      font-size: 15px;
    }
  }
  @media (max-width:1000px) and (min-width:801px) {
    :where(&).hero-intro {
      grid-template-columns: 1.2fr 1fr;
      gap: 30px;
    }
    :where(&).hero-intro h1 {
      font-size: 39px;
    }
  }
  @media (max-width:800px) {
    :where(&).hero-intro {
      display: block;
      margin: 0;
      padding: 45px 24px 34px;
    }
    :where(&).hero-intro h1 {
      font-size: 38px;
      line-height: 1.35;
    }
    :where(&) .hero-action {
      margin-top: 24px;
    }
    :where(&) .hero-desc {
      font-size: 14px;
      margin-bottom: 20px;
    }
    :where(&) .hero-action .download {
      font-size: 14px;
      padding: 12px 21px;
    }
  }
  :where(&).hero-intro {
    grid-template-columns: minmax(0,1.55fr) minmax(0,1fr);
    gap: 48px;
  }
  :where(&).hero-intro h1 {
    ${l}
  }
  @media (min-width:801px) and (max-width:1400px) {
    :where(&).hero-intro {
      grid-template-columns: minmax(0,1.7fr) minmax(0,1fr);
      gap: 32px;
    }
  }
  @media (max-width:800px) {
    :where(&).hero-intro h1 { max-width: 570px; }
  }
`,r.U.div.withConfig({displayName:"hero__HeroFrame",componentId:"sc-18f79302-1"})`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr);
  grid-template-columns: minmax(0, 1fr);
  > .hero-intro { justify-self: stretch; }
  @media (min-width: 1401px) { > .hero-intro { width: 100%; } }
  height: calc(100svh - 60px);
  padding-bottom: clamp(16px, 3svh, 32px);
`,r.U.div.withConfig({displayName:"hero__HeroPlaceholder",componentId:"sc-18f79302-2"})`
  max-width: 1320px;
  width: 100%;
  max-height: 700px;
  margin: 0 auto;
  border-radius: 32px;
  background: #f3f4f6;

  @media (max-width: 1400px) {
    width: calc(100% - 80px);
    margin-inline: auto;
  }
  @media (max-width: 800px) {
    width: calc(100% - 40px);
    border-radius: 24px;
  }
`;let s=[["운항정보","출발 시각과 탑승구를 확인하세요."],["공항 혼잡도","덜 붐비는 보안검색대를 찾아보세요."],["주차 안내","빈자리와 예상 요금을 확인하세요."],["내 항공권","원하는 시간에 출발 알림을 받으세요."]],d=r.U.div.withConfig({displayName:"PhoneStory__FeatureTrack",componentId:"sc-af551e33-0"})`
  margin-block: 60px;
  @media (min-height: 540px) and (prefers-reduced-motion: no-preference) {
    height: calc(100svh - 60px + ${36*s.length}svh);
    & > section { position: sticky; top: 60px; }
  }
`,c=r.U.section.withConfig({displayName:"PhoneStory__Features",componentId:"sc-af551e33-1"})`
  display: grid;
  grid-template-rows: auto minmax(0, 1fr) auto;
  height: calc(100svh - 60px);
  padding-block: clamp(8px, 2svh, 20px);
  scroll-margin-top: 0;
  color: var(--ink);
  .intro { display: grid; text-align: center; max-width: 38em; margin: 0 auto; }
  .intro h2 { ${l} margin: 0; }
  .sky { position: relative; isolation: isolate; overflow: clip; container-type: size; display: grid; place-items: center; }
  .device > div { width: min(48vw, 310px, calc((94cqh - 23px) / 2.05)); margin: auto; }
  .cloud { position: absolute; z-index: -1; width: clamp(110px, 24vw, 320px); aspect-ratio: 2; opacity: .9;
    background: radial-gradient(ellipse at 50% 49%, #f5faff 27%, transparent 28%),
      radial-gradient(ellipse at 34% 60%, #e9f3fa 26%, transparent 27%),
      radial-gradient(ellipse at 66% 63%, #ecf6fc 28%, transparent 29%),
      radial-gradient(ellipse at 50% 72%, #e0edf6 35%, transparent 36%);
    filter: blur(2px);
    animation: cloud-drift 5s ease-in-out infinite alternate;
  }
  .near-left { right: 54%; top: 48%; }
  .far-left { right: 73%; top: 12%; scale: .72; opacity: .65; animation-delay: -5s; }
  .near-right { left: 56%; top: 25%; animation-delay: -8s; }
  .far-right { left: 72%; top: 58%; scale: .68; opacity: .7; animation-delay: -3s; }
  @keyframes cloud-drift { from { transform: translateY(-3px); } to { transform: translateY(3px); } }
  .controls { display: flex; align-items: center; justify-content: center; gap: 8px; margin: 0 auto; max-width: 100%; }
  .feature-nav { display: flex; align-items: center; justify-content: center; gap: 8px; padding-block: 6px; }
  .feature-nav button, .pause { flex: none; border: 0; border-radius: 999px; font: inherit; cursor: pointer; color: var(--ink); }
  .feature-nav button { position: relative; isolation: isolate; overflow: hidden; background: white; padding: 10px 18px; box-shadow: 0 2px 9px #172a3f12; }
  .feature-nav button[aria-pressed=true] { font-weight: 600; }
  .pill-fill { position: absolute; inset: 0; z-index: -1; background: #e5e7e9; transform-origin: left; animation: fill-feature 6.5s linear forwards; }
  @keyframes fill-feature { from { transform: scaleX(0); } to { transform: scaleX(1); } }
  .pause { width: 36px; height: 36px; background: #f4f5f6; font-size: 13px; }
  .feature-label { color: var(--blue); font-size: 16px; font-weight: 600; margin-bottom: 8px; }
  .passage { grid-area: 2 / 1; visibility: hidden; }
  .passage[aria-hidden=false] { visibility: visible; animation: reveal-feature 240ms ease-out; }
  .passage h2 { margin-bottom: 12px; }
  .passage p { margin: 0; color: var(--ink2); font-size: 17px; line-height: 1.7; text-wrap: pretty; }
  @keyframes reveal-feature { from { opacity: 0; } to { opacity: 1; } }
  @media (max-width: 767px) {
    .passage h2 { font-size: min(6.7vw, 32px); }
    .passage p { font-size: 16px; }
    .feature-nav button { font-size: 14px; padding: 8px 12px; }
  }
  @media (max-width: 540px) {
    .feature-nav { display: grid; grid-template-columns: repeat(2, 1fr); gap: 6px; }
    .feature-nav button { padding-inline: min(2.5vw, 12px); white-space: nowrap; }
    .controls { gap: 12px; }
  }
  @media (max-height: 500px) and (min-aspect-ratio: 3/2) {
    & { grid-template-columns: 1fr 0.65fr; grid-template-rows: 1fr auto; }
    .intro { align-self: center; }
    .sky { grid-column: 2; grid-row: 1 / 3; }
    .controls { grid-column: 1; flex-wrap: wrap; }
    .feature-nav { flex-wrap: wrap; }
    .passage h2 { font-size: 24px; line-height: 1.25; }
    .passage p { font-size: 14px; }

  }
  @media (prefers-reduced-motion: reduce) {
    .passage, .cloud { animation: none; }
  }
`;e.s(["default",0,function(){let e=(0,a.useRef)(null),r=(0,a.useRef)(null),[i,n]=(0,a.useState)(0),[l,p]=(0,a.useState)(!1),[h,f]=(0,a.useState)(!1),m=["내 항공편을 바로 찾아보세요","보안검색 줄을 미리 살펴보세요","빈자리부터 주차 요금까지","출발 알림은 원하는 시간에"],u=["✈️ 운항정보","🧳 공항 혼잡도","🅿️ 주차 안내","🎫 내 항공권"];(0,a.useEffect)(()=>{let e=window.matchMedia("(prefers-reduced-motion: reduce)"),t=()=>p(e.matches);t(),e.addEventListener("change",t);let a=new IntersectionObserver(([e])=>f(e.isIntersecting));return r.current&&a.observe(r.current),()=>{a.disconnect(),e.removeEventListener("change",t)}},[]),(0,a.useEffect)(()=>{let t=e.current,a=t.firstElementChild,r=0,i=0;function o(){r=0;let e=t.clientHeight-a.clientHeight;if(e<=0)return;let o=(60-t.getBoundingClientRect().top)/e,l=Math.max(0,Math.min(s.length-1,Math.floor(o*s.length)));l!==i&&(i=l,n(l))}function l(){r||(r=requestAnimationFrame(o))}let d=new ResizeObserver(l);return d.observe(t),window.addEventListener("scroll",l,{passive:!0}),()=>{d.disconnect(),window.removeEventListener("scroll",l),cancelAnimationFrame(r)}},[]);let[x,g]=(0,a.useState)(!0);return(0,a.useEffect)(()=>{let e=()=>g(!document.hidden);return e(),document.addEventListener("visibilitychange",e),()=>document.removeEventListener("visibilitychange",e)},[]),(0,t.jsx)(d,{ref:e,id:"features",children:(0,t.jsxs)(c,{id:"phone-story",className:"landing-grid","aria-label":"산들 기능 소개",children:[(0,t.jsxs)("div",{className:"intro",id:"feature-description",children:[(0,t.jsx)("span",{className:"feature-label",children:"Features"}),s.map(([e,a],r)=>(0,t.jsxs)("div",{className:"passage","aria-hidden":r!==i,children:[(0,t.jsx)("h2",{children:m[r]}),(0,t.jsx)("p",{children:a})]},e))]}),(0,t.jsxs)("div",{className:"sky","aria-hidden":"true",children:[(0,t.jsx)("span",{className:"cloud far-left"}),(0,t.jsx)("span",{className:"cloud near-left"}),(0,t.jsx)("span",{className:"cloud near-right"}),(0,t.jsx)("span",{className:"cloud far-right"}),(0,t.jsx)("div",{className:"device",children:(0,t.jsx)(o,{})})]}),(0,t.jsxs)("div",{className:"controls",children:[(0,t.jsx)("div",{className:"feature-nav",ref:r,role:"group","aria-label":"기능 선택",children:s.map(([e],a)=>(0,t.jsxs)("button",{type:"button","aria-label":e,"aria-pressed":i===a,"aria-controls":"feature-description",onClick:()=>{n(a),p(!0)},children:[i===a&&(0,t.jsx)("span",{"aria-hidden":"true",className:"pill-fill",style:{animationPlayState:h&&x&&!l?"running":"paused"},onAnimationEnd:()=>n((a+1)%s.length)}),u[a]]},e))}),(0,t.jsx)("button",{className:"pause",type:"button","aria-label":l?"자동 재생":"자동 전환 일시정지",onClick:()=>p(e=>!e),children:l?"▶":"Ⅱ"})]})]})})}],8223)},23050,e=>{e.v(t=>Promise.all(["static/chunks/01bj_9gvi01n9.js"].map(t=>e.l(t))).then(()=>t(99200)))},52399,e=>{"use strict";var t=e.i(97053);let a=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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
    height: 32px;
    object-fit: contain;
    border-radius: 0;
  }
  :where(&) .brand .brand-icon {
    border-radius: 25%;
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
    :where(&) .brand img { height: 29px; }
    :where(&).top nav .app-download { padding-inline: 10px; }
  }
  @media (max-width:800px) {
    :where(&).top nav {
      font-size: 14px;
    }
  }
  @media (min-width:1281px) {
    :where(&).top .brand { padding-left: 5px; }
  }
`;e.s(["SiteHeader",0,a])},95036,e=>{"use strict";var t=e.i(97053);let a=t.U.div.withConfig({displayName:"toast__Toast",componentId:"sc-7c10f9a7-0"})`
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
`;e.s(["Toast",0,a])}]);