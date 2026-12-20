(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32613,e=>{"use strict";var t=e.i(71645);function a(){let e=document.querySelector(".introPage");if("en"===new URLSearchParams(location.search).get("logo")){let t=e.querySelector(".signature"),a=t.querySelector("img");t.classList.add("english"),a.src=a.src.replace("sandeul-round.svg","sandeul.svg"),a.width=250,a.height=64,a.alt="Sandeul"}let t=e.querySelector(".scene"),a=e.querySelector(".rail"),[r,o]=Array.from(e.querySelectorAll(".controls button")),n=matchMedia("(prefers-reduced-motion:reduce)"),i=new AbortController;!function(e,t,a){let r=e.querySelector(".greeting"),o=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14})),{sin:n,cos:i,exp:l,PI:s}=Math,d=document.createElement("canvas");d.width=d.height=480;let c=d.getContext("2d");if(!c)return;function f(e,t,a,r){let o=c.createRadialGradient(e,t,0,e,t,a);o.addColorStop(0,r),o.addColorStop(.43,r+"b0"),o.addColorStop(1,r+"00"),c.fillStyle=o,c.fillRect(-80,-80,160,160)}c.scale(3,3),c.translate(80,80),c.beginPath(),c.arc(0,0,78,0,2*s),c.clip(),c.fillStyle="#edefff",c.fillRect(-80,-80,160,160),f(-66,35,99,"#96baff"),f(52,56,85,"#9db9ff"),f(-15,84,88,"#b6a0f6"),f(71,-38,79,"#c9f2e7"),f(2,-30,52,"#f9f8ff");let p=c.createRadialGradient(0,0,0,0,0,78);p.addColorStop(0,"#fff0"),p.addColorStop(.78,"#fff0"),p.addColorStop(.91,"#94a0eb18"),p.addColorStop(.985,"#ffffff60"),p.addColorStop(1,"#ffffffdd"),c.fillStyle=p,c.fillRect(-80,-80,160,160);let h=0,u=0;function w(e,t,a){let r=Math.max(0,Math.min(1,(e-t)/(a-t)));return r*r*(3-2*r)}let g=new IntersectionObserver(e=>{for(let t of e){let e=o.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}m()});function m(){h||a.aborted||(h=requestAnimationFrame(v))}function v(e){h=0;let a=u?Math.min(.05,(e-u)/1e3):0;u=e;let c=t.matches,f=!1;for(let t of o){let{ctx:o,canvas:p,index:h}=t;if(!o||!t.visible)continue;let u=0===h,{resting:g}=t;if(c&&g){delete p.parentElement.dataset.live,u&&r.style.removeProperty("translate");continue}f=!0,c||(t.time+=a);let m=c?0:g?t.time:e/1e3+1.7*h,v=m%7.2,b=(e,t,a,r)=>w(v,e,t)-w(v,a,r),x=g?b(.24,1.28,1.45,2.05):0,y=g?b(2.12,2.5,5.33,6.14):1,S=g?b(2.75,3.12,3.5,3.95):0,C=g?b(3.95,4.18,4.24,4.59):0,E=c||(g?v>4.1&&v<4.97:m%6.8>6.1),k=g?.06-.41*S:.24*n(1.1*m),L=g?-.13+.22*x+.07*y:.08*n(1.6*m)-.08,P=c?1:1-l(-12*a),T=E?-.26:g?-.18-.14*x+.21*y-.23*S:-.07+.32*k+.045*n(2*m);t.yaw+=((E?.12:k)-t.yaw)*P,t.pitch+=((E?-.1:L)-t.pitch)*P,t.roll+=(T-t.roll)*P;let M=c?0:g?2*n(4*s*v/7.2)+4*x-8*y-7*C:5*n(2.6*m)-9;for(let e of(u&&(r.style.translate=(-4*S+3*C).toFixed(2)+"% 0",r.style.setProperty("--shade",String(.94+.009*M))),o.setTransform(2,0,0,2,0,0),o.clearRect(0,0,240,240),o.translate(120-4*S,128+M),o.save(),o.rotate(t.roll+.2),[0,1])){o.save(),o.translate(-38-17*e-14*t.yaw,-54+18*e-12*t.pitch),o.rotate(-.75+.1*n(3*m-e)+(g?.13*C-.09*x:0));let a=o.createLinearGradient(-8,-40,7,0);a.addColorStop(0,"#ddfaf0"),a.addColorStop(.36,"#bce4e7"),a.addColorStop(1,"#809ee6"),o.fillStyle=a,o.beginPath(),o.moveTo(-13,9),o.lineTo(-9,-29),o.bezierCurveTo(-8,-42,9,-42,10,-29),o.lineTo(15,9),o.fill(),o.restore()}o.restore(),o.drawImage(d,-80,-80,160,160),o.rotate(t.roll);let R=c||E?0:g?Math.max(1-y,b(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,i(2*s*(m+.45)/3.65)),170);for(let e of[-1,1]){let a=t.yaw+.247*e,r=i(a)*i(t.pitch);if(o.save(),o.translate(79*n(a)*i(t.pitch),78*n(t.pitch)),o.scale(.5+.5*r,1),g){o.save(),o.translate(13*e,15),o.scale(1,.58);let t=o.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,E?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),o.fillStyle=t,o.fillRect(-16,-16,32,32),o.restore()}if(o.shadowBlur=10,o.shadowOffsetY=3,o.shadowColor="#11143848",E&&-1===e||R>.75)o.lineWidth=4.5,o.lineCap="round",o.strokeStyle="#20212c",o.beginPath(),o.moveTo(-9,3),o.quadraticCurveTo(0,R>.75?3:-10,9,3),o.stroke();else{o.scale(1,(1-.95*R)*(.85+.15*r));let e=o.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),o.fillStyle=e,o.beginPath(),o.ellipse(0,0,9.5,15.8,0,0,2*s),o.fill(),o.shadowColor="transparent",o.fillStyle="#fff",o.beginPath(),o.arc(-2.7-2*t.yaw,-8-2*t.pitch,3,0,2*s),o.fill()}o.restore()}p.parentElement.hasAttribute("data-live")||(p.parentElement.dataset.live="")}f&&!c&&m()}o.forEach(e=>g.observe(e.canvas)),t.addEventListener("change",m,{signal:a}),a.addEventListener("abort",()=>{cancelAnimationFrame(h),g.disconnect(),o.forEach(e=>delete e.canvas.parentElement.dataset.live),r.style.removeProperty("translate"),r.style.removeProperty("--shade")},{once:!0})}(e,n,i.signal);let l={signal:i.signal,passive:!0};function s(){let e=t.getBoundingClientRect(),a=Math.min(1,Math.max(0,(.65*innerHeight-e.top)/(.65*innerHeight+.3*e.height)));t.style.setProperty("--scroll",n.matches?"0":String(a))}function d(){r.disabled=a.scrollLeft<2,o.disabled=a.scrollLeft+a.clientWidth>=a.scrollWidth-2}[r,o].forEach((e,t)=>e.addEventListener("click",()=>{a.scrollTo({left:t?a.scrollWidth:0,behavior:n.matches?"instant":"smooth"})},l)),a.addEventListener("scroll",d,l),window.addEventListener("scroll",s,l),window.addEventListener("resize",()=>{s(),d()},l),n.addEventListener("change",s,l),s(),d();let c=new IntersectionObserver(e=>{for(let t of e)t.isIntersecting&&(t.target.classList.add("arrived"),c.unobserve(t.target))},{threshold:.12});return e.querySelectorAll("article").forEach(e=>c.observe(e)),()=>{i.abort(),c.disconnect()}}e.s(["default",0,function(){return(0,t.useEffect)(a,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),a=()=>{let a=Math.max(0,window.scrollY);e.dataset.scrolled=String(a>60);let r=a-t;if(a<=60)e.dataset.hidden="false";else{if(!(Math.abs(r)>=8))return;e.dataset.hidden=String(r>0)}t=a};return a(),window.addEventListener("scroll",a,{passive:!0}),()=>{window.removeEventListener("scroll",a),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(()=>{let t,a=!1;return e.A(23050).then(({mountLanding:e})=>{a||(t=e())}).catch(console.error),()=>{a=!0,t?.()}},[]),null}])},23050,e=>{e.v(t=>Promise.all(["static/chunks/01bj_9gvi01n9.js"].map(t=>e.l(t))).then(()=>t(99200)))},52399,e=>{"use strict";var t=e.i(97053);let a=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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