(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32613,e=>{"use strict";var t=e.i(71645);function r(){let e=document.querySelector(".introPage");"en"===new URLSearchParams(location.search).get("logo")&&e.querySelector(".signature")?.classList.add("english");let t=matchMedia("(prefers-reduced-motion:reduce)"),r=new AbortController;!function(e,t,r){let n=function(e){let t=e.querySelector(".greeting"),r=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,traveller:e.closest("[data-mood]"),ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14,confirmedAt:null})),{sin:n,cos:a,exp:o,PI:i}=Math,l=document.createElement("canvas");l.width=l.height=480;let s=l.getContext("2d");if(!s)return;function c(e,t,r,n){let a=s.createRadialGradient(e,t,0,e,t,r);a.addColorStop(0,n),a.addColorStop(.43,n+"b0"),a.addColorStop(1,n+"00"),s.fillStyle=a,s.fillRect(-80,-80,160,160)}s.scale(3,3),s.translate(80,80),s.beginPath(),s.arc(0,0,78,0,2*i),s.clip(),s.fillStyle="#edefff",s.fillRect(-80,-80,160,160),c(-66,35,99,"#96baff"),c(52,56,85,"#9db9ff"),c(-15,84,88,"#b6a0f6"),c(71,-38,79,"#c9f2e7"),c(2,-30,52,"#f9f8ff");let d=s.createRadialGradient(0,0,0,0,0,78);d.addColorStop(0,"#fff0"),d.addColorStop(.78,"#fff0"),d.addColorStop(.91,"#94a0eb18"),d.addColorStop(.985,"#ffffff60"),d.addColorStop(1,"#ffffffdd"),s.fillStyle=d,s.fillRect(-80,-80,160,160);let u=0;function f(e,t,r){let n=Math.max(0,Math.min(1,(e-t)/(r-t)));return n*n*(3-2*n)}return{actors:r,render:function(e,s){let c=u?Math.min(.05,(e-u)/1e3):0;u=e;let d=!1;for(let u of r){let{ctx:r,canvas:p,index:h}=u;if(!r||!u.visible)continue;let g=0===h&&u.resting,{resting:m,traveller:b}=u;if(b?.style.opacity==="0")continue;let x=b?.dataset.expression??b?.dataset.mood;if(s&&m){delete p.parentElement.dataset.live,g&&t.style.removeProperty("translate");continue}d=!0,s||(u.time+=c);let y=s?0:m?u.time:e/1e3+1.7*h,w=y%7.2,v=(e,t,r,n)=>f(w,e,t)-f(w,r,n),S=m?v(.24,1.28,1.45,2.05):0,j=m?v(2.12,2.5,5.33,6.14):1,C=m?v(2.75,3.12,3.5,3.95):0,E=m?v(3.95,4.18,4.24,4.59):0,P=x?function(e,t){switch(e){case"scan":return{yaw:-.46+.25*t,pitch:-.03-.1*t,roll:-.13+.22*t};case"question":return{yaw:.28,pitch:-.1,roll:.18};case"lead":case"check-line":return{yaw:-.39,pitch:-.05,roll:-.2};case"waiting":return{yaw:.22,pitch:-.04,roll:.05};case"tired":return{yaw:.1,pitch:.13,roll:.07};case"curious":return{yaw:.34,pitch:-.12,roll:-.16};case"read":return{yaw:-.49+.64*t,pitch:.27,roll:.07};case"reply":case"confirm":return{yaw:.3,pitch:.02,roll:-.11};case"notice":return{yaw:-.24,pitch:.26,roll:.1};default:return{yaw:-.04,pitch:-.06,roll:.03}}}(x,Number(b?.dataset.focus??0)):null;"confirm"!==x||s?u.confirmedAt=null:u.confirmedAt??=e;let k=null===u.confirmedAt?0:(e-u.confirmedAt)/1e3,N=f(k,.14,.36)-f(k,.45,.74)-.25*(f(k,0,.12)-f(k,.12,.28)+.55*(f(k,.6,.75)-f(k,.75,.88))),T="smile"===x,L="tired"===x,A=!b&&(s||(m?w>4.1&&w<4.97:y%6.8>6.1)),M=P?P.yaw+.035*n(1.4*y):m?.06-.41*C:.24*n(1.1*y),I=P?P.pitch+.025*n(1.6*y):m?-.13+.22*S+.07*j:.08*n(1.6*y)-.08,R=s?1:1-o(-12*c),O=P?P.roll+.03*n(2*y):A?-.26:m?-.18-.14*S+.21*j-.23*C:-.07+.32*M+.045*n(2*y);u.yaw+=((A?.12:M)-u.yaw)*R,u.pitch+=((A?-.1:I)-u.pitch)*R,u.roll+=(O-u.roll)*R;let _=s?0:m?2*n(4*i*w/7.2)+4*S-8*j-7*E:5*n(2.6*y)-9,D=u.pitch+.56*N;for(let e of(g&&(t.style.translate=(-4*C+3*E).toFixed(2)+"% 0",t.style.setProperty("--shade",String(.94+.009*_))),r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,240,240),r.translate(120-4*C,128+_+15*N),r.save(),r.rotate(u.roll+.2+.18*N),[0,1])){r.save(),r.translate(-38-17*e-14*u.yaw,-54+18*e-12*D),r.rotate(-.75+.1*n(3*y-e)+(m?.13*E-.09*S:0));let t=r.createLinearGradient(-8,-40,7,0);t.addColorStop(0,"#ddfaf0"),t.addColorStop(.36,"#bce4e7"),t.addColorStop(1,"#809ee6"),r.fillStyle=t,r.beginPath(),r.moveTo(-13,9),r.lineTo(-9,-29),r.bezierCurveTo(-8,-42,9,-42,10,-29),r.lineTo(15,9),r.fill(),r.restore()}r.restore(),r.drawImage(l,-80,-80,160,160),r.rotate(u.roll);let $=s||A?0:k>0&&k<.88?f(k,.235,.33)-f(k,.455,.56):m?Math.max(1-j,v(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,a(2*i*(y+.45)/3.65)),170);for(let e of[-1,1]){let t=u.yaw+.247*e,o=a(t)*a(D);if(r.save(),r.translate(79*n(t)*a(D),78*n(D)),r.scale(.5+.5*o,1),m){r.save(),r.translate(13*e,15),r.scale(1,.58);let t=r.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,A?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),r.fillStyle=t,r.fillRect(-16,-16,32,32),r.restore()}if(r.shadowBlur=10,r.shadowOffsetY=3,r.shadowColor="#11143848",L||T||A&&-1===e||$>.75)r.lineWidth=4.5,r.lineCap="round",r.strokeStyle="#20212c",r.beginPath(),r.moveTo(-9,3),r.quadraticCurveTo(0,T||A?-10:3,9,3),r.stroke();else{"waiting"===x&&r.scale(1,.72),r.scale(1,(1-.95*$)*(.85+.15*o));let e=r.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,9.5,15.8,0,0,2*i),r.fill(),r.shadowColor="transparent",r.fillStyle="#fff",r.beginPath(),r.arc(-2.7-2*u.yaw,-8-2*D,3,0,2*i),r.fill()}r.restore()}p.parentElement.hasAttribute("data-live")||(p.parentElement.dataset.live="")}return d&&!s}}}(e);if(!n)return;let{actors:a}=n,o=e.querySelector(".greeting"),i=0;function l(e){i=0,n.render(e,t.matches)&&c()}let s=new IntersectionObserver(e=>{for(let t of e){let e=a.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}c()});function c(){i||r.aborted||(i=requestAnimationFrame(l))}a.forEach(e=>s.observe(e.canvas)),t.addEventListener("change",c,{signal:r}),window.addEventListener("scroll",c,{passive:!0,signal:r}),r.addEventListener("abort",()=>{cancelAnimationFrame(i),s.disconnect(),a.forEach(e=>delete e.canvas.parentElement.dataset.live),o.style.removeProperty("translate"),o.style.removeProperty("--shade")},{once:!0})}(e,t,r.signal);let n=e.querySelector(".ending-wordmark");if(n){let e={signal:r.signal,passive:!0},a=e=>{!t.matches&&(n.style.setProperty("--light-x",e.offsetX+"px"),n.style.setProperty("--light-y",e.offsetY+"px"),n.hasAttribute("data-lit")||(n.dataset.lit=""))},o=()=>{delete n.dataset.lit};n.addEventListener("pointerenter",a,e),n.addEventListener("pointermove",a,e),n.addEventListener("pointerleave",o,e),n.addEventListener("pointercancel",o,e)}return()=>r.abort()}e.s(["default",0,function(){return(0,t.useEffect)(r,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);function r(){let e,t=document.getElementById("ai-toast");if(!t)return;let r=new AbortController,n=()=>{t.classList.remove("show"),t.textContent=""},a=(a,o)=>{let i=()=>{clearTimeout(e),t.textContent=o,t.classList.add("show"),e=setTimeout(n,2200)};for(let e of document.querySelectorAll(a))e.addEventListener("click",i,{signal:r.signal})};return a(".mcp-connect","MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요."),a(".app-download","산들 앱은 출시 준비 중이에요."),()=>{r.abort(),clearTimeout(e),n()}}e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),r=()=>{let r=Math.max(0,window.scrollY);e.dataset.scrolled=String(r>60);let n=r-t;if(r<=60)e.dataset.hidden="false";else{if(!(Math.abs(n)>=8))return;e.dataset.hidden=String(n>0)}t=r};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>{window.removeEventListener("scroll",r),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(r,[]),null}],22229)},47237,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(88058),a=e.i(97053);let o=a.U.div.withConfig({displayName:"PhoneMockup__Frame",componentId:"sc-5ea90d80-0"})`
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
`,i=a.U.div.withConfig({displayName:"PhoneMockup__Screen",componentId:"sc-5ea90d80-1"})`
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
`;function l({screenSrc:e,alt:r="",children:n}){return(0,t.jsx)(o,{"aria-hidden":!e&&!n||void 0,children:(0,t.jsxs)(i,{children:[e&&(0,t.jsx)("img",{src:e,alt:r,loading:"lazy"}),n]})})}e.s(["default",0,function(){let[e,a]=(0,r.useState)(!1);return(0,t.jsxs)("div",{id:"features",className:"phone-stage",role:"group","aria-label":"출발 알림 미리 보기",children:[(0,t.jsx)(l,{children:(0,t.jsx)("span",{id:"phone-alert",role:"status","aria-atomic":"true",children:e&&(0,t.jsxs)("span",{className:"phone-notification",children:[(0,t.jsx)("img",{src:(0,n.f)("/brand/morning-180.png"),width:"40",height:"40",alt:""}),(0,t.jsxs)("span",{children:[(0,t.jsxs)("span",{className:"phone-notification-title",children:[(0,t.jsx)("b",{children:"산들"}),(0,t.jsx)("small",{children:"지금"})]}),"도쿄행 비행기 출발까지",(0,t.jsx)("br",{}),"한 시간 남았어요."]})]})})}),(0,t.jsxs)("button",{type:"button",className:"phone-request","aria-label":e?"요청 문구로 돌아가기":"알림 요청 미리 보기","aria-describedby":"phone-request-text","aria-expanded":e,"aria-controls":"phone-alert",onClick:()=>a(e=>!e),children:[(0,t.jsx)("span",{id:"phone-request-text",children:e?"출발 알림 설정 완료":"출발 한 시간 전에 알려줘"}),(0,t.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,t.jsx)("path",{d:e?"m5 12 5 5 9-10":"M12 20V4m-7 7 7-7 7 7"})})]})]})}],47237)},28214,e=>{"use strict";var t=e.i(43476),r=e.i(71645);function n(e){let t=new Date(e);return{day:`${t.getMonth()+1}월 ${t.getDate()}일`,clock:[t.getHours(),t.getMinutes()].map(e=>String(e).padStart(2,"0")).join(":")}}let a="sandeul.trip.v1";function o(){let e,o,i=(0,r.useRef)(null),[l,s]=(0,r.useState)([]),[c,d]=(0,r.useState)(""),[u,f]=(0,r.useState)(""),[p,h]=(0,r.useState)(!1),[g,m]=(0,r.useState)(!0);function b(e){s(e);try{localStorage.setItem(a,JSON.stringify(e)),m(!0)}catch{m(!1)}}(0,r.useEffect)(()=>{try{let e=JSON.parse(localStorage.getItem(a)||"[]");s(e.filter(e=>"string"==typeof e.place&&Number.isFinite(e.at)))}catch{m(!1)}h(!0)},[]);let x=[...l].sort((e,t)=>e.at-t.at),y=Array.from(new Set(l.map(e=>e.companion).filter(Boolean)));return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{className:"open-room",type:"button",onClick:()=>i.current?.showModal(),children:"내 여행방 열기 ↗"}),(0,t.jsxs)("dialog",{className:"planner",ref:i,"aria-label":"내 여행방",children:[(0,t.jsxs)("div",{className:"planner-title",children:[(0,t.jsx)("strong",{children:"내 여행방"}),(0,t.jsx)("span",{children:y.map(e=>"@"+e).join(" ")}),(0,t.jsx)("button",{type:"button","aria-label":"여행방 닫기",onClick:()=>i.current?.close(),children:"×"})]}),x.length>0&&(0,t.jsx)("ol",{children:x.map(({at:e,place:r,minutes:a},o)=>{let{day:i,clock:s}=n(e),c=x[o];return(0,t.jsxs)("li",{children:[(0,t.jsx)("span",{children:o&&i===n(x[o-1].at).day?"":i}),(0,t.jsx)("time",{dateTime:new Date(e).toISOString(),children:s}),(0,t.jsxs)("strong",{children:[r,a&&(0,t.jsxs)("small",{children:[a,"분 전 알림"]})]}),(0,t.jsx)("button",{type:"button","aria-label":r+" 일정 삭제",onClick:()=>{b(l.filter(e=>e!==c)),f(r+" 일정을 지웠어요.")},children:"×"})]},e+r)})}),(0,t.jsx)("div",{className:"planner-reply",role:"status",children:u||(l.length?"장소와 몇 분 전에 알릴지 알려 주세요.":"언제, 어디로 갈까요?")}),(0,t.jsxs)("form",{onSubmit:e=>{e.preventDefault(),function(){if(!c.trim())return;let e=function(e,t,r=new Date){let n=e.match(/@([가-힣a-zA-Z0-9_]+)/)?.[1]?.replace(/(이랑|랑|하고|와|과)$/,""),a=e.replace(/@[가-힣a-zA-Z0-9_]+/g,"").trim(),o=a.match(/(\d+)\s*(분|시간)\s*전/);if(o){let e=a.split(o[0])[0].replace(/\s*(가기|일정|알림|출발|도착)?\s*$/,"").trim(),n=e?t.filter(t=>t.place.includes(e)):t.slice(-1);if(1!==n.length)return"알림을 받을 장소 이름을 일정표와 똑같이 적어 주세요.";let i=Number(o[1])*("시간"===o[2]?60:1);return i<1||i>1440?"알림은 1분 전부터 24시간 전까지 정할 수 있어요.":n[0].at-6e4*i<=r.getTime()?"이미 지난 알림 시간이에요.":{...n[0],minutes:i}}let i=a.match(/(오전|오후|아침|저녁|밤|새벽|낮)?\s*(\d{1,2})\s*(?:시(?:\s*(\d{1,2})분|\s*(반))?|:(\d{2}))(?:에는|엔|에|쯤)?/);if(!i)return"몇 시에 어디로 갈지 함께 적어 주세요.";let l=Number(i[2]),s=Number(i[3]||(i[4]?30:i[5])||0);if(l>23||s>59||i[1]&&(l<1||l>12))return"시간을 다시 확인해 주세요.";i[1]&&(l=l%12+12*!!/오후|저녁|밤|낮/.test(i[1]));let c=a.match(/오늘|내일|모레|다음\s*날|(?:(\d{4})년\s*)?(?:(\d{1,2})월\s*)?(\d{1,2})일(?:에는|엔|에)?/),d=t.at(-1),u=new Date(d?.at??r);if(c?.[3]){let e=Number(c[1]||(c[2]?r:u).getFullYear()),t=c[2]?Number(c[2])-1:u.getMonth(),n=Number(c[3]);if(u.setFullYear(e,t,n),u.getMonth()!==t||u.getDate()!==n)return"달력에 있는 날짜로 다시 적어 주세요.";if(!c[1]&&u.toDateString()!==r.toDateString()&&u<r&&(c[2]?u.setFullYear(e+1):u.setMonth(t+1),u.getDate()!==n))return"여행할 월과 일을 함께 적어 주세요."}else c&&(/다음/.test(c[0])?u.setDate(u.getDate()+1):(u.setTime(r.getTime()),u.setDate(u.getDate()+["오늘","내일","모레"].indexOf(c[0]))));u.setHours(l,s,0,0);let f=a.replace(i[0]," ").replace(c?.[0]??""," ").replace(/[.,!?~]/g,"").replace(/\s+/g," ").trim().replace(/\s*(?:가자|갈래|갈 거야|갈거야|가고 싶어|어때|방문|만나|가요|갈게|일정 추가해줘)$/,"").replace(/(?:에서|으로|에)$/,"").trim();return!f||f.length>40?"장소 이름을 짧게 적어 주세요.":t.some(e=>e.at===u.getTime()&&e.place===f)?"이미 일정표에 있는 장소와 시간이에요.":{place:f,at:u.getTime(),companion:n}}(c,l);if("string"==typeof e)return f(e);let{place:t,at:r,minutes:a}=e,{day:o,clock:i}=n(r-6e4*(a||0));b([...l.filter(e=>e.at!==r||e.place!==t),e]),f(a?`${o} ${i}에 울리도록 설정했어요. 캘린더에 추가해 주세요.`:`${o} ${i} \xb7 ${t} 일정을 담았어요.`),d("")}()},children:[(0,t.jsx)("input",{"aria-label":"여행방 채팅",maxLength:130,value:c,onChange:e=>d(e.target.value),placeholder:l.length?"다음 일정이나 알림을 적어 주세요":"날짜, 시간, 장소를 한 문장으로"}),(0,t.jsx)("button",{"aria-label":"보내기",disabled:!p||!c.trim(),type:"submit",children:(0,t.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round",children:(0,t.jsx)("path",{d:"M12 20V4M5 11l7-7 7 7"})})})]}),(0,t.jsxs)("div",{className:"planner-tools",children:[(0,t.jsx)("small",{children:g?"이 브라우저에만 저장돼요. @이름은 동행 표시용이에요.":"저장 공간이 없어 이번 화면에서만 볼 수 있어요."}),l.length>0&&(0,t.jsx)("a",{download:"산들-여행일정.ics",href:"data:text/calendar;charset=utf-8,"+encodeURIComponent((e=e=>new Date(e).toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z"),o=e=>e.replace(/[\\,;]/g,"\\$&").replace(/[\r\n]/g," "),["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Sandeul//Trip//KO",...x.flatMap(({at:t,place:r,minutes:n,companion:a},i)=>["BEGIN:VEVENT","UID:"+t+"-"+i+"@sandeul.app","DTSTAMP:"+e(Date.now()),"DTSTART:"+e(t),"SUMMARY:"+o(r+(a?" · @"+a:"")),"LOCATION:"+o(r),...n?["BEGIN:VALARM","TRIGGER:-PT"+n+"M","ACTION:DISPLAY","DESCRIPTION:"+o(r),"END:VALARM"]:[],"END:VEVENT"]),"END:VCALENDAR",""].join("\r\n"))),children:"캘린더에 추가 ↗"})]})]})]})}e.s(["default",0,function(){let[e,n]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let e=()=>n("#plan"===window.location.hash);return e(),window.addEventListener("hashchange",e),()=>window.removeEventListener("hashchange",e)},[]),(0,r.useEffect)(()=>{e&&document.getElementById("plan")?.scrollIntoView({block:"nearest"})},[e]),e?(0,t.jsx)("div",{id:"plan",children:(0,t.jsx)(o,{})}):null}],28214)},22016,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={default:function(){return b},useLinkStatus:function(){return y}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let o=e.r(90809),i=e.r(43476),l=o._(e.r(71645)),s=e.r(95057),c=e.r(8372),d=e.r(18581),u=e.r(18967),f=e.r(5550),p=e.r(88540),h=e.r(91949),g=e.r(73668),m=e.r(9396);function b(t){var r;let n,a,o,[b,y]=(0,l.useOptimistic)(h.IDLE_LINK_STATUS),w=(0,l.useRef)(null),{href:v,as:S,children:j,prefetch:C=null,passHref:E,replace:P,shallow:k,scroll:N,onClick:T,onMouseEnter:L,onTouchStart:A,legacyBehavior:M=!1,onNavigate:I,transitionTypes:R,ref:O,unstable_dynamicOnHover:_,...D}=t;n=j,M&&("string"==typeof n||"number"==typeof n)&&(n=(0,i.jsx)("a",{children:n}));let $=l.default.useContext(c.AppRouterContext),U=!1!==C,B=!1===C?"none":!0===C?"full":"auto",z="none"!==B?"auto"===B?m.FetchStrategy.PPR:m.FetchStrategy.Full:m.FetchStrategy.PPR,F="string"==typeof(r=S||v)?r:(0,s.formatUrl)(r);if(M){if(n?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");a=l.default.Children.only(n)}let q=M?a&&"object"==typeof a&&a.ref:O,V,G=l.default.useCallback(e=>(null!==$&&(w.current=(0,h.mountLinkInstance)(e,F,$,z,U,y,V)),()=>{w.current&&((0,h.unmountLinkForCurrentNavigation)(w.current),w.current=null),(0,h.unmountPrefetchableInstance)(e)}),[U,F,$,z,y,V]),Y={ref:(0,d.useMergedRef)(G,q),onClick(t){M||"function"!=typeof T||T(t),M&&a.props&&"function"==typeof a.props.onClick&&a.props.onClick(t),!$||t.defaultPrevented||function(t,r,n,a,o,i,l,s="none"){if("u">typeof window){let c,{nodeName:d}=t.currentTarget;if("A"===d.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,g.isLocalURL)(r)){a&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),i){let e=!1;if(i({preventDefault:()=>{e=!0}}),e)return}let{navigate:u}=e.r(32916);u(r,a?"replace":"push",!1===o?p.ScrollBehavior.NoScroll:p.ScrollBehavior.Default,n.current,l,s)}}(t,F,w,P,N,I,R,B)},onMouseEnter(e){M||"function"!=typeof L||L(e),M&&a.props&&"function"==typeof a.props.onMouseEnter&&a.props.onMouseEnter(e),$&&U&&(0,h.onNavigationIntent)(e.currentTarget,!0===_)},onTouchStart:function(e){M||"function"!=typeof A||A(e),M&&a.props&&"function"==typeof a.props.onTouchStart&&a.props.onTouchStart(e),$&&U&&(0,h.onNavigationIntent)(e.currentTarget,!0===_)}};return(0,u.isAbsoluteUrl)(F)?Y.href=F:M&&!E&&("a"!==a.type||"href"in a.props)||(Y.href=(0,f.addBasePath)(F)),o=M?l.default.cloneElement(a,Y):(0,i.jsx)("a",{...D,...Y,children:n}),(0,i.jsx)(x.Provider,{value:b,children:o})}let x=(0,l.createContext)(h.IDLE_LINK_STATUS),y=()=>(0,l.useContext)(x);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return a}});let n=e.r(71645);function a(e,t){let r=(0,n.useRef)(null),a=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=r.current;e&&(r.current=null,e());let t=a.current;t&&(a.current=null,t())}else e&&(r.current=o(e,n)),t&&(a.current=o(t,n))},[e,t])}function o(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},95057,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={formatUrl:function(){return l},formatWithValidation:function(){return c},urlObjectKeys:function(){return s}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let o=e.r(90809)._(e.r(98183)),i=/https?|ftp|gopher|file/;function l(e){let{auth:t,hostname:r}=e,n=e.protocol||"",a=e.pathname||"",l=e.hash||"",s=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),s&&"object"==typeof s&&(s=String(o.urlQueryToSearchParams(s)));let d=e.search||s&&`?${s}`||"";return n&&!n.endsWith(":")&&(n+=":"),e.slashes||(!n||i.test(n))&&!1!==c?(c="//"+(c||""),a&&"/"!==a[0]&&(a="/"+a)):c||(c=""),l&&"#"!==l[0]&&(l="#"+l),d&&"?"!==d[0]&&(d="?"+d),a=a.replace(/[?#]/g,encodeURIComponent),d=d.replace("#","%23"),`${n}${c}${a}${d}${l}`}let s=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return l(e)}},73668,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return o}});let n=e.r(18967),a=e.r(52817);function o(e){if(!(0,n.isAbsoluteUrl)(e))return!0;try{let t=(0,n.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,a.hasBasePath)(r.pathname)}catch(e){return!1}}},18967,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={DecodeError:function(){return b},MiddlewareNotFoundError:function(){return v},MissingStaticPage:function(){return w},NormalizeError:function(){return x},PageNotFoundError:function(){return y},SP:function(){return g},ST:function(){return m},WEB_VITALS:function(){return o},execOnce:function(){return i},getDisplayName:function(){return u},getLocationOrigin:function(){return c},getURL:function(){return d},isAbsoluteUrl:function(){return s},isResSent:function(){return f},loadGetInitialProps:function(){return h},normalizeRepeatedSlashes:function(){return p},stringifyError:function(){return S}};for(var a in n)Object.defineProperty(r,a,{enumerable:!0,get:n[a]});let o=["CLS","FCP","INP","LCP","TTFB"];function i(e){let t,r=!1;return(...n)=>(r||(r=!0,t=e(...n)),t)}let l=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,s=e=>{let t=e.charCodeAt(0);return!!(t>=65&&t<=90||t>=97&&t<=122)&&l.test(e)};function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function d(){let{href:e}=window.location,t=c();return e.substring(t.length)}function u(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function f(e){return e.finished||e.headersSent}function p(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function h(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await h(t.Component,t.ctx)}:{};let n=await e.getInitialProps(t);if(r&&f(r))return n;if(!n)throw Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`);return n}let g="u">typeof performance,m=g&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class b extends Error{}class x extends Error{}class y extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class w extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class v extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function S(e){return JSON.stringify({message:e.message,stack:e.stack})}},52399,e=>{"use strict";var t=e.i(97053);let r=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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
  :where(&).top .shell {
    width: var(--site-grid-width);
    margin-inline: auto;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    height: 60px;
  }
  :where(&) .brand {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    flex-shrink: 0;
    white-space: nowrap;
    text-decoration: none;
    color: var(--ink);
    font-weight: 700;
    font-size: 18px;
    line-height: 1;
  }
  :where(&) .brand-wordmark {
    display: block;
    width: clamp(108px, 49vw - 49px, 142px);
    height: auto;
  }
  :where(&).top nav {
    display: flex;
    align-items: center;
    gap: 28px;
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
  @media (max-width:800px) {
    :where(&).top nav {
      gap: 20px;
      font-size: 14px;
    }
  }
  @media (max-width:400px) {
    :where(&).top .shell { gap: 8px; }
    :where(&).top nav { gap: 16px; }
    :where(&).top nav .app-download { padding-inline: 10px; }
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