(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,32613,e=>{"use strict";var t=e.i(71645);function r(e,t,r){if(t.matches)return;let n=Array.from(e.querySelectorAll("main .section-title, .overview-description, .service-grid article, .service-grid h3, .service-grid p, .privacy-actions, .privacy-cards a, .updates details, .download-section .app-download")),o=new Set(n),a=e.querySelector("#download-title"),i=a.querySelectorAll("span"),l=0,s=-1,c=0,d=(t,r=!1)=>{l=0;let n=window.innerHeight,d=.64*n,f=e.querySelector("section:target"),p=[];for(let e of o){let t=e.getBoundingClientRect().top,n=f?.contains(e)||e.matches(":focus-within");(t<=d||n)&&p.push({el:e,animate:!r&&!n&&t>=0})}let{top:h,bottom:g}=a.getBoundingClientRect(),m=a.closest("section:target, section:focus-within"),v=m?1:Math.min(1,Math.max(0,(d-h)/(d-n/2)));for(let{el:e,animate:t}of p)o.delete(e),t&&e.parentElement?.dataset.reveal!=="enter"?e.dataset.reveal="enter":delete e.dataset.reveal;((e,t,r)=>{let n=Math.max(0,Math.min(50,t-c))/1100;if(c=t,e===s)return;(s=r?e:Math.max(s-n,Math.min(e,s+n)))!==e&&u();let o=s*(i.length+1);i.forEach((e,t)=>{let r=Math.min(1,Math.max(0,(o-t)/2));e.style.setProperty("--softness",String(1-r*r*(3-2*r)))})})(v,t,r||!!m||g<=0||h>=n)},u=()=>{l||(l=requestAnimationFrame(d))};for(let e of(d(performance.now(),!0),o))e.dataset.reveal="pending";e.dataset.scrollReady="",window.addEventListener("scroll",u,{passive:!0,signal:r}),window.addEventListener("resize",u,{signal:r}),window.addEventListener("hashchange",u,{signal:r}),e.addEventListener("focusin",u,{signal:r}),e.addEventListener("focusout",u,{signal:r});let f=new ResizeObserver(u);f.observe(e),e.addEventListener("animationend",e=>{"intro-rise"===e.animationName&&e.target instanceof HTMLElement&&delete e.target.dataset.reveal},{signal:r}),r.addEventListener("abort",()=>{for(let e of(cancelAnimationFrame(l),f.disconnect(),n))delete e.dataset.reveal;for(let e of i)e.style.removeProperty("--softness");delete e.dataset.scrollReady},{once:!0})}function n(){let e=document.querySelector(".introPage");"en"===new URLSearchParams(location.search).get("logo")&&e.querySelector(".signature")?.classList.add("english");let t=matchMedia("(prefers-reduced-motion:reduce)"),n=new AbortController;!function(e,t,r){let n=function(e){let t=e.querySelector(".greeting"),r=Array.from(e.querySelectorAll(".companion canvas")).map((e,t)=>({canvas:e,index:t,traveller:e.closest("[data-mood]"),ctx:e.getContext("2d"),visible:!1,resting:e.parentElement.classList.contains("resting"),time:0,yaw:0,pitch:0,roll:-.14,confirmedAt:null})),{sin:n,cos:o,exp:a,PI:i}=Math,l=document.createElement("canvas");l.width=l.height=480;let s=l.getContext("2d");if(!s)return;function c(e,t,r,n){let o=s.createRadialGradient(e,t,0,e,t,r);o.addColorStop(0,n),o.addColorStop(.43,n+"b0"),o.addColorStop(1,n+"00"),s.fillStyle=o,s.fillRect(-80,-80,160,160)}s.scale(3,3),s.translate(80,80),s.beginPath(),s.arc(0,0,78,0,2*i),s.clip(),s.fillStyle="#edefff",s.fillRect(-80,-80,160,160),c(-66,35,99,"#96baff"),c(52,56,85,"#9db9ff"),c(-15,84,88,"#b6a0f6"),c(71,-38,79,"#c9f2e7"),c(2,-30,52,"#f9f8ff");let d=s.createRadialGradient(0,0,0,0,0,78);d.addColorStop(0,"#fff0"),d.addColorStop(.78,"#fff0"),d.addColorStop(.91,"#94a0eb18"),d.addColorStop(.985,"#ffffff60"),d.addColorStop(1,"#ffffffdd"),s.fillStyle=d,s.fillRect(-80,-80,160,160);let u=0;function f(e,t,r){let n=Math.max(0,Math.min(1,(e-t)/(r-t)));return n*n*(3-2*n)}return{actors:r,render:function(e,s){let c=u?Math.min(.05,(e-u)/1e3):0;u=e;let d=!1;for(let u of r){let{ctx:r,canvas:p,index:h}=u;if(!r||!u.visible)continue;let g=0===h&&u.resting,{resting:m,traveller:v}=u;if(v?.style.opacity==="0")continue;let y=v?.dataset.expression??v?.dataset.mood;if(s&&m){delete p.parentElement.dataset.live,g&&t.style.removeProperty("translate");continue}d=!0,s||(u.time+=c);let b=s?0:m?u.time:e/1e3+1.7*h,w=b%7.2,x=(e,t,r,n)=>f(w,e,t)-f(w,r,n),S=m?x(.24,1.28,1.45,2.05):0,C=m?x(2.12,2.5,5.33,6.14):1,E=m?x(2.75,3.12,3.5,3.95):0,P=m?x(3.95,4.18,4.24,4.59):0,L=y?function(e,t){switch(e){case"scan":return{yaw:-.46+.25*t,pitch:-.03-.1*t,roll:-.13+.22*t};case"question":return{yaw:.28,pitch:-.1,roll:.18};case"lead":case"check-line":return{yaw:-.39,pitch:-.05,roll:-.2};case"waiting":return{yaw:.22,pitch:-.04,roll:.05};case"tired":return{yaw:.1,pitch:.13,roll:.07};case"curious":return{yaw:.34,pitch:-.12,roll:-.16};case"read":return{yaw:-.49+.64*t,pitch:.27,roll:.07};case"reply":case"confirm":return{yaw:.3,pitch:.02,roll:-.11};case"notice":return{yaw:-.24,pitch:.26,roll:.1};default:return{yaw:-.04,pitch:-.06,roll:.03}}}(y,Number(v?.dataset.focus??0)):null;"confirm"!==y||s?u.confirmedAt=null:u.confirmedAt??=e;let k=null===u.confirmedAt?0:(e-u.confirmedAt)/1e3,j=f(k,.14,.36)-f(k,.45,.74)-.25*(f(k,0,.12)-f(k,.12,.28)+.55*(f(k,.6,.75)-f(k,.75,.88))),M="smile"===y,T="tired"===y,A=!v&&(s||(m?w>4.1&&w<4.97:b%6.8>6.1)),_=L?L.yaw+.035*n(1.4*b):m?.06-.41*E:.24*n(1.1*b),R=L?L.pitch+.025*n(1.6*b):m?-.13+.22*S+.07*C:.08*n(1.6*b)-.08,N=s?1:1-a(-12*c),O=L?L.roll+.03*n(2*b):A?-.26:m?-.18-.14*S+.21*C-.23*E:-.07+.32*_+.045*n(2*b);u.yaw+=((A?.12:_)-u.yaw)*N,u.pitch+=((A?-.1:R)-u.pitch)*N,u.roll+=(O-u.roll)*N;let I=s?0:m?2*n(4*i*w/7.2)+4*S-8*C-7*P:5*n(2.6*b)-9,U=u.pitch+.56*j;for(let e of(g&&(t.style.translate=(-4*E+3*P).toFixed(2)+"% 0",t.style.setProperty("--shade",String(.94+.009*I))),r.setTransform(2,0,0,2,0,0),r.clearRect(0,0,240,240),r.translate(120-4*E,128+I+15*j),r.save(),r.rotate(u.roll+.2+.18*j),[0,1])){r.save(),r.translate(-38-17*e-14*u.yaw,-54+18*e-12*U),r.rotate(-.75+.1*n(3*b-e)+(m?.13*P-.09*S:0));let t=r.createLinearGradient(-8,-40,7,0);t.addColorStop(0,"#ddfaf0"),t.addColorStop(.36,"#bce4e7"),t.addColorStop(1,"#809ee6"),r.fillStyle=t,r.beginPath(),r.moveTo(-13,9),r.lineTo(-9,-29),r.bezierCurveTo(-8,-42,9,-42,10,-29),r.lineTo(15,9),r.fill(),r.restore()}r.restore(),r.drawImage(l,-80,-80,160,160),r.rotate(u.roll);let q=s||A?0:k>0&&k<.88?f(k,.235,.33)-f(k,.455,.56):m?Math.max(1-C,x(2.59,2.66,2.69,2.8)):Math.pow(Math.max(0,o(2*i*(b+.45)/3.65)),170);for(let e of[-1,1]){let t=u.yaw+.247*e,a=o(t)*o(U);if(r.save(),r.translate(79*n(t)*o(U),78*n(U)),r.scale(.5+.5*a,1),m){r.save(),r.translate(13*e,15),r.scale(1,.58);let t=r.createRadialGradient(0,0,0,0,0,16);t.addColorStop(0,A?"#ff789f85":"#ff8da96b"),t.addColorStop(.52,"#ff94b13b"),t.addColorStop(1,"#ff94b100"),r.fillStyle=t,r.fillRect(-16,-16,32,32),r.restore()}if(r.shadowBlur=10,r.shadowOffsetY=3,r.shadowColor="#11143848",T||M||A&&-1===e||q>.75)r.lineWidth=4.5,r.lineCap="round",r.strokeStyle="#20212c",r.beginPath(),r.moveTo(-9,3),r.quadraticCurveTo(0,M||A?-10:3,9,3),r.stroke();else{"waiting"===y&&r.scale(1,.72),r.scale(1,(1-.95*q)*(.85+.15*a));let e=r.createRadialGradient(-3,-10,1,0,0,17);e.addColorStop(0,"#484855"),e.addColorStop(.78,"#171923"),e.addColorStop(1,"#404555"),r.fillStyle=e,r.beginPath(),r.ellipse(0,0,9.5,15.8,0,0,2*i),r.fill(),r.shadowColor="transparent",r.fillStyle="#fff",r.beginPath(),r.arc(-2.7-2*u.yaw,-8-2*U,3,0,2*i),r.fill()}r.restore()}p.parentElement.hasAttribute("data-live")||(p.parentElement.dataset.live="")}return d&&!s}}}(e);if(!n)return;let{actors:o}=n,a=e.querySelector(".greeting"),i=0;function l(e){i=0,n.render(e,t.matches)&&c()}let s=new IntersectionObserver(e=>{for(let t of e){let e=o.find(e=>e.canvas===t.target);e&&(e.visible=t.isIntersecting)}c()});function c(){i||r.aborted||(i=requestAnimationFrame(l))}o.forEach(e=>s.observe(e.canvas)),t.addEventListener("change",c,{signal:r}),window.addEventListener("scroll",c,{passive:!0,signal:r}),r.addEventListener("abort",()=>{cancelAnimationFrame(i),s.disconnect(),o.forEach(e=>delete e.canvas.parentElement.dataset.live),a.style.removeProperty("translate"),a.style.removeProperty("--shade")},{once:!0})}(e,t,n.signal);let o=new AbortController;r(e,t,o.signal),t.addEventListener("change",()=>{o.abort(),r(e,t,(o=new AbortController).signal)},{signal:n.signal}),n.signal.addEventListener("abort",()=>o.abort(),{once:!0});let a=e.querySelector(".ending-wordmark");if(a){let e={signal:n.signal,passive:!0},r=e=>{!t.matches&&(a.style.setProperty("--light-x",e.offsetX+"px"),a.style.setProperty("--light-y",e.offsetY+"px"),a.hasAttribute("data-lit")||(a.dataset.lit=""))},o=()=>{delete a.dataset.lit};a.addEventListener("pointerenter",r,e),a.addEventListener("pointermove",r,e),a.addEventListener("pointerleave",o,e),a.addEventListener("pointercancel",o,e)}return()=>n.abort()}e.s(["default",0,function(){return(0,t.useEffect)(n,[]),null}],32613)},22229,e=>{"use strict";var t=e.i(71645);function r(){let e,t=document.getElementById("ai-toast");if(!t)return;let r=new AbortController,n=()=>{t.classList.remove("show"),t.textContent=""},o=(o,a)=>{let i=()=>{clearTimeout(e),t.textContent=a,t.classList.add("show"),e=setTimeout(n,2200)};for(let e of document.querySelectorAll(o))e.addEventListener("click",i,{signal:r.signal})};return o(".mcp-connect","MCP 연결 기능을 준비하고 있어요. 공개 시 연결 방법을 안내할게요."),o(".app-download","산들 앱은 출시 준비 중이에요."),()=>{r.abort(),clearTimeout(e),n()}}e.s(["default",0,function(){return(0,t.useEffect)(()=>{let e=document.querySelector("header.top");if(!e)return;let t=Math.max(0,window.scrollY),r=()=>{let r=Math.max(0,window.scrollY);e.dataset.scrolled=String(r>60);let n=r-t;if(r<=60)e.dataset.hidden="false";else{if(!(Math.abs(n)>=8))return;e.dataset.hidden=String(n>0)}t=r};return r(),window.addEventListener("scroll",r,{passive:!0}),()=>{window.removeEventListener("scroll",r),delete e.dataset.hidden,delete e.dataset.scrolled}},[]),(0,t.useEffect)(r,[]),null}],22229)},47237,e=>{"use strict";var t=e.i(43476),r=e.i(71645),n=e.i(88058),o=e.i(97053);let a=o.U.div.withConfig({displayName:"PhoneMockup__Frame",componentId:"sc-5ea90d80-0"})`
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
`;function l({screenSrc:e,alt:r="",children:n}){return(0,t.jsx)(a,{"aria-hidden":!e&&!n||void 0,children:(0,t.jsxs)(i,{children:[e&&(0,t.jsx)("img",{src:e,alt:r,loading:"lazy"}),n]})})}e.s(["default",0,function(){let[e,o]=(0,r.useState)(!1);return(0,t.jsxs)("div",{id:"features",className:"phone-stage",role:"group","aria-label":"출발 알림 미리 보기",children:[(0,t.jsx)(l,{children:(0,t.jsx)("span",{id:"phone-alert",role:"status","aria-atomic":"true",children:e&&(0,t.jsxs)("span",{className:"phone-notification",children:[(0,t.jsx)("img",{src:(0,n.f)("/brand/morning-180.png"),width:"40",height:"40",alt:""}),(0,t.jsxs)("span",{children:[(0,t.jsxs)("span",{className:"phone-notification-title",children:[(0,t.jsx)("b",{children:"산들"}),(0,t.jsx)("small",{children:"지금"})]}),"도쿄행 비행기 출발까지",(0,t.jsx)("br",{}),"한 시간 남았어요."]})]})})}),(0,t.jsxs)("button",{type:"button",className:"phone-request","aria-label":e?"요청 문구로 돌아가기":"알림 요청 미리 보기","aria-describedby":"phone-request-text","aria-expanded":e,"aria-controls":"phone-alert",onClick:()=>o(e=>!e),children:[(0,t.jsx)("span",{id:"phone-request-text",children:e?"출발 알림 설정 완료":"출발 한 시간 전에 알려줘"}),(0,t.jsx)("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"2.5",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:(0,t.jsx)("path",{d:e?"m5 12 5 5 9-10":"M12 20V4m-7 7 7-7 7 7"})})]})]})}],47237)},22016,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={default:function(){return v},useLinkStatus:function(){return b}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=e.r(90809),i=e.r(43476),l=a._(e.r(71645)),s=e.r(95057),c=e.r(8372),d=e.r(18581),u=e.r(18967),f=e.r(5550),p=e.r(88540),h=e.r(91949),g=e.r(73668),m=e.r(9396);function v(t){var r;let n,o,a,[v,b]=(0,l.useOptimistic)(h.IDLE_LINK_STATUS),w=(0,l.useRef)(null),{href:x,as:S,children:C,prefetch:E=null,passHref:P,replace:L,shallow:k,scroll:j,onClick:M,onMouseEnter:T,onTouchStart:A,legacyBehavior:_=!1,onNavigate:R,transitionTypes:N,ref:O,unstable_dynamicOnHover:I,...U}=t;n=C,_&&("string"==typeof n||"number"==typeof n)&&(n=(0,i.jsx)("a",{children:n}));let q=l.default.useContext(c.AppRouterContext),z=!1!==E,$=!1===E?"none":!0===E?"full":"auto",B="none"!==$?"auto"===$?m.FetchStrategy.PPR:m.FetchStrategy.Full:m.FetchStrategy.PPR,F="string"==typeof(r=S||x)?r:(0,s.formatUrl)(r);if(_){if(n?.$$typeof===Symbol.for("react.lazy"))throw Error("`<Link legacyBehavior>` received a direct child that is either a Server Component, or JSX that was loaded with React.lazy(). This is not supported. Either remove legacyBehavior, or make the direct child a Client Component that renders the Link's `<a>` tag.");o=l.default.Children.only(n)}let K=_?o&&"object"==typeof o&&o.ref:O,D,G=l.default.useCallback(e=>(null!==q&&(w.current=(0,h.mountLinkInstance)(e,F,q,B,z,b,D)),()=>{w.current&&((0,h.unmountLinkForCurrentNavigation)(w.current),w.current=null),(0,h.unmountPrefetchableInstance)(e)}),[z,F,q,B,b,D]),Y={ref:(0,d.useMergedRef)(G,K),onClick(t){_||"function"!=typeof M||M(t),_&&o.props&&"function"==typeof o.props.onClick&&o.props.onClick(t),!q||t.defaultPrevented||function(t,r,n,o,a,i,l,s="none"){if("u">typeof window){let c,{nodeName:d}=t.currentTarget;if("A"===d.toUpperCase()&&((c=t.currentTarget.getAttribute("target"))&&"_self"!==c||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||t.nativeEvent&&2===t.nativeEvent.which)||t.currentTarget.hasAttribute("download"))return;if(!(0,g.isLocalURL)(r)){o&&(t.preventDefault(),location.replace(r));return}if(t.preventDefault(),i){let e=!1;if(i({preventDefault:()=>{e=!0}}),e)return}let{navigate:u}=e.r(32916);u(r,o?"replace":"push",!1===a?p.ScrollBehavior.NoScroll:p.ScrollBehavior.Default,n.current,l,s)}}(t,F,w,L,j,R,N,$)},onMouseEnter(e){_||"function"!=typeof T||T(e),_&&o.props&&"function"==typeof o.props.onMouseEnter&&o.props.onMouseEnter(e),q&&z&&(0,h.onNavigationIntent)(e.currentTarget,!0===I)},onTouchStart:function(e){_||"function"!=typeof A||A(e),_&&o.props&&"function"==typeof o.props.onTouchStart&&o.props.onTouchStart(e),q&&z&&(0,h.onNavigationIntent)(e.currentTarget,!0===I)}};return(0,u.isAbsoluteUrl)(F)?Y.href=F:_&&!P&&("a"!==o.type||"href"in o.props)||(Y.href=(0,f.addBasePath)(F)),a=_?l.default.cloneElement(o,Y):(0,i.jsx)("a",{...U,...Y,children:n}),(0,i.jsx)(y.Provider,{value:v,children:a})}let y=(0,l.createContext)(h.IDLE_LINK_STATUS),b=()=>(0,l.useContext)(y);("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},18581,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"useMergedRef",{enumerable:!0,get:function(){return o}});let n=e.r(71645);function o(e,t){let r=(0,n.useRef)(null),o=(0,n.useRef)(null);return(0,n.useCallback)(n=>{if(null===n){let e=r.current;e&&(r.current=null,e());let t=o.current;t&&(o.current=null,t())}else e&&(r.current=a(e,n)),t&&(o.current=a(t,n))},[e,t])}function a(e,t){if("function"!=typeof e)return e.current=t,()=>{e.current=null};{let r=e(t);return"function"==typeof r?r:()=>e(null)}}("function"==typeof r.default||"object"==typeof r.default&&null!==r.default)&&void 0===r.default.__esModule&&(Object.defineProperty(r.default,"__esModule",{value:!0}),Object.assign(r.default,r),t.exports=r.default)},95057,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={formatUrl:function(){return l},formatWithValidation:function(){return c},urlObjectKeys:function(){return s}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=e.r(90809)._(e.r(98183)),i=/https?|ftp|gopher|file/;function l(e){let{auth:t,hostname:r}=e,n=e.protocol||"",o=e.pathname||"",l=e.hash||"",s=e.query||"",c=!1;t=t?encodeURIComponent(t).replace(/%3A/i,":")+"@":"",e.host?c=t+e.host:r&&(c=t+(~r.indexOf(":")?`[${r}]`:r),e.port&&(c+=":"+e.port)),s&&"object"==typeof s&&(s=String(a.urlQueryToSearchParams(s)));let d=e.search||s&&`?${s}`||"";return n&&!n.endsWith(":")&&(n+=":"),e.slashes||(!n||i.test(n))&&!1!==c?(c="//"+(c||""),o&&"/"!==o[0]&&(o="/"+o)):c||(c=""),l&&"#"!==l[0]&&(l="#"+l),d&&"?"!==d[0]&&(d="?"+d),o=o.replace(/[?#]/g,encodeURIComponent),d=d.replace("#","%23"),`${n}${c}${o}${d}${l}`}let s=["auth","hash","host","hostname","href","path","pathname","port","protocol","query","search","slashes"];function c(e){return l(e)}},73668,(e,t,r)=>{"use strict";Object.defineProperty(r,"__esModule",{value:!0}),Object.defineProperty(r,"isLocalURL",{enumerable:!0,get:function(){return a}});let n=e.r(18967),o=e.r(52817);function a(e){if(!(0,n.isAbsoluteUrl)(e))return!0;try{let t=(0,n.getLocationOrigin)(),r=new URL(e,t);return r.origin===t&&(0,o.hasBasePath)(r.pathname)}catch(e){return!1}}},18967,(e,t,r)=>{"use strict";e.i(47167),Object.defineProperty(r,"__esModule",{value:!0});var n={DecodeError:function(){return v},MiddlewareNotFoundError:function(){return x},MissingStaticPage:function(){return w},NormalizeError:function(){return y},PageNotFoundError:function(){return b},SP:function(){return g},ST:function(){return m},WEB_VITALS:function(){return a},execOnce:function(){return i},getDisplayName:function(){return u},getLocationOrigin:function(){return c},getURL:function(){return d},isAbsoluteUrl:function(){return s},isResSent:function(){return f},loadGetInitialProps:function(){return h},normalizeRepeatedSlashes:function(){return p},stringifyError:function(){return S}};for(var o in n)Object.defineProperty(r,o,{enumerable:!0,get:n[o]});let a=["CLS","FCP","INP","LCP","TTFB"];function i(e){let t,r=!1;return(...n)=>(r||(r=!0,t=e(...n)),t)}let l=/^[a-zA-Z][a-zA-Z\d+\-.]*?:/,s=e=>{let t=e.charCodeAt(0);return!!(t>=65&&t<=90||t>=97&&t<=122)&&l.test(e)};function c(){let{protocol:e,hostname:t,port:r}=window.location;return`${e}//${t}${r?":"+r:""}`}function d(){let{href:e}=window.location,t=c();return e.substring(t.length)}function u(e){return"string"==typeof e?e:e.displayName||e.name||"Unknown"}function f(e){return e.finished||e.headersSent}function p(e){let t=e.split("?");return t[0].replace(/\\/g,"/").replace(/\/\/+/g,"/")+(t[1]?`?${t.slice(1).join("?")}`:"")}async function h(e,t){let r=t.res||t.ctx&&t.ctx.res;if(!e.getInitialProps)return t.ctx&&t.Component?{pageProps:await h(t.Component,t.ctx)}:{};let n=await e.getInitialProps(t);if(r&&f(r))return n;if(!n)throw Error(`"${u(e)}.getInitialProps()" should resolve to an object. But found "${n}" instead.`);return n}let g="u">typeof performance,m=g&&["mark","measure","getEntriesByName"].every(e=>"function"==typeof performance[e]);class v extends Error{}class y extends Error{}class b extends Error{constructor(e){super(),this.code="ENOENT",this.name="PageNotFoundError",this.message=`Cannot find module for page: ${e}`}}class w extends Error{constructor(e,t){super(),this.message=`Failed to load static file for page: ${e} ${t}`}}class x extends Error{constructor(){super(),this.code="ENOENT",this.message="Cannot find the middleware module"}}function S(e){return JSON.stringify({message:e.message,stack:e.stack})}},52399,e=>{"use strict";var t=e.i(97053);let r=t.U.header.withConfig({displayName:"header__SiteHeader",componentId:"sc-35828182-0"})`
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