(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,72386,e=>{"use strict";var t=e.i(43476),r=e.i(71645);function n(e,t,r=e.scrollLeft){let[o,a]=e.children;if(!a)return;let i=a.getBoundingClientRect().left-o.getBoundingClientRect().left,l=t>0?Math.floor((r+1)/i):Math.ceil((r-1)/i);e.scrollTo({left:(l+t)*i})}e.s(["default",0,function({children:e}){let o=(0,r.useRef)(null),a=(0,r.useRef)(null),i=(0,r.useRef)({x:0,y:0}),[l,s]=(0,r.useState)(!0),[c,u]=(0,r.useState)(!1),d=(0,r.useRef)(1);return(0,r.useEffect)(()=>{let e;if(!l||c)return;let t=o.current,r=window.matchMedia("(prefers-reduced-motion: reduce)"),a=!1;function i(){t.scrollLeft<=1?d.current=1:t.scrollWidth-t.clientWidth-t.scrollLeft<=1&&(d.current=-1),n(t,d.current)}function s(){window.clearInterval(e),!a||document.hidden||r.matches||(e=window.setInterval(i,4500))}let u=new IntersectionObserver(([e])=>{a=e.intersectionRatio>=.6,s()},{threshold:.6});return u.observe(t),document.addEventListener("visibilitychange",s),r.addEventListener("change",s),()=>{window.clearInterval(e),u.disconnect(),document.removeEventListener("visibilitychange",s),r.removeEventListener("change",s)}},[l,c]),(0,t.jsx)("ul",{id:"feature-list",ref:o,tabIndex:0,"aria-label":"산들 주요 기능","aria-keyshortcuts":"ArrowLeft ArrowRight",onFocus:()=>s(!1),onKeyDown:e=>{("ArrowLeft"===e.key||"ArrowRight"===e.key)&&(e.preventDefault(),n(e.currentTarget,"ArrowLeft"===e.key?-1:1))},onPointerEnter:e=>{"mouse"===e.pointerType&&u(!0)},onPointerLeave:e=>{"mouse"===e.pointerType&&u(!1)},onPointerDown:e=>{if("mouse"!==e.pointerType||0!==e.button)return;let t=e.currentTarget;t.setPointerCapture(e.pointerId),a.current={x:e.clientX,left:t.scrollLeft},t.dataset.dragging="",s(!1)},onPointerMove:e=>{a.current&&(e.currentTarget.scrollLeft=a.current.left+a.current.x-e.clientX)},onLostPointerCapture:e=>{if(!a.current)return;let t=e.currentTarget,r=t.scrollLeft-a.current.left;delete t.dataset.dragging,Math.abs(r)>40&&n(t,Math.sign(r),a.current.left),a.current=null},onTouchStart:({touches:e})=>{u(!0),i.current={x:e[0].clientX,y:e[0].clientY}},onTouchMove:({touches:e})=>{let t=Math.abs(e[0].clientX-i.current.x),r=Math.abs(e[0].clientY-i.current.y);t>8&&t>r&&s(!1)},onTouchEnd:()=>u(!1),onTouchCancel:()=>u(!1),onWheel:e=>{(e.deltaX||e.shiftKey)&&s(!1)},children:e})}])},32613,e=>{"use strict";var t=e.i(71645);function r(){let e=document.querySelector(".introPage");"en"===new URLSearchParams(location.search).get("logo")&&e.querySelector(".signature")?.classList.add("english");let t=matchMedia("(prefers-reduced-motion:reduce)"),r=new AbortController;return!function(e,t,r){let n=function(e){let t=e.querySelector(".greeting"),r=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,traveller:e.closest("[data-mood]"),ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14,confirmedAt:null})),{sin:n,cos:o,exp:a,PI:i}=Math,l=document.createElement("canvas");l.width=l.height=480;let s=l.getContext("2d");if(!s)return;function c(e,t,r,n){let o=s.createRadialGradient(e,t,0,e,t,r);o.addColorStop(0,n),o.addColorStop(.43,n+"b0"),o.addColorStop(1,n+"00"),s.fillStyle=o,s.fillRect(-80,-80,160,160)}s.scale(3,3),s.translate(80,80),s.beginPath(),s.arc(0,0,78,0,2*i),s.clip(),s.fillStyle="#edefff",s.fillRect(-80,-80,160,160),c(-66,35,99,"#96baff"),c(52,56,85,"#9db9ff"),c(-15,84,88,"#b6a0f6"),c(71,-38,79,"#c9f2e7"),c(2,-30,52,"#f9f8ff");let u=s.createRadialGradient(0,0,0,0,0,78);u.addColorStop(0,"#fff0"),u.addColorStop(.78,"#fff0"),u.addColorStop(.91,"#94a0eb18"),u.addColorStop(.985,"#ffffff60"),u.addColorStop(1,"#ffffffdd"),s.fillStyle=u,s.fillRect(-80,-80,160,160);let d=0;function f(e,t,r){let n=Math.max(0,Math.min(1,(e-t)/(r-t)));return n*n*(3-2*n)}return{actors:r,render:function(e,s){let c=d?Math.min(.05,(e-d)/1e3):0;d=e;let u=!1;for(let d of r){let{ctx:r,canvas:p,index:h}=d;if(!r||!d.visible)continue;let g=0===h&&d.resting,{resting:m,traveller:b}=d;if(b?.style.opacity==="0")continue;let w=b?.dataset.expression??b?.dataset.mood;if(s&&m){delete p.parentElement.dataset.live,g&&t.style.removeProperty("translate");continue}u=!0,s||(d.time+=c);let y=s?0:m?d.time:e/1e3+1.7*h,x=y%7.2,v=(e,t,r,n)=>f(x,e,t)-f(x,r,n),S=m?v(.24,1.28,1.45,2.05):0,C=m?v(2.12,2.5,5.33,6.14):1,j=m?v(2.75,3.12,3.5,3.95):0,E=m?v(3.95,4.18,4.24,4.59):0,T=w?function(e,t){switch(e){case"scan":return{yaw:-.46+.25*t,pitch:-.03-.1*t,roll:-.13+.22*t};case"question":return{yaw:.28,pitch:-.1,roll:.18};case"lead":case"check-line":return{yaw:-.39,pitch:-.05,roll:-.2};case"waiting":return{yaw:.22,pitch:-.04,roll:.05};case"tired":return{yaw:.1,pitch:.13,roll:.07};case"curious":return{yaw:.34,pitch:-.12,roll:-.16};case"read":return{yaw:-.49+.64*t,pitch:.27,roll:.07};case"reply":case"confirm":return{yaw:.3,pitch:.02,roll:-.11};case"notice":return{yaw:-.24,pitch:.26,roll:.1};default:return{yaw:-.04,pitch:-.06,roll:.03}}}(w,Number(b?.dataset.focus??0)):null;"confirm"!==w||s?d.confirmedAt=null:d.confirmedAt??=e;let P=null===d.confirmedAt?0:(e-d.confirmedAt)/1e3,L=f(P,.14,.36)-f(P,.45,.74)-.25*(f(P,0,.12)-f(P,.12,.28)+.55*(f(P,.6,.75)-f(P,.75,.88))),k="smile"===w,M="tired"===w,N=!b&&(s||(m?x>4.1&&x<4.97:y%6.8>6.1)),A=T?T.yaw+.035*n(1.4*y):m?.06-.41*j:.24*n(1.1*y),R=T?T.pitch+.025*n(1.6*y):m?-.13+.22*S+.07*C:.08*n(1.6*y)-.08,I=s?1:1-a(-12*c),O=T?T.roll+.03*n(2*y):N?-.26:m?-.18-.14*S+.21*C-.23*j:-.07+.32*A+.045*n(2*y);d.yaw+=((N?.12:A)-d.yaw)*I,d.pitch+=((N?-.1:R)-d.pitch)*I,d.roll+=(O-d.roll)*I;let D=s?0:m?2*n(4*i*x/7.2)+4*S-8*C-7*E:5*n(2.6*y)-9,_=d.pitch+.56*L;for(let e of(g&&(t.style.translate=(-4*j+3*E).toFixed(2)+"% 0",t.style.setProperty("--shade",String(.94+.009*D))),r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,240,240),r.translate(120-4*j,128+D+15*L),r.save(),r.rotate(d.roll+.2+.18*L),[0,1])){r.save(),r.translate(-38-17*e-14*d.yaw,-54+18*e-12*_),r.rotate(-.75+.1*n(3*y-e)+(m?.13*E-.09*S:0));let t=r.createLinearGradient(-8,-40,7,0);t.addColorStop(0,"#ddfaf0"),t.addColorStop(.36,"#bce4e7"),t.addColorStop(1,"#809ee6"),r.fillStyle=t,r.beginPath(),r.moveTo(-13,9),r.lineTo(-9,-29),r.bezierCurveTo(-8,-42,9,-42,10,-29),r.lineTo(15,9),r.fill(),r.restore()}r.restore(),r.drawImage(l,-80,-80,160,160),r.rotate(d.roll);let $=s||N?0:P>0&&P<.88?f(P,.235,.33)-f(P,.455,.56):m?Math.max(1-C,v(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,o(2*i*(y+.45)/3.65)),170);for(let e of[-1,1]){let t=d.yaw+.247*e,a=o(t)*o(_);if(r.save(),r.translate(79*n(t)*o(_),78*n(_)),r.scale(.5+.5*a,1),m){r.save(),r.translate(13*e,15),r.scale(1,.58);let t=r.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,N?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),r.fillStyle=t,r.fillRect(-16,-16,32,32),r.restore()}if(r.shadowBlur=10,r.shadowOffsetY=3,r.shadowColor="#11143848",M||k||N&&-1===e||$>.75)r.lineWidth=4.5,r.lineCap="round",r.strokeStyle="#20212c",r.beginPath(),r.moveTo(-9,3),r.quadraticCurveTo(0,k||N?-10:3,9,3),r.stroke();else{"waiting"===w&&r.scale(1,.72),r.scale(1,(1-.95*$)*(.85+.15*a));let e=r.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,9.5,15.8,0,0,2*i),r.fill(),r.shadowColor="transparent",r.fillStyle="#fff",r.beginPath(),r.arc(-2.7-2*d.yaw,-8-2*_,3,0,2*i),r.fill()}r.restore()}p.parentElement.hasAttribute("data-live")||(p.parentElement.dataset.live="")}return u&&!s}}}(e);if(!n)return;let{actors:o}=n,a=e.querySelector(".greeting"),i=0;function l(e){i=0,n.render(e,t.matches)&&c()}let s=new IntersectionObserver(e=>{for(let t of e){let e=o.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}c()});function c(){i||r.aborted||(i=requestAnimationFrame(l))}o.forEach(e=>s.observe(e.canvas)),t.addEventListener("change",c,{signal:r}),window.addEventListener("scroll",c,{passive:!0,signal:r}),r.addEventListener("abort",()=>{cancelAnimationFrame(i),s.disconnect(),o.forEach(e=>delete e.canvas.parentElement.dataset.live),a.style.removeProperty("translate"),a.style.removeProperty("--shade")},{once:!0})}(e,t,r.signal),()=>r.abort()}e.s(["default",0,function(){return(0,t.useEffect)(r,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);function r(){let e,t=document.getElementById("ai-toast");if(!t)return;let r=new AbortController,n=()=>{t.classList.remove("show"),t.textContent=""},o=(o,a)=>{let i=()=>{clearTimeout(e),t.textContent=a,t.classList.add("show"),e=setTimeout(n,2200)};for(let e of document.querySelectorAll(o))e.addEventListener("click",i,{signal:r.signal})};return o(".mcp-connect","MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요."),o(".app-download","산들 앱은 출시 준비 중이에요."),()=>{r.abort(),clearTimeout(e),n()}}e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),r=()=>{let r=Math.max(0,window.scrollY);e.dataset.scrolled=String(r>60);let n=r-t;if(r<=60)e.dataset.hidden="false";else{if(!(Math.abs(n)>=8))return;e.dataset.hidden=String(n>0)}t=r};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>{window.removeEventListener("scroll",r),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(r,[]),null}],22229)},47237,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(88058),o=e.i(97053);let a=o.U.div.withConfig({displayName:"PhoneMockup__Frame",componentId:"sc-5ea90d80-0"})`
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
`,i=o.U.div.withConfig({displayName:"PhoneMockup__Screen",componentId:"sc-5ea90d80-1"})`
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
`;function l({screenSrc:e,alt:r="",children:n}){return(0,t.jsx)(a,{"aria-hidden":!e&&!n||void 0,children:(0,t.jsxs)(i,{children:[e&&(0,t.jsx)("img",{src:e,alt:r,loading:"lazy"}),n]})})}e.s(["default",0,function(){let[e,o]=(0,r.useState)(!1);return(0,t.jsxs)("div",{id:"features",className:"phone-stage",role:"group","aria-label":"출발 알림 미리 보기",children:[(0,t.jsx)(l,{children:(0,t.jsx)("span",{id:"phone-alert",role:"status","aria-atomic":"true",children:e&&(0,t.jsxs)("span",{className:"phone-notification",children:[(0,t.jsx)("img",{src:(0,n.f)("/brand/morning-180.png"),width:"40",height:"40",alt:""}),(0,t.jsxs)("span",{children:[(0,t.jsxs)("span",{className:"phone-notification-title",children:[(0,t.jsx)("b",{children:"산들"}),(0,t.jsx)("small",{children:"지금"})]}),"도쿄행 비행기 출발까지",(0,t.jsx)("br",{}),"한 시간 남았어요."]})]})})}),(0,t.jsxs)("button",{type:"button",className:"phone-request","aria-label":e?"요청 문구로 돌아가기":"알림 요청 미리 보기","aria-describedby":"phone-request-text","aria-expanded":e,"aria-controls":"phone-alert",onClick:()=>o(e=>!e),children:[(0,t.jsx)("span",{id:"phone-request-text",children:e?"출발 알림 설정 완료":"출발 한 시간 전에 알려줘"}),(0,t.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,t.jsx)("path",{d:e?"m5 12 5 5 9-10":"M12 20V4m-7 7 7-7 7 7"})})]})]})}],47237)},28214,e=>{"use strict";var t=e.i(43476),r=e.i(71645);function n(e){let t=new Date(e);return{day:`${t.getMonth()+1}월 ${t.getDate()}일`,clock:[t.getHours(),t.getMinutes()].map(e=>String(e).padStart(2,"0")).join(":")}}let o="sandeul.trip.v1";function a(){let e,a,i=(0,r.useRef)(null),[l,s]=(0,r.useState)([]),[c,u]=(0,r.useState)(""),[d,f]=(0,r.useState)(""),[p,h]=(0,r.useState)(!1),[g,m]=(0,r.useState)(!0);function b(e){s(e);try{localStorage.setItem(o,JSON.stringify(e)),m(!0)}catch{m(!1)}}(0,r.useEffect)(()=>{try{let e=JSON.parse(localStorage.getItem(o)||"[]");s(e.filter(e=>"string"==typeof e.place&&Number.isFinite(e.at)))}catch{m(!1)}h(!0)},[]);let w=[...l].sort((e,t)=>e.at-t.at),y=Array.from(new Set(l.map(e=>e.companion).filter(Boolean)));return(0,t.jsxs)(t.Fragment,{children:[(0,t.jsx)("button",{className:"open-room",type:"button",onClick:()=>i.current?.showModal(),children:"내 여행방 열기 ↗"}),(0,t.jsxs)("dialog",{className:"planner",ref:i,"aria-label":"내 여행방",children:[(0,t.jsxs)("div",{className:"planner-title",children:[(0,t.jsx)("strong",{children:"내 여행방"}),(0,t.jsx)("span",{children:y.map(e=>"@"+e).join(" ")}),(0,t.jsx)("button",{type:"button","aria-label":"여행방 닫기",onClick:()=>i.current?.close(),children:"×"})]}),w.length>0&&(0,t.jsx)("ol",{children:w.map(({at:e,place:r,minutes:o},a)=>{let{day:i,clock:s}=n(e),c=w[a];return(0,t.jsxs)("li",{children:[(0,t.jsx)("span",{children:a&&i===n(w[a-1].at).day?"":i}),(0,t.jsx)("time",{dateTime:new Date(e).toISOString(),children:s}),(0,t.jsxs)("strong",{children:[r,o&&(0,t.jsxs)("small",{children:[o,"분 전 알림"]})]}),(0,t.jsx)("button",{type:"button","aria-label":r+" 일정 삭제",onClick:()=>{b(l.filter(e=>e!==c)),f(r+" 일정을 지웠어요.")},children:"×"})]},e+r)})}),(0,t.jsx)("div",{className:"planner-reply",role:"status",children:d||(l.length?"장소와 몇 분 전에 알릴지 알려 주세요.":"언제, 어디로 갈까요?")}),(0,t.jsxs)("form",{onSubmit:e=>{e.preventDefault(),function(){if(!c.trim())return;let e=function(e,t,r=new Date){let n=e.match(/@([가-힣a-zA-Z0-9_]+)/)?.[1]?.replace(/(이랑|랑|하고|와|과)$/,""),o=e.replace(/@[가-힣a-zA-Z0-9_]+/g,"").trim(),a=o.match(/(\d+)\s*(분|시간)\s*전/);if(a){let e=o.split(a[0])[0].replace(/\s*(가기|일정|알림|출발|도착)?\s*$/,"").trim(),n=e?t.filter(t=>t.place.includes(e)):t.slice(-1);if(1!==n.length)return"알림을 받을 장소 이름을 일정표와 똑같이 적어 주세요.";let i=Number(a[1])*("시간"===a[2]?60:1);return i<1||i>1440?"알림은 1분 전부터 24시간 전까지 정할 수 있어요.":n[0].at-6e4*i<=r.getTime()?"이미 지난 알림 시간이에요.":{...n[0],minutes:i}}let i=o.match(/(오전|오후|아침|저녁|밤|새벽|낮)?\s*(\d{1,2})\s*(?:시(?:\s*(\d{1,2})분|\s*(반))?|:(\d{2}))(?:에는|엔|에|쯤)?/);if(!i)return"몇 시에 어디로 갈지 함께 적어 주세요.";let l=Number(i[2]),s=Number(i[3]||(i[4]?30:i[5])||0);if(l>23||s>59||i[1]&&(l<1||l>12))return"시간을 다시 확인해 주세요.";i[1]&&(l=l%12+12*!!/오후|저녁|밤|낮/.test(i[1]));let c=o.match(/오늘|내일|모레|다음\s*날|(?:(\d{4})년\s*)?(?:(\d{1,2})월\s*)?(\d{1,2})일(?:에는|엔|에)?/),u=t.at(-1),d=new Date(u?.at??r);if(c?.[3]){let e=Number(c[1]||(c[2]?r:d).getFullYear()),t=c[2]?Number(c[2])-1:d.getMonth(),n=Number(c[3]);if(d.setFullYear(e,t,n),d.getMonth()!==t||d.getDate()!==n)return"달력에 있는 날짜로 다시 적어 주세요.";if(!c[1]&&d.toDateString()!==r.toDateString()&&d<r&&(c[2]?d.setFullYear(e+1):d.setMonth(t+1),d.getDate()!==n))return"여행할 월과 일을 함께 적어 주세요."}else c&&(/다음/.test(c[0])?d.setDate(d.getDate()+1):(d.setTime(r.getTime()),d.setDate(d.getDate()+["오늘","내일","모레"].indexOf(c[0]))));d.setHours(l,s,0,0);let f=o.replace(i[0]," ").replace(c?.[0]??""," ").replace(/[.,!?~]/g,"").replace(/\s+/g," ").trim().replace(/\s*(?:가자|갈래|갈 거야|갈거야|가고 싶어|어때|방문|만나|가요|갈게|일정 추가해줘)$/,"").replace(/(?:에서|으로|에)$/,"").trim();return!f||f.length>40?"장소 이름을 짧게 적어 주세요.":t.some(e=>e.at===d.getTime()&&e.place===f)?"이미 일정표에 있는 장소와 시간이에요.":{place:f,at:d.getTime(),companion:n}}(c,l);if("string"==typeof e)return f(e);let{place:t,at:r,minutes:o}=e,{day:a,clock:i}=n(r-6e4*(o||0));b([...l.filter(e=>e.at!==r||e.place!==t),e]),f(o?`${a} ${i}에 울리도록 설정했어요. 캘린더에 추가해 주세요.`:`${a} ${i} \xb7 ${t} 일정을 담았어요.`),u("")}()},children:[(0,t.jsx)("input",{"aria-label":"여행방 채팅",maxLength:130,value:c,onChange:e=>u(e.target.value),placeholder:l.length?"다음 일정이나 알림을 적어 주세요":"날짜, 시간, 장소를 한 문장으로"}),(0,t.jsx)("button",{"aria-label":"보내기",disabled:!p||!c.trim(),type:"submit",children:(0,t.jsx)("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2.3",strokeLinecap:"round",strokeLinejoin:"round",children:(0,t.jsx)("path",{d:"M12 20V4M5 11l7-7 7 7"})})})]}),(0,t.jsxs)("div",{className:"planner-tools",children:[(0,t.jsx)("small",{children:g?"이 브라우저에만 저장돼요. @이름은 동행 표시용이에요.":"저장 공간이 없어 이번 화면에서만 볼 수 있어요."}),l.length>0&&(0,t.jsx)("a",{download:"산들-여행일정.ics",href:"data:text/calendar;charset=utf-8,"+encodeURIComponent((e=e=>new Date(e).toISOString().replace(/[-:]/g,"").replace(/\.\d+Z$/,"Z"),a=e=>e.replace(/[\\,;]/g,"\\$&").replace(/[\r\n]/g," "),["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//Sandeul//Trip//KO",...w.flatMap(({at:t,place:r,minutes:n,companion:o},i)=>["BEGIN:VEVENT","UID:"+t+"-"+i+"@sandeul.app","DTSTAMP:"+e(Date.now()),"DTSTART:"+e(t),"SUMMARY:"+a(r+(o?" · @"+o:"")),"LOCATION:"+a(r),...n?["BEGIN:VALARM","TRIGGER:-PT"+n+"M","ACTION:DISPLAY","DESCRIPTION:"+a(r),"END:VALARM"]:[],"END:VEVENT"]),"END:VCALENDAR",""].join("\r\n"))),children:"캘린더에 추가 ↗"})]})]})]})}e.s(["default",0,function(){let[e,n]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let e=()=>n("#plan"===window.location.hash);return e(),window.addEventListener("hashchange",e),()=>window.removeEventListener("hashchange",e)},[]),(0,r.useEffect)(()=>{e&&document.getElementById("plan")?.scrollIntoView({block:"nearest"})},[e]),e?(0,t.jsx)("div",{id:"plan",children:(0,t.jsx)(a,{})}):null}],28214)},22016,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={default:function(){return b},useLinkStatus:function(){return y}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=e.r(90809),i=e.r(43476),l=a._(e.r(71645)),s=e.r(95057),c=e.r(8372),u=e.r(18581),d=e.r(18967),f=e.r(5550),p=e.r(88540),h=e.r(91949),g=e.r(73668),m=e.r(9396);function b(t){var r;let n,o,a,[b,y]=(0,l.useOptimistic)(h.IDLE_LINK_STATUS),x=(0,l.useRef)(null),{href:v,as:S,children:C,prefetch:j=null,passHref:E,replace:T,shallow:P,scroll:L,onClick:k,onMouseEnter:M,onTouchStart:N,legacyBehavior:A=!1,onNavigate:R,transitionTypes:I,ref:O,unstable_dynamicOnHover:D,..._}=t;n=C,A&&("string"==typeof n||"number"==typeof n)&&(n=(0,i.jsx)("a",{children:n}));let $=l.default.useContext(c.AppRouterContext),U=!1!==j,B=!1===j?"none":!0===j?"full":"auto",F="none"!==B?"auto"===B?m.FetchStrategy.PPR:m.FetchStrategy.Full:m.FetchStrategy.PPR,z="string"==typeof(r=S||v)?r:(0,s.formatUrl)(r);if(A){if(n?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");o=l.default.Children.only(n)}let q=A?o&&"object"==typeof o&&o.ref:O,V,K=l.default.useCallback(e=>(null!==$&&(x.current=(0,h.mountLinkInstance)(e,z,$,F,U,y,V)),()=>{x.current&&((0,h.unmountLinkForCurrentNavigation)(x.current),x.current=null),(0,h.unmountPrefetchableInstance)(e)}),[U,z,$,F,y,V]),Y={ref:(0,u.useMergedRef)(K,q),onClick(t){A||"function"!=typeof k||k(t),A&&o.props&&"function"==typeof o.props.onClick&&o.props.onClick(t),!$||t.defaultPrevented||function(t,r,n,o,a,i,l,s="none"){if("u">typeof window){let c,{nodeName:u}=t.currentTarget;if("A"===u.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,g.isLocalURL)(r)){o&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),i){let e=!1;if(i({preventDefault:()=>{e=!0}}),e)return}let{navigate:d}=e.r(32916);d(r,o?"replace":"push",!1===a?p.ScrollBehavior.NoScroll:p.ScrollBehavior.Default,n.current,l,s)}}(t,z,x,T,L,R,I,B)},onMouseEnter(e){A||"function"!=typeof M||M(e),A&&o.props&&"function"==typeof o.props.onMouseEnter&&o.props.onMouseEnter(e),$&&U&&(0,h.onNavigationIntent)(e.currentTarget,!0===D)},onTouchStart:function(e){A||"function"!=typeof N||N(e),A&&o.props&&"function"==typeof o.props.onTouchStart&&o.props.onTouchStart(e),$&&U&&(0,h.onNavigationIntent)(e.currentTarget,!0===D)}};return(0,d.isAbsoluteUrl)(z)?Y.href=z:A&&!E&&("a"!==o.type||"href"in o.props)||(Y.href=(0,f.addBasePath)(z)),a=A?l.default.cloneElement(o,Y):(0,i.jsx)("a",{..._,...Y,children:n}),(0,i.jsx)(w.Provider,{value:b,children:a})}let w=(0,l.createContext)(h.IDLE_LINK_STATUS),y=()=>(0,l.useContext)(w);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return o}});let n=e.r(71645);function o(e,t){let r=(0,n.useRef)(null),o=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=r.current;e&&(r.current=null,e());let t=o.current;t&&(o.current=null,t())}else e&&(r.current=a(e,n)),t&&(o.current=a(t,n))},[e,t])}function a(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},95057,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={formatUrl:function(){return l},formatWithValidation:function(){return c},urlObjectKeys:function(){return s}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=e.r(90809)._(e.r(98183)),i=/https?|ftp|gopher|file/;function l(e){let{auth:t,hostname:r}=e,n=e.protocol||"",o=e.pathname||"",l=e.hash||"",s=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),s&&"object"==typeof s&&(s=String(a.urlQueryToSearchParams(s)));let u=e.search||s&&`?${s}`||"";return n&&!n.endsWith(":")&&(n+=":"),e.slashes||(!n||i.test(n))&&!1!==c?(c="//"+(c||""),o&&"/"!==o[0]&&(o="/"+o)):c||(c=""),l&&"#"!==l[0]&&(l="#"+l),u&&"?"!==u[0]&&(u="?"+u),o=o.replace(/[?#]/g,encodeURIComponent),u=u.replace("#","%23"),`${n}${c}${o}${u}${l}`}let s=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return l(e)}},73668,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return a}});let n=e.r(18967),o=e.r(52817);function a(e){if(!(0,n.isAbsoluteUrl)(e))return!0;try{let t=(0,n.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,o.hasBasePath)(r.pathname)}catch(e){return!1}}},18967,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={DecodeError:function(){return b},MiddlewareNotFoundError:function(){return v},MissingStaticPage:function(){return x},NormalizeError:function(){return w},PageNotFoundError:function(){return y},SP:function(){return g},ST:function(){return m},WEB_VITALS:function(){return a},execOnce:function(){return i},getDisplayName:function(){return d},getLocationOrigin:function(){return c},getURL:function(){return u},isAbsoluteUrl:function(){return s},isResSent:function(){return f},loadGetInitialProps:function(){return h},normalizeRepeatedSlashes:function(){return p},stringifyError:function(){return S}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=["CLS","FCP","INP","LCP","TTFB"];function i(e){let t,r=!1;return(...n)=>(r||(r=!0,t=e(...n)),t)}let l=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,s=e=>{let t=e.charCodeAt(0);return!!(t>=65&&t<=90||t>=97&&t<=122)&&l.test(e)};function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function u(){let{href:e}=window.location,t=c();return e.substring(t.length)}function d(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function f(e){return e.finished||e.headersSent}function p(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function h(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await h(t.Component,t.ctx)}:{};let n=await e.getInitialProps(t);if(r&&f(r))return n;if(!n)throw Error(`"${d(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`);return n}let g="u">typeof performance,m=g&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class b extends Error{}class w extends Error{}class y extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class x extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class v extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function S(e){return JSON.stringify({message:e.message,stack:e.stack})}},52399,e=>{"use strict";var t=e.i(97053);let r=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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
    :where(&) .brand img { height: 29px; }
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