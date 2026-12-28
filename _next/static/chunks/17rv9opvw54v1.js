(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32613,e=>{"use strict";var t=e.i(71645),r=e.i(88058);function a(){let e=document.querySelector(".introPage");if("en"===new URLSearchParams(location.search).get("logo")){let t=e.querySelector(".signature"),a=t.querySelector("img");t.classList.add("english"),a.src=(0,r.f)("/brand/sandeul.svg"),a.width=250,a.height=64,a.alt="Sandeul"}let t=e.querySelector(".scene"),a=e.querySelector(".rail"),[o,n]=Array.from(e.querySelectorAll(".controls button")),l=matchMedia("(prefers-reduced-motion:reduce)"),i=new AbortController;!function(e,t,r){let a=e.querySelector(".greeting"),o=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,traveller:e.closest("[data-mood]"),ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14,confirmedAt:null})),{sin:n,cos:l,exp:i,PI:s}=Math,d=document.createElement("canvas");d.width=d.height=480;let c=d.getContext("2d");if(!c)return;function f(e,t,r,a){let o=c.createRadialGradient(e,t,0,e,t,r);o.addColorStop(0,a),o.addColorStop(.43,a+"b0"),o.addColorStop(1,a+"00"),c.fillStyle=o,c.fillRect(-80,-80,160,160)}c.scale(3,3),c.translate(80,80),c.beginPath(),c.arc(0,0,78,0,2*s),c.clip(),c.fillStyle="#edefff",c.fillRect(-80,-80,160,160),f(-66,35,99,"#96baff"),f(52,56,85,"#9db9ff"),f(-15,84,88,"#b6a0f6"),f(71,-38,79,"#c9f2e7"),f(2,-30,52,"#f9f8ff");let h=c.createRadialGradient(0,0,0,0,0,78);h.addColorStop(0,"#fff0"),h.addColorStop(.78,"#fff0"),h.addColorStop(.91,"#94a0eb18"),h.addColorStop(.985,"#ffffff60"),h.addColorStop(1,"#ffffffdd"),c.fillStyle=h,c.fillRect(-80,-80,160,160);let p=0,u=0;function w(e,t,r){let a=Math.max(0,Math.min(1,(e-t)/(r-t)));return a*a*(3-2*a)}let m=new IntersectionObserver(e=>{for(let t of e){let e=o.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}y()});function y(){p||r.aborted||(p=requestAnimationFrame(g))}function g(e){p=0;let r=u?Math.min(.05,(e-u)/1e3):0;u=e;let c=t.matches,f=!1;for(let t of o){let{ctx:o,canvas:h,index:p}=t;if(!o||!t.visible)continue;let u=0===p,{resting:m,traveller:y}=t;if(y?.style.opacity==="0")continue;let g=y?.dataset.expression??y?.dataset.mood;if(c&&m){delete h.parentElement.dataset.live,u&&a.style.removeProperty("translate");continue}f=!0,c||(t.time+=r);let b=c?0:m?t.time:e/1e3+1.7*p,v=b%7.2,S=(e,t,r,a)=>w(v,e,t)-w(v,r,a),x=m?S(.24,1.28,1.45,2.05):0,C=m?S(2.12,2.5,5.33,6.14):1,q=m?S(2.75,3.12,3.5,3.95):0,M=m?S(3.95,4.18,4.24,4.59):0,E=g?function(e,t){switch(e){case"scan":return{yaw:-.46+.25*t,pitch:-.03-.1*t,roll:-.13+.22*t};case"question":return{yaw:.28,pitch:-.1,roll:.18};case"lead":case"check-line":return{yaw:-.39,pitch:-.05,roll:-.2};case"waiting":return{yaw:.22,pitch:-.04,roll:.05};case"tired":return{yaw:.1,pitch:.13,roll:.07};case"curious":return{yaw:.34,pitch:-.12,roll:-.16};case"read":return{yaw:-.49+.64*t,pitch:.27,roll:.07};case"reply":case"confirm":return{yaw:.3,pitch:.02,roll:-.11};case"notice":return{yaw:-.24,pitch:.26,roll:.1};default:return{yaw:-.04,pitch:-.06,roll:.03}}}(g,Number(y?.dataset.focus??0)):null;"confirm"!==g||c?t.confirmedAt=null:t.confirmedAt??=e;let P=null===t.confirmedAt?0:(e-t.confirmedAt)/1e3,A=w(P,.14,.36)-w(P,.45,.74)-.25*(w(P,0,.12)-w(P,.12,.28)+.55*(w(P,.6,.75)-w(P,.75,.88))),k="smile"===g,L="tired"===g,I=!y&&(c||(m?v>4.1&&v<4.97:b%6.8>6.1)),R=E?E.yaw+.035*n(1.4*b):m?.06-.41*q:.24*n(1.1*b),T=E?E.pitch+.025*n(1.6*b):m?-.13+.22*x+.07*C:.08*n(1.6*b)-.08,z=c?1:1-i(-12*r),Y=E?E.roll+.03*n(2*b):I?-.26:m?-.18-.14*x+.21*C-.23*q:-.07+.32*R+.045*n(2*b);t.yaw+=((I?.12:R)-t.yaw)*z,t.pitch+=((I?-.1:T)-t.pitch)*z,t.roll+=(Y-t.roll)*z;let O=c?0:m?2*n(4*s*v/7.2)+4*x-8*C-7*M:5*n(2.6*b)-9,j=t.pitch+.56*A;for(let e of(u&&(a.style.translate=(-4*q+3*M).toFixed(2)+"% 0",a.style.setProperty("--shade",String(.94+.009*O))),o.setTransform(2,0,0,2,0,0),o.clearRect(0,0,240,240),o.translate(120-4*q,128+O+15*A),o.save(),o.rotate(t.roll+.2+.18*A),[0,1])){o.save(),o.translate(-38-17*e-14*t.yaw,-54+18*e-12*j),o.rotate(-.75+.1*n(3*b-e)+(m?.13*M-.09*x:0));let r=o.createLinearGradient(-8,-40,7,0);r.addColorStop(0,"#ddfaf0"),r.addColorStop(.36,"#bce4e7"),r.addColorStop(1,"#809ee6"),o.fillStyle=r,o.beginPath(),o.moveTo(-13,9),o.lineTo(-9,-29),o.bezierCurveTo(-8,-42,9,-42,10,-29),o.lineTo(15,9),o.fill(),o.restore()}o.restore(),o.drawImage(d,-80,-80,160,160),o.rotate(t.roll);let G=c||I?0:P>0&&P<.88?w(P,.235,.33)-w(P,.455,.56):m?Math.max(1-C,S(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,l(2*s*(b+.45)/3.65)),170);for(let e of[-1,1]){let r=t.yaw+.247*e,a=l(r)*l(j);if(o.save(),o.translate(79*n(r)*l(j),78*n(j)),o.scale(.5+.5*a,1),m){o.save(),o.translate(13*e,15),o.scale(1,.58);let t=o.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,I?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),o.fillStyle=t,o.fillRect(-16,-16,32,32),o.restore()}if(o.shadowBlur=10,o.shadowOffsetY=3,o.shadowColor="#11143848",L||k||I&&-1===e||G>.75)o.lineWidth=4.5,o.lineCap="round",o.strokeStyle="#20212c",o.beginPath(),o.moveTo(-9,3),o.quadraticCurveTo(0,k||I?-10:3,9,3),o.stroke();else{"waiting"===g&&o.scale(1,.72),o.scale(1,(1-.95*G)*(.85+.15*a));let e=o.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),o.fillStyle=e,o.beginPath(),o.ellipse(0,0,9.5,15.8,0,0,2*s),o.fill(),o.shadowColor="transparent",o.fillStyle="#fff",o.beginPath(),o.arc(-2.7-2*t.yaw,-8-2*j,3,0,2*s),o.fill()}o.restore()}h.parentElement.hasAttribute("data-live")||(h.parentElement.dataset.live="")}f&&!c&&y()}o.forEach(e=>m.observe(e.canvas)),t.addEventListener("change",y,{signal:r}),window.addEventListener("scroll",y,{passive:!0,signal:r}),r.addEventListener("abort",()=>{cancelAnimationFrame(p),m.disconnect(),o.forEach(e=>delete e.canvas.parentElement.dataset.live),a.style.removeProperty("translate"),a.style.removeProperty("--shade")},{once:!0})}(e,l,i.signal);let s={signal:i.signal,passive:!0};function d(){o.disabled=a.scrollLeft<2,n.disabled=a.scrollLeft+a.clientWidth>=a.scrollWidth-2}!function(e,t,r){let a=e.querySelector(".scene-stage"),o=e.querySelector(".scan"),n=e.querySelector(".scroll-cue"),[l,i]=e.querySelectorAll(".queue-words span"),s=Array.from(e.querySelectorAll(".traveller")),d=s[0],c=e.querySelector(".dialogue"),f=c.querySelector(".listen"),h=c.querySelector(".composer"),p=h.querySelector(".typed"),u=h.querySelector(".full-message").textContent,w=h.querySelector(".send"),m=c.querySelector(".chat-reply"),y=e.querySelector(".push-light"),g=c.querySelector(".reminder"),b=e=>Math.max(0,Math.min(1,e));function v(e,t,r,a,o=1,n=0){e.style.opacity=String(a),e.style.transform=`translate(${t}cqw,${r}cqw) rotate(${n}deg) scale(${o})`}let S=[o,n,l,i,...s,f,h,w,m,y,g];function x(){e.removeAttribute("data-motion"),delete d.dataset.expression,delete d.dataset.focus,S.forEach(e=>e.removeAttribute("style"))}let C=0,q=0,M=-1;function E(){if(!q)return;let e=b((window.scrollY-C)/q);e!==M&&(M=e,function(e){function t(t,r){let a=b((e-t)/(r-t));return a*a*(3-2*a)}let r=(e,r)=>t(.7*e,.7*r),a=r(.105,.22),c=r(.18,.229),S=t(.466,.512),x=Math.sin(Math.PI*a),C=r(0,.128);o.style.setProperty("--sweep",100*C+"%"),o.style.setProperty("--beam",String(1-r(.12,.15))),v(o,-10*(1-a),-16*a,1-r(.125,.19),1-.43*a),v(n,0,0,1-r(0,.06));let q=[1,r(.248,.323),r(.359,.434),r(.47,.545)],M=q[1]+q[2]+q[3],E=7.6+5.85*M,P=6*(1-c)-11*S;v(l,-7.6-E-9*(1-c),P,c*(1-S)),v(i,-7.6+E+9*(1-c)+4*S,P-9*S,c*(1-S));let A=e=>{let t=.55+(3-e)*.022;return Math.sin(Math.PI*r(t,t+.048))};for(let e=1;e<s.length;e++){let r=q[e],a=Math.sin(Math.PI*r),o=t(.467-.005*e,.52-.005*e),n=-7.6+5.85*M-11.7*e+5.85*(1-r);v(s[e],n,-6*a-13*o-3.2*A(e),r*(1-o),.08+.92*r+.19*a,-16*a+10*o+9*A(e))}let k=q.slice(1).reduce((e,t)=>e+Math.sin(Math.PI*t),0),L=27-34.6*r(.139,.203)+5.85*M,I=8*x-1.6*k-3.2*A(0),R=t(.5,.55),T=Math.round(u.length*b((e-.55)/.139));p.textContent?.length!==T&&(p.textContent=u.slice(0,T));let z=Math.sin(Math.PI*t(.704,.731)),Y=t(.718,.772),O=t(.765,.797),j=t(.86,.915),G=t(.542,.568)*(1-t(.702,.721));v(f,1,-17,G,.6+.4*G),h.style.setProperty("--draft",String(1-Y)),h.style.setProperty("--controls",String(1-t(.718,.743))),w.style.transform=`scale(${1-.26*z})`,v(h,10*Y,21-14*R-16*Y-11*j,R*(1-j),.88+.12*R),v(m,3-8*(1-O),8+3*(1-O)-12*j,O*(1-j),.82+.18*O);let U=t(.707,.738),$=t(.723,.766),_=t(.74,.779),B=t(.883,.944),F=Math.sin(Math.PI*t(.9,.969)),H=t(.477,.55),W=I-8*H-2*Math.sin(Math.PI*H)+15*U+_-16*B-3*Math.sin(Math.PI*_)-5*F,N=1.66-.66*a+1.02*H-1.22*U+.54*_+1.12*B;v(d,L+(14-L)*H-52*$+63*B,W,1,N,-13*x-9*A(0)-11*H+20*$-20*B+13*F);let K=t(.923,.963),X=t(.963,.985),D=a<.5?"scan":q[1]<.25?"question":H<.45?"check-line":$<.5?"read":O<1?"reply":B<.1?"confirm":K<.9?"notice":"smile";d.dataset.expression!==D&&(d.dataset.expression=D),"scan"===D?d.dataset.focus=String(C):"read"===D?d.dataset.focus=String(T/u.length):d.hasAttribute("data-focus")&&delete d.dataset.focus,v(y,0,4,t(.9,.965),.68+.32*K),v(g,0,9*K-1.5*X,t(.923,.95),.84+.17*K-.01*X)}(e))}function P(){if(t.matches){x(),q=0,M=-1;return}e.setAttribute("data-motion",""),q=e.offsetHeight-a.offsetHeight,C=e.getBoundingClientRect().top+window.scrollY-parseFloat(getComputedStyle(a).top),E()}let A=new ResizeObserver(P);A.observe(e),A.observe(a),A.observe(e.closest(".opening")),window.addEventListener("scroll",E,{passive:!0,signal:r}),window.addEventListener("resize",P,{signal:r}),t.addEventListener("change",P,{signal:r}),r.addEventListener("abort",()=>{A.disconnect(),x()},{once:!0}),P()}(t,l,i.signal),[o,n].forEach((e,t)=>e.addEventListener("click",()=>{a.scrollTo({left:t?a.scrollWidth:0,behavior:l.matches?"instant":"smooth"})},s)),a.addEventListener("scroll",d,s),window.addEventListener("resize",d,s),d();let c=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add("arrived"),c.unobserve(t.target))},{threshold:.12});return e.querySelectorAll("article").forEach(e=>c.observe(e)),()=>{i.abort(),c.disconnect()}}e.s(["default",0,function(){return(0,t.useEffect)(a,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),r=()=>{let r=Math.max(0,window.scrollY);e.dataset.scrolled=String(r>60);let a=r-t;if(r<=60)e.dataset.hidden="false";else{if(!(Math.abs(a)>=8))return;e.dataset.hidden=String(a>0)}t=r};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>{window.removeEventListener("scroll",r),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(()=>{let t,r=!1;return e.A(23050).then(({mountLanding:e})=>{r||(t=e())}).catch(console.error),()=>{r=!0,t?.()}},[]),null}])},23050,e=>{e.v(t=>Promise.all(["static/chunks/01bj_9gvi01n9.js"].map(t=>e.l(t))).then(()=>t(99200)))},52399,e=>{"use strict";var t=e.i(97053);let r=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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
  :where(&) .brand .brand-wordmark {
    height: 19px;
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
    :where(&) .brand .brand-wordmark { height: 17px; }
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
`;e.s(["SiteHeader",0,r])},95036,e=>{"use strict";var t=e.i(97053);let r=t.U.div.withConfig({displayName:"toast__Toast",componentId:"sc-7c10f9a7-0"})`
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
`;e.s(["Toast",0,r])}]);