import '__i18n__';
var R$=Object.create;var Sv=Object.defineProperty;var S$=Object.getOwnPropertyDescriptor;var _$=Object.getOwnPropertyNames;var E$=Object.getPrototypeOf,k$=Object.prototype.hasOwnProperty;var c=(e,t)=>()=>(e&&(t=e(e=0)),t);var Ct=(e,t)=>()=>(t||e((t={exports:{}}).exports,t),t.exports),Mt=(e,t)=>{for(var o in t)Sv(e,o,{get:t[o],enumerable:!0})},I$=(e,t,o,n)=>{if(t&&typeof t=="object"||typeof t=="function")for(let r of _$(t))!k$.call(e,r)&&r!==o&&Sv(e,r,{get:()=>t[r],enumerable:!(n=S$(t,r))||n.enumerable});return e};var a=(e,t,o)=>(o=e!=null?R$(E$(e)):{},I$(t||!e||!e.__esModule?Sv(o,"default",{value:e,enumerable:!0}):o,e));var or=Ct((die,Ok)=>{"use strict";Ok.exports=window.ReactDOM});var Vk=Ct(_v=>{"use strict";var Lk=or();_v.createRoot=Lk.createRoot,_v.hydrateRoot=Lk.hydrateRoot;var pie});var Od=Ct((mie,Fk)=>{"use strict";Fk.exports=window.wp.apiFetch});var Fo=Ct((fie,Hk)=>{"use strict";Hk.exports=window.wp.coreData});var st=Ct((gie,Bk)=>{"use strict";Bk.exports=window.wp.data});var Ev=Ct((hie,zk)=>{"use strict";zk.exports=window.wp.url});var I=Ct((xie,$k)=>{"use strict";$k.exports=window.React});var gs=Ct((yie,qk)=>{"use strict";qk.exports=window.wp.theme});function P$(e,t){return function(n,...r){let i=new URL(e);return i.searchParams.set("code",n.toString()),r.forEach(s=>i.searchParams.append("args[]",s)),`${t} error #${n}; visit ${i} for the full message.`}}var T$,Te,Ht=c(()=>{"use strict";T$=P$("https://base-ui.com/production-error","Base UI"),Te=T$});function Io(e){let t=$m.useContext(kv);if(!e&&t===void 0)throw new Error(Te(27));return t}var $m,kv,Yr=c(()=>{"use strict";"use client";Ht();$m=a(I(),1),kv=$m.createContext(void 0)});function nt(e,t){let o=Kk.useRef(Yk);return o.current===Yk&&(o.current=e(t)),o}var Kk,Yk,Ho=c(()=>{"use strict";"use client";Kk=a(I(),1),Yk={}});function Xo(e,t,o,n){let r=nt(Zk).current;return A$(r,e,t,o,n)&&Qk(r,[e,t,o,n]),r.callback}function Xk(e){let t=nt(Zk).current;return M$(t,e)&&Qk(t,e),t.callback}function Zk(){return{callback:null,cleanup:null,refs:[]}}function A$(e,t,o,n,r){return e.refs[0]!==t||e.refs[1]!==o||e.refs[2]!==n||e.refs[3]!==r}function M$(e,t){return e.refs.length!==t.length||e.refs.some((o,n)=>o!==t[n])}function Qk(e,t){if(e.refs=t,t.every(o=>o==null)){e.callback=null;return}e.callback=o=>{if(e.cleanup&&(e.cleanup(),e.cleanup=null),o!=null){let n=Array(t.length).fill(null);for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=i(o);typeof s=="function"&&(n[r]=s);break}case"object":{i.current=o;break}default:}}e.cleanup=()=>{for(let r=0;r<t.length;r+=1){let i=t[r];if(i!=null)switch(typeof i){case"function":{let s=n[r];typeof s=="function"?s():i(null);break}case"object":{i.current=null;break}default:}}}}}}var hs=c(()=>{"use strict";Ho()});function Uc(e){return N$>=e}var Jk,N$,qm=c(()=>{"use strict";Jk=a(I(),1),N$=parseInt(Jk.version,10)});function Iv(e){if(!eI.isValidElement(e))return null;let t=e,o=t.props;return(Uc(19)?o?.ref:t.ref)??null}var eI,tI=c(()=>{"use strict";eI=a(I(),1);qm()});function Ld(e,t){if(e&&!t)return e;if(!e&&t)return t;if(e||t)return{...e,...t}}var Pv=c(()=>{"use strict"});function Oe(){}var wo,Ue,Nt=c(()=>{"use strict";wo=Object.freeze([]),Ue=Object.freeze({})});function oI(e,t){let o={};for(let n in e){let r=e[n];if(t?.hasOwnProperty(n)){let i=t[n](r);i!=null&&Object.assign(o,i);continue}r===!0?o[`data-${n.toLowerCase()}`]="":r&&(o[`data-${n.toLowerCase()}`]=r.toString())}return o}var nI=c(()=>{"use strict"});function rI(e,t){return typeof e=="function"?e(t):e}var iI=c(()=>{"use strict"});function sI(e,t){return typeof e=="function"?e(t):e}var aI=c(()=>{"use strict"});function Je(e,t,o,n,r){if(!o&&!n&&!r&&!e)return Ym(t);let i=Ym(e);return t&&(i=Vd(i,t)),o&&(i=Vd(i,o)),n&&(i=Vd(i,n)),r&&(i=Vd(i,r)),i}function lI(e){if(e.length===0)return cI;if(e.length===1)return Ym(e[0]);let t=Ym(e[0]);for(let o=1;o<e.length;o+=1)t=Vd(t,e[o]);return t}function Ym(e){return pI(e)?{...e(cI)}:D$(e)}function Vd(e,t){return pI(t)?t(e):O$(e,t)}function D$(e){let t={...e};for(let o in t){let n=t[o];dI(o,n)&&(t[o]=uI(n))}return t}function O$(e,t){if(!t)return e;for(let o in t){let n=t[o];switch(o){case"style":{e[o]=Ld(e.style,n);break}case"className":{e[o]=Tv(e.className,n);break}default:dI(o,n)?e[o]=L$(e[o],n):e[o]=n}}return e}function dI(e,t){let o=e.charCodeAt(0),n=e.charCodeAt(1),r=e.charCodeAt(2);return o===111&&n===110&&r>=65&&r<=90&&(typeof t=="function"||typeof t>"u")}function pI(e){return typeof e=="function"}function L$(e,t){return t?e?(...o)=>{let n=o[0];if(mI(n)){let i=n;Fd(i);let s=t(...o);return i.baseUIHandlerPrevented||e?.(...o),s}let r=t(...o);return e?.(...o),r}:uI(t):e}function uI(e){return e&&((...t)=>{let o=t[0];return mI(o)&&Fd(o),e(...t)})}function Fd(e){return e.preventBaseUIHandler=()=>{e.baseUIHandlerPrevented=!0},e}function Tv(e,t){return t?e?t+" "+e:t:e}function mI(e){return e!=null&&typeof e=="object"&&"nativeEvent"in e}var cI,fI=c(()=>{"use strict";Pv();cI={}});var Ai=c(()=>{"use strict";fI()});function ee(e,t,o={}){let n=t.render;o.enabled!==!1&&(n=B$(n));let r=V$(t,o,n);if(o.enabled===!1)return null;let i=o.state??Ue;return z$(e,n,r,i)}function V$(e,t,o){let{className:n,style:r}=e,{state:i=Ue,ref:s,props:l,stateAttributesMapping:d,enabled:p=!0}=t,u=p?rI(n,i):void 0,m=p?sI(r,i):void 0,g=p?oI(i,d):Ue,h=p&&l?F$(l):void 0,b=p?Ld(g,h)??{}:Ue;return typeof document<"u"&&(p?Array.isArray(s)?b.ref=Xk([b.ref,Iv(o),...s]):b.ref=Xo(b.ref,Iv(o),s):Xo(null,null)),p?(u!==void 0&&(b.className=Tv(b.className,u)),m!==void 0&&(b.style=Ld(b.style,m)),b):Ue}function F$(e){return Array.isArray(e)?lI(e):Je(void 0,e)}function B$(e){if(e?.$$typeof!==H$)return e;let t=bs.Children.toArray(e)[0];return bs.isValidElement(t)?t:e}function z$(e,t,o,n){if(t){if(typeof t=="function")return t(o,n);let r=Je(o,t.props);return r.ref=o.ref,bs.cloneElement(t,r)}return U$(e,o)}function U$(e,t){return e==="button"?(0,Av.createElement)("button",{type:"button",...t,key:t.key}):e==="img"?(0,Av.createElement)("img",{alt:"",...t,key:t.key}):bs.createElement(e,t)}var bs,Av,H$,Ee=c(()=>{"use strict";bs=a(I(),1);hs();tI();Pv();Nt();nI();iI();aI();Ai();Av=a(I(),1);H$=Symbol.for("react.lazy")});var je={};Mt(je,{endingStyle:()=>Hd,startingStyle:()=>ba});var ba,Hd,Km=c(()=>{"use strict";ba="data-starting-style",Hd="data-ending-style"});var j$,W$,uo,Gt=c(()=>{"use strict";Km();j$={[ba]:""},W$={[Hd]:""},uo={transitionStatus(e){return e==="starting"?j$:e==="ending"?W$:null}}});var N={};Mt(N,{align:()=>Y$,anchorHidden:()=>Dv,closed:()=>Nv,endingStyle:()=>$$,open:()=>Mv,side:()=>q$,startingStyle:()=>G$});var Mv,Nv,G$,$$,Dv,q$,Y$,gI=c(()=>{"use strict";Km();Mv="data-open",Nv="data-closed",G$=ba,$$=Hd,Dv="data-anchor-hidden",q$="data-side",Y$="data-align"});var $e={};Mt($e,{popupOpen:()=>Xm,pressed:()=>Ov});var Xm,Ov,hI=c(()=>{"use strict";Xm="data-popup-open",Ov="data-pressed"});var K$,X$,Z$,Q$,J$,xs,Zm,Bo,jc,be=c(()=>{"use strict";Gt();gI();hI();K$={[Xm]:""},X$={[Xm]:"",[Ov]:""},Z$={[Mv]:""},Q$={[Nv]:""},J$={[Dv]:""},xs={open(e){return e?K$:null}},Zm={open(e){return e?X$:null}},Bo={open(e){return e?Z$:Q$},anchorHidden(e){return e?J$:null}},jc={...Bo,...uo}});var bI,xI,yI=c(()=>{"use strict";"use client";bI=a(I(),1);Yr();Ee();be();xI=bI.forwardRef(function(t,o){let{render:n,className:r,style:i,forceRender:s=!1,...l}=t,d=Io(),p=d.useState("open"),u=d.useState("nested"),m=d.useState("mounted"),g=d.useState("transitionStatus");return ee("div",t,{state:{open:p,transitionStatus:g},ref:[d.context.backdropRef,o],stateAttributesMapping:jc,props:[{role:"presentation",hidden:!m,style:{userSelect:"none",WebkitUserSelect:"none"}},l],enabled:s||!u})})});function Qm(){return typeof window<"u"}function no(e){return Jm(e)?(e.nodeName||"").toLowerCase():"#document"}function et(e){var t;return(e==null||(t=e.ownerDocument)==null?void 0:t.defaultView)||window}function Kr(e){var t;return(t=(Jm(e)?e.ownerDocument:e.document)||window.document)==null?void 0:t.documentElement}function Jm(e){return Qm()?e instanceof Node||e instanceof et(e).Node:!1}function Le(e){return Qm()?e instanceof Element||e instanceof et(e).Element:!1}function We(e){return Qm()?e instanceof HTMLElement||e instanceof et(e).HTMLElement:!1}function Fn(e){return!Qm()||typeof ShadowRoot>"u"?!1:e instanceof ShadowRoot||e instanceof et(e).ShadowRoot}function ya(e){let{overflow:t,overflowX:o,overflowY:n,display:r}=ro(e);return/auto|scroll|overlay|hidden|clip/.test(t+n+o)&&r!=="inline"&&r!=="contents"}function vI(e){return/^(table|td|th)$/.test(no(e))}function Bd(e){try{if(e.matches(":popover-open"))return!0}catch{}try{return e.matches(":modal")}catch{return!1}}function ef(e){let t=Le(e)?ro(e):e;return xa(t.transform)||xa(t.translate)||xa(t.scale)||xa(t.rotate)||xa(t.perspective)||!tf()&&(xa(t.backdropFilter)||xa(t.filter))||eq.test(t.willChange||"")||tq.test(t.contain||"")}function wI(e){let t=Sr(e);for(;We(t)&&!Er(t);){if(ef(t))return t;if(Bd(t))return null;t=Sr(t)}return null}function tf(){return Lv==null&&(Lv=typeof CSS<"u"&&CSS.supports&&CSS.supports("-webkit-backdrop-filter","none")),Lv}function Er(e){return/^(html|body|#document)$/.test(no(e))}function ro(e){return et(e).getComputedStyle(e)}function zd(e){return Le(e)?{scrollLeft:e.scrollLeft,scrollTop:e.scrollTop}:{scrollLeft:e.scrollX,scrollTop:e.scrollY}}function Sr(e){if(no(e)==="html")return e;let t=e.assignedSlot||e.parentNode||Fn(e)&&e.host||Kr(e);return Fn(t)?t.host:t}function CI(e){let t=Sr(e);return Er(t)?(e.ownerDocument||e).body:We(t)&&ya(t)?t:CI(t)}function _r(e,t,o){var n;t===void 0&&(t=[]),o===void 0&&(o=!0);let r=CI(e),i=r===((n=e.ownerDocument)==null?void 0:n.body),s=et(r);if(i){let l=of(s);return t.concat(s,s.visualViewport||[],ya(r)?r:[],l&&o?_r(l):[])}else return t.concat(r,_r(r,[],o))}function of(e){return e.parent&&Object.getPrototypeOf(e.parent)?e.frameElement:null}var eq,tq,xa,Lv,Rt=c(()=>{"use strict";eq=/transform|translate|scale|rotate|perspective|filter/,tq=/paint|layout|strict|content/,xa=e=>!!e&&e!=="none"});var oq,Ud,Vv=c(()=>{"use strict";oq=a(I(),1),Ud={...oq}});function W(e){let t=nt(rq).current;return t.next=e,nq(t.effect),t.trampoline}function rq(){let e={next:void 0,callback:iq,trampoline:(...t)=>e.callback?.(...t),effect:()=>{e.callback=e.next}};return e}function iq(){}var Fv,nq,Ke=c(()=>{"use strict";"use client";Vv();Ho();Fv=Ud.useInsertionEffect,nq=Fv&&Fv!==Ud.useLayoutEffect?Fv:e=>e()});var RI,sq,U,Ae=c(()=>{"use strict";"use client";RI=a(I(),1),sq=()=>{},U=typeof document<"u"?RI.useLayoutEffect:sq});function SI(e=!1){let t=nf.useContext(Hv);if(t===void 0&&!e)throw new Error(Te(16));return t}var nf,Hv,Bv=c(()=>{"use strict";"use client";Ht();nf=a(I(),1),Hv=nf.createContext(void 0)});function EI(e){let{focusableWhenDisabled:t,disabled:o,composite:n=!1,tabIndex:r=0,isNativeButton:i}=e,s=n&&t!==!1,l=n&&t===!1;return{props:_I.useMemo(()=>{let p={onKeyDown(u){o&&t&&u.key!=="Tab"&&u.preventDefault()}};return n||(p.tabIndex=r,!i&&o&&(p.tabIndex=t?r:-1)),(i&&(t||s)||!i&&o)&&(p["aria-disabled"]=o),i&&(!t||l)&&(p.disabled=o),p},[n,o,t,s,l,i,r])}}var _I,kI=c(()=>{"use strict";"use client";_I=a(I(),1)});function Pe(e){return e?.ownerDocument||document}var mo=c(()=>{"use strict";Rt()});function rf(e,t,{detail:o=0,pointerType:n=""}={}){e.dispatchEvent(new(et(e)).PointerEvent("click",{bubbles:!0,cancelable:!0,composed:!0,detail:o,pointerType:n,shiftKey:t.shiftKey,ctrlKey:t.ctrlKey,altKey:t.altKey,metaKey:t.metaKey}))}var II=c(()=>{"use strict";mo()});function io(e={}){let{disabled:t=!1,focusableWhenDisabled:o,tabIndex:n=0,native:r=!0,composite:i}=e,s=Wc.useRef(null),l=SI(!0),d=i??l!==void 0,{props:p}=EI({focusableWhenDisabled:o,disabled:t,composite:d,tabIndex:n,isNativeButton:r}),u=Wc.useCallback(()=>{let h=s.current;zv(h)&&d&&t&&p.disabled===void 0&&h.disabled&&(h.disabled=!1)},[t,p.disabled,d]);U(u,[u]);let m=Wc.useCallback((h={})=>{let{onClick:b,onMouseDown:y,onKeyUp:f,onKeyDown:v,onPointerDown:x,...S}=h;return Je({onClick(w){if(t){w.preventDefault();return}b?.(w)},onMouseDown(w){t||y?.(w)},onKeyDown(w){if(t||(Fd(w),v?.(w),w.baseUIHandlerPrevented))return;let R=w.target===w.currentTarget,_=w.currentTarget,E=zv(_),P=!r&&aq(_),M=R&&(r?E:!P),T=w.key==="Enter",D=w.key===" ",L=_.getAttribute("role"),k=L?.startsWith("menuitem")||L==="option"||L==="gridcell";if(R&&d&&D){if(w.defaultPrevented&&k)return;w.preventDefault(),(!r||E)&&(w.preventBaseUIHandler(),rf(_,w));return}if(!M||r||!D&&!T){R&&P&&D&&w.preventDefault();return}w.defaultPrevented||(w.preventDefault(),T&&(w.preventBaseUIHandler(),rf(_,w)))},onKeyUp(w){if(!t){if(Fd(w),f?.(w),w.target===w.currentTarget&&r&&d&&zv(w.currentTarget)&&w.key===" "){w.preventDefault();return}w.baseUIHandlerPrevented||w.target===w.currentTarget&&!r&&!d&&!w.defaultPrevented&&w.key===" "&&(w.preventBaseUIHandler(),rf(w.currentTarget,w))}},onPointerDown(w){if(t){w.preventDefault();return}x?.(w)}},r?{type:"button"}:{role:"button"},p,S)},[t,p,d,r]),g=W(h=>{s.current=h,u()});return{getButtonProps:m,buttonRef:g}}function zv(e){return We(e)&&e.tagName==="BUTTON"}function aq(e){return We(e)&&e.tagName==="A"&&!!e.href}var Wc,sf=c(()=>{"use strict";"use client";Wc=a(I(),1);Rt();Ke();Ae();Ai();Bv();kI();II()});var Mi=c(()=>{"use strict";sf()});function ne(e,t,o,n){let r=!1,i=!1,s=n??Ue;return{reason:e,event:t??new Event("base-ui"),cancel(){r=!0},allowPropagation(){i=!0},get isCanceled(){return r},get isPropagationAllowed(){return i},trigger:o,...s}}function PI(e,t,o){let n=o??Ue;return{reason:e,event:t??new Event("base-ui"),...n}}var gt=c(()=>{"use strict";Nt()});var G={};Mt(G,{cancelOpen:()=>Lq,chipRemovePress:()=>bq,clearPress:()=>hq,closePress:()=>fq,closeWatcher:()=>Iq,decrementPress:()=>vq,disabled:()=>Fq,drag:()=>Mq,escapeKey:()=>kq,focusOut:()=>Eq,imperativeAction:()=>zq,incrementPress:()=>yq,initial:()=>Bq,inputBlur:()=>Rq,inputChange:()=>wq,inputClear:()=>Cq,inputPaste:()=>Sq,inputPress:()=>_q,itemPress:()=>mq,keyboard:()=>Tq,linkPress:()=>gq,listNavigation:()=>Pq,missing:()=>Hq,none:()=>cq,outsidePress:()=>uq,pointer:()=>Aq,popupClose:()=>Oq,scrub:()=>Dq,siblingOpen:()=>Vq,swipe:()=>Uq,trackPress:()=>xq,triggerFocus:()=>pq,triggerHover:()=>dq,triggerPress:()=>lq,wheel:()=>Nq,windowResize:()=>jq});var cq,lq,dq,pq,uq,mq,fq,gq,hq,bq,xq,yq,vq,wq,Cq,Rq,Sq,_q,Eq,kq,Iq,Pq,Tq,Aq,Mq,Nq,Dq,Oq,Lq,Vq,Fq,Hq,Bq,zq,Uq,jq,TI=c(()=>{"use strict";cq="none",lq="trigger-press",dq="trigger-hover",pq="trigger-focus",uq="outside-press",mq="item-press",fq="close-press",gq="link-press",hq="clear-press",bq="chip-remove-press",xq="track-press",yq="increment-press",vq="decrement-press",wq="input-change",Cq="input-clear",Rq="input-blur",Sq="input-paste",_q="input-press",Eq="focus-out",kq="escape-key",Iq="close-watcher",Pq="list-navigation",Tq="keyboard",Aq="pointer",Mq="drag",Nq="wheel",Dq="scrub",Oq="popup-close",Lq="cancel-open",Vq="sibling-open",Fq="disabled",Hq="missing",Bq="initial",zq="imperative-action",Uq="swipe",jq="window-resize"});var ct=c(()=>{"use strict";TI()});var AI,MI,NI=c(()=>{"use strict";"use client";AI=a(I(),1);Yr();Ee();Mi();gt();ct();MI=AI.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,...d}=t,p=Io(),u=p.useState("open"),{getButtonProps:m,buttonRef:g}=io({disabled:s,native:l}),h={disabled:s};function b(y){u&&p.setOpen(!1,ne(G.closePress,y.nativeEvent))}return ee("button",t,{state:h,ref:[o,g],props:[{onClick:b},d,m]})})});function cf(){let[,e]=af.useState({});return af.useCallback(()=>{e({})},[])}var af,Uv=c(()=>{"use strict";"use client";af=a(I(),1)});function Wq(e,t="mui"){let o=lf.useRef(void 0),n=cf(),r=e??o.current;return lf.useEffect(()=>{o.current==null&&(DI+=1,o.current=`${t}-${DI}`,e==null&&n())},[e,t,n]),r}function ys(e,t){if(OI!==void 0){let o=OI();return e??(t?`${t}-${o}`:o)}return Wq(e,t)}var lf,DI,OI,jd=c(()=>{"use strict";"use client";lf=a(I(),1);Vv();Uv();DI=0;OI=Ud.useId});function Dt(e){return ys(e,"base-ui")}var Rn=c(()=>{"use strict";"use client";jd()});var LI,VI,FI=c(()=>{"use strict";"use client";LI=a(I(),1);Yr();Ee();Rn();VI=LI.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Io(),p=Dt(s);return d.useSyncedValueWithCleanup("descriptionElementId",p),ee("p",t,{ref:o,props:[{id:p},l]})})});function Gc(e){HI.useEffect(e,wo)}var HI,df=c(()=>{"use strict";"use client";HI=a(I(),1);Nt()});function pt(){let e=nt(pn.create).current;return Gc(e.disposeEffect),e}var Wd,pn,Po=c(()=>{"use strict";"use client";Ho();df();Wd=0,pn=class e{static create(){return new e}currentId=Wd;start(t,o){this.clear(),this.currentId=setTimeout(()=>{this.currentId=Wd,o()},t)}isStarted(){return this.currentId!==Wd}clear=()=>{this.currentId!==Wd&&(clearTimeout(this.currentId),this.currentId=Wd)};disposeEffect=()=>this.clear}});function Gq(){return typeof navigator>"u"?{userAgent:"",platform:"",maxTouchPoints:0}:{userAgent:navigator.userAgent,platform:navigator.platform??"",maxTouchPoints:navigator.maxTouchPoints??0}}var $q,qq,BI,va,wa,pf=c(()=>{"use strict";({userAgent:$q,platform:qq,maxTouchPoints:BI}=Gq()),va=$q.toLowerCase(),wa=qq.toLowerCase()});var Gv={};Mt(Gv,{android:()=>UI,apple:()=>Wv,ios:()=>jv,linux:()=>Kq,mac:()=>jI,windows:()=>Yq});var jv,zI,UI,jI,Yq,Kq,Wv,$v=c(()=>{"use strict";pf();jv=/^i(os$|p)/.test(wa)||wa==="macintel"&&BI>1,zI="android",UI=wa===zI||va.includes(zI),jI=!jv&&wa.startsWith("mac"),Yq=wa.startsWith("win"),Kq=!UI&&/^(linux|chrome os)/.test(wa),Wv=jI||jv});var Yv={};Mt(Yv,{blink:()=>Zq,gecko:()=>Xq,webkit:()=>qv});var qv,Xq,Zq,WI=c(()=>{"use strict";pf();qv=typeof CSS<"u"&&!!CSS.supports?.("-webkit-backdrop-filter:none"),Xq=!qv&&va.includes("firefox"),Zq=!qv&&va.includes("chrom")});var Kv={};Mt(Kv,{voiceOver:()=>Qq});var Qq,GI=c(()=>{"use strict";$v();Qq=Wv});var Xv={};Mt(Xv,{jsdom:()=>Jq});var Jq,$I=c(()=>{"use strict";pf();Jq=/jsdom|happydom/.test(va)});var Zv={};Mt(Zv,{iOS:()=>eY});var eY,qI=c(()=>{"use strict";eY="@supports (-webkit-touch-callout: none)"});var rt={};Mt(rt,{engine:()=>Yv,env:()=>Xv,mediaQuery:()=>Zv,os:()=>Gv,screenReader:()=>Kv});var YI=c(()=>{"use strict";$v();WI();GI();$I();qI()});var Sn=c(()=>{"use strict";YI()});function ut(e){e.preventDefault(),e.stopPropagation()}function KI(e){return"nativeEvent"in e}function Xr(e){return e.pointerType===""&&e.isTrusted?!0:rt.os.android&&e.pointerType?e.type==="click"&&e.buttons===1:e.detail===0&&!e.pointerType}function $c(e){return rt.env.jsdom?!1:!rt.os.android&&e.width===0&&e.height===0||e.type==="pointerdown"&&e.width===1&&e.height===1&&e.pressure===0&&e.detail===0&&e.pointerType==="mouse"&&(rt.os.android||e.buttons===0)||e.width<1&&e.height<1&&e.pressure===0&&e.detail===0&&e.pointerType==="touch"}function Hn(e,t){let o=["mouse","pen"];return t||o.push("",void 0),o.includes(e)}function XI(e){let t=e.type;return t==="click"||t==="mousedown"||t==="keydown"||t==="keyup"}var Bn=c(()=>{"use strict";Sn()});function so(e){let t=e.activeElement;for(;t?.shadowRoot?.activeElement!=null;)t=t.shadowRoot.activeElement;return t}function ae(e,t){if(!e||!t)return!1;let o=t.getRootNode?.();if(e.contains(t))return!0;if(o&&Fn(o)){let n=t;for(;n;){if(e===n)return!0;n=n.parentNode||n.host}}return!1}function Zo(e,t){let o=e;for(;o;){if(Le(o)&&o.matches(t))return o;o=o.assignedSlot??o.parentNode??(Fn(o)?o.host:null)}return null}function qe(e){return"composedPath"in e?e.composedPath()[0]??e.target:e.target}var ZI=c(()=>{"use strict";Rt()});var Gd,Qv,Ni,Di,$d,qc,qd=c(()=>{"use strict";Gd="data-base-ui-focusable",Qv="input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])",Ni="ArrowLeft",Di="ArrowRight",$d="ArrowUp",qc="ArrowDown"});var iae,Yd,uf=c(()=>{"use strict";be();iae=$e.popupOpen,Yd="data-trigger-disabled"});function vs(e,t){if(!Le(e))return!1;let o=e;if(t.hasElement(o))return!o.hasAttribute(Yd);for(let[,n]of t.entries())if(ae(n,o))return!n.hasAttribute(Yd);return!1}function mf(e,t){if(t==null)return!1;if("composedPath"in e)return e.composedPath().includes(t);let o=e;return o.target!=null&&t.contains(o.target)}function QI(e){return e.matches("html,body")}function Oi(e){return We(e)&&e.matches(Qv)}function Kd(e){return Zo(e,`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${Qv}`)!=null}function Xd(e){return e?e.getAttribute("role")==="combobox"&&Oi(e):!1}function JI(e){if(!e||rt.env.jsdom)return!0;try{return e.matches(":focus-visible")}catch{return!0}}function Ca(e){return e?e.hasAttribute(Gd)?e:e.querySelector(`[${Gd}]`)||e:null}var To=c(()=>{"use strict";Rt();Sn();ZI();qd();uf()});function tY(e,t){return t!=null&&!Hn(t)?0:typeof e=="function"?e():e}function kr(e,t,o){let n=tY(e,o);return typeof n=="number"?n:n?.[t]}function ew(e){return typeof e=="function"?e():e}function ff(e,t){return t||e==="click"||e==="mousedown"}function e5(e){return e?.includes("mouse")&&e!=="mousedown"}var Zd=c(()=>{"use strict";Bn();To()});var C=Ct((fae,t5)=>{"use strict";t5.exports=window.ReactJSXRuntime});function oY(e,t){e.current=t.current}function tw(e){let{children:t,delay:o,timeoutMs:n=0}=e,r=un.useRef(o),i=un.useRef(o),s=un.useRef(null),l=un.useRef(null),d=pt();return U(()=>{if(i.current=o,!s.current){r.current=o;return}r.current={open:kr(r.current,"open"),close:kr(o,"close")}},[o,s,r,i]),(0,o5.jsx)(n5.Provider,{value:un.useMemo(()=>({hasProvider:!0,delayRef:r,initialDelayRef:i,currentIdRef:s,timeoutMs:n,currentContextRef:l,timeout:d}),[n,d]),children:t})}function ow(e,t={open:!1}){let{open:o}=t,n=e.useState("floatingId"),r=un.useContext(n5),{currentIdRef:i,delayRef:s,timeoutMs:l,initialDelayRef:d,currentContextRef:p,hasProvider:u,timeout:m}=r,[g,h]=un.useState(!1),b=un.useRef(o);return U(()=>{b.current=o},[o]),U(()=>{function y(){p.current?.setIsInstantPhase(!1),i.current=null,p.current=null,s.current=d.current,m.clear()}if(i.current&&!o&&i.current===n){if(h(!1),l){let f=n;return m.start(l,()=>{e.select("open")||i.current&&i.current!==f||y()}),()=>{(b.current||i.current!==f)&&m.clear()}}y()}},[o,n,i,s,l,d,p,m,e]),U(()=>{if(!o)return;let y=p.current,f=i.current;m.clear(),p.current={onOpenChange:e.setOpen,setIsInstantPhase:h},i.current=n,s.current={open:0,close:kr(d.current,"close")},f!==null&&f!==n?(h(!0),y?.setIsInstantPhase(!0),y?.onOpenChange(!1,ne(G.none))):(h(!1),y?.setIsInstantPhase(!1))},[o,n,e,i,s,d,p,m]),U(()=>()=>{if(i.current===n){if(p.current=null,!b.current)return;i.current=null,oY(s,d),m.clear()}},[p,i,s,n,d,m]),un.useMemo(()=>({activeIdRef:i,hasProvider:u,delayRef:s,isInstantPhase:g}),[i,u,s,g])}var un,o5,n5,r5=c(()=>{"use strict";"use client";un=a(I(),1);Po();Ae();Zd();gt();ct();o5=a(C(),1),n5=un.createContext({hasProvider:!1,timeoutMs:0,delayRef:{current:0},initialDelayRef:{current:0},timeout:new pn,currentIdRef:{current:null},currentContextRef:{current:null}})});function Ne(e,t,o,n){return e.addEventListener(t,o,n),()=>{e.removeEventListener(t,o,n)}}var Zr=c(()=>{"use strict"});function Qo(...e){return()=>{for(let t=0;t<e.length;t+=1){let o=e[t];o&&o()}}}var Ra=c(()=>{"use strict"});function ht(e){let t=nt(nY,e).current;return t.next=e,U(t.effect),t}function nY(e){let t={current:e,next:e,effect:()=>{t.current=t.next}};return t}var Li=c(()=>{"use strict";"use client";Ae();Ho()});function mn(){let e=nt(nr.create).current;return Gc(e.disposeEffect),e}var gf,Iae,nw,hf,nr,Qr=c(()=>{"use strict";"use client";Ho();df();gf=null,Iae=globalThis.requestAnimationFrame,nw=class{callbacks=[];callbacksCount=0;nextId=1;startId=1;isScheduled=!1;tick=t=>{this.isScheduled=!1;let o=this.callbacks,n=this.callbacksCount;if(this.callbacks=[],this.callbacksCount=0,this.startId=this.nextId,n>0)for(let r=0;r<o.length;r+=1)o[r]?.(t)};request(t){let o=this.nextId;return this.nextId+=1,this.callbacks.push(t),this.callbacksCount+=1,(!this.isScheduled||!1)&&(requestAnimationFrame(this.tick),this.isScheduled=!0),o}cancel(t){let o=t-this.startId;o<0||o>=this.callbacks.length||this.callbacks[o]!==null&&(this.callbacks[o]=null,this.callbacksCount-=1)}},hf=new nw,nr=class e{static create(){return new e}static request(t){return hf.request(t)}static cancel(t){return hf.cancel(t)}currentId=gf;request(t){this.cancel(),this.currentId=hf.request(()=>{this.currentId=gf,t()})}cancel=()=>{this.currentId!==gf&&(hf.cancel(this.currentId),this.currentId=gf)};disposeEffect=()=>this.cancel}});var i5,Yc,Kc,Qd=c(()=>{"use strict";i5={clipPath:"inset(50%)",overflow:"hidden",whiteSpace:"nowrap",border:0,padding:0,width:1,height:1,margin:-1},Yc={...i5,position:"fixed",margin:0,top:0,left:0},Kc={...i5,position:"absolute"}});var bf,s5,Xc,rw=c(()=>{"use strict";"use client";bf=a(I(),1);Ae();Sn();Qd();s5=a(C(),1),Xc=bf.forwardRef(function(t,o){let[n,r]=bf.useState();return U(()=>{rt.screenReader.voiceOver&&rt.engine.webkit&&r("button")},[]),(0,s5.jsx)("span",{...t,ref:o,style:Yc,"aria-hidden":n?void 0:!0,...{tabIndex:0,role:n},"data-base-ui-focus-guard":""})})});function yf(e,t,o){return Ir(e,ws(t,o))}function ei(e,t){return typeof e=="function"?e(t):e}function zo(e){return e.split("-")[0]}function zn(e){return e.split("-")[1]}function vf(e){return e==="x"?"y":"x"}function ep(e){return e==="y"?"height":"width"}function _n(e){let t=e[0];return t==="t"||t==="b"?"y":"x"}function tp(e){return vf(_n(e))}function l5(e,t,o){o===void 0&&(o=!1);let n=zn(e),r=tp(e),i=ep(r),s=r==="x"?n===(o?"end":"start")?"right":"left":n==="start"?"bottom":"top";return t.reference[i]>t.floating[i]&&(s=Jd(s)),[s,Jd(s)]}function d5(e){let t=Jd(e);return[xf(e),t,xf(t)]}function xf(e){return e.includes("start")?e.replace("start","end"):e.replace("end","start")}function aY(e,t,o){switch(e){case"top":case"bottom":return o?t?c5:a5:t?a5:c5;case"left":case"right":return t?iY:sY;default:return[]}}function p5(e,t,o,n){let r=zn(e),i=aY(zo(e),o==="start",n);return r&&(i=i.map(s=>s+"-"+r),t&&(i=i.concat(i.map(xf)))),i}function Jd(e){let t=zo(e);return rY[t]+e.slice(t.length)}function cY(e){var t,o,n,r;return{top:(t=e.top)!=null?t:0,right:(o=e.right)!=null?o:0,bottom:(n=e.bottom)!=null?n:0,left:(r=e.left)!=null?r:0}}function wf(e){return typeof e!="number"?cY(e):{top:e,right:e,bottom:e,left:e}}function Fi(e){let{x:t,y:o,width:n,height:r}=e;return{width:n,height:r,top:o,left:t,right:t+n,bottom:o+r,x:t,y:o}}var ws,Ir,Cs,Vi,Jr,rY,a5,c5,iY,sY,ti=c(()=>{"use strict";ws=Math.min,Ir=Math.max,Cs=Math.round,Vi=Math.floor,Jr=e=>({x:e,y:e}),rY={left:"right",right:"left",bottom:"top",top:"bottom"};a5=["left","right"],c5=["right","left"],iY=["top","bottom"],sY=["bottom","top"]});function Cf(e,t,o){return Math.floor(e/t)!==o}function Un(e,t){return t<0||t>=e.length}function Sa(e,t){return Uo(e.current,{disabledIndices:t})}function Zc(e,t){return Uo(e.current,{decrement:!0,startingIndex:e.current.length,disabledIndices:t})}function u5(e,t,o){let{decrement:n,loopFocus:r,allowEscape:i,disabledIndices:s,minIndex:l,maxIndex:d}=o,p=()=>Uo(e,{startingIndex:t,decrement:n,disabledIndices:s}),u,m=!1;if(!r)u=n?Math.max(l,p()):Math.min(d,p());else if(n?t<=l:t>=d){let g=n?-1:e.length;i&&t!==g?u=-1:(u=n?d:l,m=!0)}else u=p();return{index:Un(e,u)?-1:u,wrapped:m}}function Uo(e,{startingIndex:t=-1,decrement:o=!1,disabledIndices:n,amount:r=1}={}){let i=t;do i+=o?-r:r;while(i>=0&&i<=e.length-1&&Pr(e,i,n));return i}function m5(e,{event:t,orientation:o,loopFocus:n,onLoop:r,rtl:i,cols:s,disabledIndices:l,minIndex:d,maxIndex:p,prevIndex:u,stopEvent:m=!1}){let g=u,h;if(t.key===$d?h="up":t.key===qc&&(h="down"),h){let b=[],y=[],f=!1,v=0;{let M=null,T=-1;e.forEach((D,L)=>{if(D==null)return;v+=1;let k=Zo(D,'[role="row"]');k&&(f=!0),(k!==M||T===-1)&&(M=k,T+=1,b[T]=[]),b[T].push(L),y[L]=T})}let x=!1,S=0;if(f)for(let M of b){let T=M.length;T>S&&(S=T),T!==s&&(x=!0)}let w=x&&v<e.length,R=S||s,_=M=>{if(!x||u===-1)return;let T=y[u];if(T==null)return;let D=b[T].indexOf(u),L=M==="up"?-1:1;for(let k=T+L,A=0;A<b.length;A+=1,k+=L){if(k<0||k>=b.length){if(!n||w)return;if(k=k<0?b.length-1:0,r){let V=Math.min(D,b[k].length-1),Q=b[k][V]??b[k][0],z=r(t,u,Q);k=y[z]??k}}let O=b[k];for(let V=Math.min(D,O.length-1);V>=0;V-=1){let Q=O[V];if(!Pr(e,Q,l))return Q}}},E=M=>{if(!w||u===-1)return;let T=u%R,D=M==="up"?-R:R,L=p-p%R,k=Vi(p/R)+1;for(let A=u-T+D,O=0;O<k;O+=1,A+=D){if(A<0||A>p){if(!n)return;A=A<0?L:0}let V=Math.min(A+R-1,p);for(let Q=Math.min(A+T,V);Q>=A;Q-=1)if(!Pr(e,Q,l))return Q}};m&&ut(t);let P=_(h)??E(h);if(P!==void 0)g=P;else if(u===-1)g=h==="up"?p:d;else if(g=Uo(e,{startingIndex:u,amount:R,decrement:h==="up",disabledIndices:l}),n){if(h==="up"&&(u-R<d||g<0)){let M=u%R,T=p%R,D=p-(T-M);T===M?g=p:g=T>M?D:D-R,r&&(g=r(t,u,g))}h==="down"&&u+R>p&&(g=Uo(e,{startingIndex:u%R-R,amount:R,disabledIndices:l}),r&&(g=r(t,u,g)))}Un(e,g)&&(g=u)}if(o==="both"){let b=Vi(u/s);t.key===(i?Ni:Di)&&(m&&ut(t),u%s!==s-1?(g=Uo(e,{startingIndex:u,disabledIndices:l}),n&&Cf(g,s,b)&&(g=Uo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g)))):n&&(g=Uo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g))),Cf(g,s,b)&&(g=u)),t.key===(i?Di:Ni)&&(m&&ut(t),u%s!==0?(g=Uo(e,{startingIndex:u,decrement:!0,disabledIndices:l}),n&&Cf(g,s,b)&&(g=Uo(e,{startingIndex:u+(s-u%s),decrement:!0,disabledIndices:l}),r&&(g=r(t,u,g)))):n&&(g=Uo(e,{startingIndex:u+(s-u%s),decrement:!0,disabledIndices:l}),r&&(g=r(t,u,g))),Cf(g,s,b)&&(g=u));let y=Vi(p/s)===b;Un(e,g)&&(n&&y?(g=t.key===(i?Di:Ni)?p:Uo(e,{startingIndex:u-u%s-1,disabledIndices:l}),r&&(g=r(t,u,g))):g=u)}return g}function Pr(e,t,o){if(typeof o=="function"?o(t):o?.includes(t)??!1)return!0;let r=e[t];return r?!_a(r)||r.matches(":disabled")?!0:!o&&(r.hasAttribute("disabled")||r.getAttribute("aria-disabled")==="true"):!1}function lY(e){return e.visibility==="hidden"||e.visibility==="collapse"}function _a(e,t=e?ro(e):null){return!e||!e.isConnected||!t||lY(t)?!1:typeof e.checkVisibility=="function"?e.checkVisibility():t.display!=="none"&&t.display!=="contents"}var Ea=c(()=>{"use strict";ti();Rt();Bn();qd();To()});function pY(e){let t=e.assignedSlot;if(t)return t;if(e.parentElement)return e.parentElement;let o=e.getRootNode();return Fn(o)?o.host:null}function sw(e){for(let t of Array.from(e.children))if(no(t)==="summary")return t;return null}function uY(e,t){let o=sw(t);return!!o&&(e===o||ae(o,e))}function f5(e){let t=e?no(e):"";return e!=null&&e.matches(dY)&&(t!=="summary"||e.parentElement!=null&&no(e.parentElement)==="details"&&sw(e.parentElement)===e)&&(t!=="details"||sw(e)==null)&&(t!=="input"||e.type!=="hidden")}function g5(e){if(!f5(e)||!e.isConnected||e.matches(":disabled"))return!1;for(let t=e;t;t=pY(t)){let o=t!==e,n=no(t)==="slot";if(t.hasAttribute("inert")||o&&no(t)==="details"&&!t.open&&!uY(e,t)||t.hasAttribute("hidden")||!n&&!mY(t,o))return!1}return!0}function mY(e,t){let o=ro(e);return t?o.display!=="none":_a(e,o)}function h5(e){let t=e.tabIndex;if(t<0){let o=no(e);if(o==="details"||o==="audio"||o==="video"||We(e)&&e.isContentEditable)return 0}return t}function iw(e){if(no(e)!=="input")return null;let t=e;return t.type==="radio"&&t.name!==""?t:null}function fY(e,t){let o=iw(e);if(!o)return!0;let n=t.find(r=>{let i=iw(r);return i?.name===o.name&&i.form===o.form&&i.checked});return n?n===o:t.find(r=>{let i=iw(r);return i?.name===o.name&&i.form===o.form})===o}function b5(e){if(We(e)&&no(e)==="slot"){let t=e.assignedElements({flatten:!0});if(t.length>0)return t}return We(e)&&e.shadowRoot?Array.from(e.shadowRoot.children):Array.from(e.children)}function x5(e,t){b5(e).forEach(o=>{f5(o)&&t.push(o),x5(o,t)})}function y5(e,t,o){b5(e).forEach(n=>{We(n)&&n.matches(t)&&o.push(n),y5(n,t,o)})}function Rf(e){return g5(e)&&h5(e)>=0}function aw(e){let t=[];return x5(e,t),t.filter(g5)}function op(e){let t=aw(e);return t.filter(o=>h5(o)>=0&&fY(o,t))}function v5(e,t){let o=op(e),n=o.length;if(n===0)return;let r=so(Pe(e)),i=o.indexOf(r),s=i===-1?t===1?0:n-1:i+t;return o[s]}function Sf(e){return v5(Pe(e).body,1)||e}function _f(e){return v5(Pe(e).body,-1)||e}function ka(e,t){let o=t||e.currentTarget,n=e.relatedTarget;return!n||!ae(o,n)}function w5(e){op(e).forEach(o=>{o.dataset.tabindex=o.getAttribute("tabindex")||"",o.setAttribute("tabindex","-1")})}function cw(e){let t=[];y5(e,"[data-tabindex]",t),t.forEach(o=>{let n=o.dataset.tabindex;delete o.dataset.tabindex,n?o.setAttribute("tabindex",n):o.removeAttribute("tabindex")})}var dY,Ef=c(()=>{"use strict";Rt();mo();To();Ea();dY='a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable="false"]),audio[controls],video[controls]'});function rr(e,t,o=!0){return e.filter(r=>r.parentId===t).flatMap(r=>[...!o||r.context?.open?[r]:[],...rr(e,r.id,o)])}function lw(e,t){let o=[],n=e.find(r=>r.id===t)?.parentId;for(;n;){let r=e.find(i=>i.id===n);n=r?.parentId,r&&(o=o.concat(r))}return o}var Qc=c(()=>{"use strict"});function oi(e){return`data-base-ui-${e}`}var np=c(()=>{"use strict"});function Jc(e,t={}){let{preventScroll:o=!1,sync:n=!1,shouldFocus:r}=t;cancelAnimationFrame(kf);function i(){r&&!r()||e?.focus({preventScroll:o})}if(n)return i(),Oe;let s=requestAnimationFrame(i);return kf=s,()=>{kf===s&&(cancelAnimationFrame(s),kf=0)}}var kf,dw=c(()=>{"use strict";Nt();kf=0});function E5(e){return e?Fn(e)?e.host:E5(e.parentNode):null}function gY(e,t,o,{mark:n=!0}){let r=R5(t,e),i=n?_5(t,S5(r),new Set(r)):[],s=[],l=[];if(o){let d=R5(t,Array.from(t.querySelectorAll("[aria-live]"))),p=r.concat(d);_5(t,S5(p),new Set(p)).forEach(m=>{let g=m.getAttribute("aria-hidden"),h=g!==null&&g!=="false",b=(rp.get(m)||0)+1;rp.set(m,b),s.push(m),b===1&&h&&If.add(m),h||m.setAttribute("aria-hidden","true")})}return n&&i.forEach(d=>{let p=(ip.get(d)||0)+1;ip.set(d,p),l.push(d),p===1&&d.setAttribute(C5,"")}),pw+=1,()=>{s.forEach(d=>{let p=(rp.get(d)||0)-1;rp.set(d,p),p||(If.has(d)||d.removeAttribute("aria-hidden"),If.delete(d))}),n&&l.forEach(d=>{let p=(ip.get(d)||0)-1;ip.set(d,p),p||d.removeAttribute(C5)}),pw-=1,pw||(rp=new WeakMap,If=new WeakSet,ip=new WeakMap)}}function uw(e,t={}){let{ariaHidden:o=!1,mark:n=!0}=t,r=Pe(e[0]).body;return gY(e,r,o,{mark:n})}var C5,rp,If,ip,pw,R5,S5,_5,k5=c(()=>{"use strict";Rt();mo();C5="data-base-ui-inert",rp=new WeakMap,If=new WeakSet,ip=new WeakMap,pw=0;R5=(e,t)=>t.map(o=>{if(e.contains(o))return o;let n=E5(o);return e.contains(n)?n:null}).filter(o=>o!=null),S5=e=>{let t=new Set;return e.forEach(o=>{let n=o;for(;n&&!t.has(n);)t.add(n),n=n.parentNode}),t},_5=(e,t,o)=>{let n=[],r=i=>{!i||o.has(i)||Array.from(i.children).forEach(s=>{no(s)!=="script"&&(t.has(s)?r(s):n.push(s))})};return r(e),n}});var I5,Pf,hY,bY,ece,tce,Tf,P5,T5,Rs=c(()=>{"use strict";I5={style:{transition:"none"}},Pf="data-base-ui-click-trigger",hY="data-base-ui-swipe-ignore",bY="data-swipe-ignore",ece=`[${hY}]`,tce=`[${bY}]`,Tf={fallbackAxisSide:"none"},P5={fallbackAxisSide:"end"},T5={clipPath:"inset(50%)",position:"fixed",top:0,left:0}});function Af(e={}){let{ref:t,container:o,componentProps:n=Ue,elementProps:r}=e,i=ys(),l=fw()?.portalNode,[d,p]=Bt.useState(null),[u,m]=Bt.useState(null),g=W(f=>{f!==null&&m(f)}),h=Bt.useRef(null);U(()=>{if(o===null){h.current&&(h.current=null,m(null),p(null));return}let f=(o&&(Jm(o)?o:o.current))??l??document.body;if(f==null){h.current&&(h.current=null,m(null),p(null));return}h.current!==f&&(h.current=f,m(null),p(f))},[o,l]);let b=ee("div",n,{ref:[t,g],props:[{id:i,[xY]:""},r]}),y=d&&b?mw.createPortal(b,d):null;return{node:u,nodeId:Bt.isValidElement(b)?b.props.id:void 0,subtree:y}}var Bt,mw,Ia,A5,fw,xY,Pa,Mf=c(()=>{"use strict";"use client";Bt=a(I(),1),mw=a(or(),1);Rt();Zr();Ra();jd();Ae();Ke();Nt();rw();Ef();gt();ct();np();Ee();Rs();Ia=a(C(),1),A5=Bt.createContext(null),fw=()=>Bt.useContext(A5),xY=oi("portal");Pa=Bt.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,container:l,portalOwnerRole:d,...p}=t,{node:u,nodeId:m,subtree:g}=Af({container:l,ref:o,componentProps:t,elementProps:p}),h=Bt.useRef(null),b=Bt.useRef(null),y=Bt.useRef(null),f=Bt.useRef(null),[v,x]=Bt.useState(null),S=Bt.useRef(!1),w=v?.modal,R=v?.open,_=!!v&&!v.modal&&v.open&&!!u;Bt.useEffect(()=>{if(!u||w)return;function P(M){u&&M.relatedTarget&&ka(M)&&(M.type==="focusin"?S.current&&(cw(u),S.current=!1):(w5(u),S.current=!0))}return Qo(Ne(u,"focusin",P,!0),Ne(u,"focusout",P,!0))},[u,w]),U(()=>{!u||R!==!0||!S.current||(cw(u),S.current=!1)},[R,u]);let E=Bt.useMemo(()=>({beforeOutsideRef:h,afterOutsideRef:b,beforeInsideRef:y,afterInsideRef:f,portalNode:u,setFocusManagerState:x}),[u]);return(0,Ia.jsxs)(Bt.Fragment,{children:[g,(0,Ia.jsxs)(A5.Provider,{value:E,children:[_&&u&&(0,Ia.jsx)(Xc,{"data-type":"outside",ref:h,onFocus:P=>{if(ka(P,u))y.current?.focus();else{let M=v?v.domReference:null;_f(M)?.focus()}}}),_&&u&&(0,Ia.jsx)("span",{role:d,"aria-owns":m,style:T5}),u&&mw.createPortal(s,u),_&&u&&(0,Ia.jsx)(Xc,{"data-type":"outside",ref:b,onFocus:P=>{if(ka(P,u))f.current?.focus();else{let M=v?v.domReference:null;Sf(M)?.focus(),v?.closeOnFocusOut&&v?.onOpenChange(!1,ne(G.focusOut,P.nativeEvent))}}})]})]})})});function M5(){let e=new Map;return{emit(t,o){e.get(t)?.forEach(n=>n(o))},on(t,o){e.has(t)||e.set(t,new Set),e.get(t).add(o)},off(t,o){e.get(t)?.delete(o)}}}var N5=c(()=>{"use strict"});var Ta,yY,vY,wY,Ss,ir,Hi=c(()=>{"use strict";"use client";Ta=a(I(),1),yY=a(C(),1),vY=Ta.createContext(null),wY=Ta.createContext(null),Ss=()=>Ta.useContext(vY)?.id||null,ir=e=>{let t=Ta.useContext(wY);return e??t}});function Tr(e){return e==null?e:"current"in e?e.current:e}var gw=c(()=>{"use strict"});function CY(e,t){let o=et(qe(e));return e instanceof o.KeyboardEvent?"keyboard":e instanceof o.FocusEvent?t||"keyboard":"pointerType"in e?e.pointerType||(Xr(e)?"keyboard":t||"mouse"):"touches"in e?"touch":e instanceof o.MouseEvent?t||(e.detail===0?"keyboard":"mouse"):""}function hw(){_s=_s.filter(e=>e.deref()?.isConnected)}function O5(e){hw(),e&&no(e)!=="body"&&(_s.push(new WeakRef(e)),_s.length>D5&&(_s=_s.slice(-D5)))}function L5(){return hw(),_s[_s.length-1]?.deref()}function RY(e){return e?Rf(e)?e:op(e)[0]||e:null}function V5(e){if(e.hasAttribute("tabindex")&&!e.hasAttribute("data-tabindex")||!e.getAttribute("role")?.includes("dialog"))return;let o=aw(e).filter(r=>{let i=r.getAttribute("data-tabindex")||"";return Rf(r)||r.hasAttribute("data-tabindex")&&!i.startsWith("-")}),n=e.getAttribute("tabindex");o.length===0?n!=="0"&&(e.setAttribute("tabindex","0"),e.setAttribute("data-tabindex","0")):(n!=="-1"||e.hasAttribute("data-tabindex")&&e.getAttribute("data-tabindex")!=="-1")&&(e.setAttribute("tabindex","-1"),e.setAttribute("data-tabindex","-1"))}function Aa(e){let{context:t,children:o,disabled:n=!1,initialFocus:r=!0,returnFocus:i=!0,explicitReturnFocus:s,restoreFocus:l=!1,modal:d=!0,closeOnFocusOut:p=!0,openInteractionType:u="",nextFocusableElement:m,previousFocusableElement:g,beforeContentFocusGuardRef:h,externalTree:b,getInsideElements:y}=e,f=t.useState("open"),v=t.useState("domReferenceElement"),x=t.useState("floatingElement"),{events:S,dataRef:w}=t.context,R=W(()=>w.current.floatingContext?.nodeId),_=r===!1,E=Xd(v)&&_,P=ht(r),M=ht(i),T=ht(s),D=ht(u),L=ht(f),k=ir(b),A=fw(),O=jo.useRef(!1),V=jo.useRef(!1),Q=jo.useRef(!1),z=jo.useRef(null),F=jo.useRef(""),B=jo.useRef(""),X=jo.useRef(null),q=jo.useRef(null),oe=Xo(X,h,A?.beforeInsideRef),H=Xo(q,A?.afterInsideRef),Y=pt(),te=pt(),J=mn(),ye=A!=null,se=Ca(x),Ce=W((ce=se)=>ce?op(ce):[]),_e=W(()=>y?.().filter(ce=>ce!=null)??[]);jo.useEffect(()=>{if(n||!d)return;function ce(de){de.key==="Tab"&&ae(se,so(Pe(se)))&&Ce().length===0&&!E&&ut(de)}let xe=Pe(se);return Ne(xe,"keydown",ce)},[n,se,d,E,Ce]),jo.useEffect(()=>{if(n||!f)return;let ce=Pe(se);function xe(){Q.current=!1}function de(Ie){let le=qe(Ie),Me=_e(),$=ae(x,le)||ae(v,le)||ae(A?.portalNode,le)||Me.some(fe=>fe===le||ae(fe,le));Q.current=!$,B.current=Ie.pointerType||"keyboard",Zo(le,`[${Pf}]`)&&(V.current=!0,te.start(0,()=>{V.current=!1}))}function pe(){B.current="keyboard"}return Qo(Ne(ce,"pointerdown",de,!0),Ne(ce,"pointerup",xe,!0),Ne(ce,"pointercancel",xe,!0),Ne(ce,"keydown",pe,!0),xe)},[n,x,v,se,f,A,te,_e]),jo.useEffect(()=>{if(n||!p)return;let ce=Pe(se);function xe(){V.current=!0,te.start(0,()=>{V.current=!1})}function de(Me){let $=qe(Me);Rf($)&&(z.current=$)}function pe(Me){let $=Me.relatedTarget,fe=Me.currentTarget,Fe=qe(Me);d&&$==null&&Fe!=null&&ae(x,Fe)&&O5(Fe),queueMicrotask(()=>{let Ge=R(),j=t.context.triggerElements,Z=_e(),Re=$?.hasAttribute(oi("focus-guard"))&&[X.current,q.current,A?.beforeInsideRef.current,A?.afterInsideRef.current,A?.beforeOutsideRef.current,A?.afterOutsideRef.current,Tr(g),Tr(m)].includes($),re=!(ae(v,$)||ae(x,$)||ae($,x)||ae(A?.portalNode,$)||Z.some(he=>he===$||ae(he,$))||j.hasMatchingElement(he=>ae(he,$))||Re||k&&(rr(k.nodesRef.current,Ge).find(he=>ae(he.context?.elements.floating,$)||ae(he.context?.elements.domReference,$))||lw(k.nodesRef.current,Ge).find(he=>[he.context?.elements.floating,Ca(he.context?.elements.floating)].includes($)||he.context?.elements.domReference===$)));if(fe===v&&se&&V5(se),l&&fe!==v&&!_a(Fe)&&so(ce)===ce.body){if(We(se)&&(se.focus(),l==="popup")){J.request(()=>{se.focus()});return}let he=Ce(),dt=z.current,bt=(dt&&he.includes(dt)?dt:null)||he[he.length-1]||se;We(bt)&&bt.focus()}if(w.current.insideReactTree){w.current.insideReactTree=!1;return}(E||!d)&&$&&re&&!V.current&&(E||$!==L5())&&(O.current=!0,t.setOpen(!1,ne(G.focusOut,Me)))})}function Ie(){Q.current||(w.current.insideReactTree=!0,Y.start(0,()=>{w.current.insideReactTree=!1}))}let le=We(v)?v:null;if(!(!x&&!le))return Qo(le&&Ne(le,"focusout",pe),le&&Ne(le,"pointerdown",xe),x&&Ne(x,"focusin",de),x&&Ne(x,"focusout",pe),x&&A&&Ne(x,"focusout",Ie,!0))},[n,v,x,se,d,k,A,t,p,l,Ce,E,R,w,Y,te,J,m,g,_e]),jo.useEffect(()=>{if(n||!x||!f)return;let ce=Array.from(A?.portalNode?.querySelectorAll(`[${oi("portal")}]`)||[]),de=(k?lw(k.nodesRef.current,R()):[]).find(fe=>Xd(fe.context?.elements.domReference||null))?.context?.elements.domReference,Ie=[...[x,...ce,X.current,q.current,A?.beforeOutsideRef.current,A?.afterOutsideRef.current,..._e()],de,Tr(g),Tr(m),E?v:null].filter(fe=>fe!=null),le=uw(Ie,{ariaHidden:d||E,mark:!1}),Me=[x,...ce].filter(fe=>fe!=null),$=uw(Me);return()=>{$(),le()}},[f,n,v,x,d,A,E,k,R,m,g,_e]),U(()=>{if(!f||n||!We(se))return;F.current="",B.current="";let ce=Pe(se),xe=so(ce);queueMicrotask(()=>{let de=P.current,pe=typeof de=="function"?de(D.current||""):de;if(pe===void 0||pe===!1||ae(se,xe))return;let le=null,Me=()=>(le==null&&(le=Ce(se)),le[0]||se),$;pe===!0||pe===null?$=Me():$=Tr(pe),$=$||Me();let fe=ae(se,so(ce)),Fe=w.current.openEvent,Ge=Fe?.type==="mousedown"&&Xr(Fe);Jc($,{sync:Ge,preventScroll:$===se,shouldFocus(){if(!L.current)return!1;if(fe)return!0;let j=so(ce);return!(j!==$&&ae(se,j))}})})},[n,f,se,Ce,P,D,L,w]);let me=jo.useRef(null);U(()=>{if(n||!se){me.current=null;return}me.current&&(me.current.cancelled=!0,me.current=null);let ce=Pe(se),xe=so(ce),de=D.current==null;O5(xe);function pe(le){if(le.open||(F.current=CY(le.nativeEvent,B.current)),(le.reason===G.focusOut&&le.triggerElement?.hasAttribute(oi("focus-guard"))||le.reason===G.triggerHover&&le.nativeEvent.type==="mouseleave")&&(O.current=!0),le.reason===G.outsidePress)if(le.nested)O.current=!1;else if(Xr(le.nativeEvent)||$c(le.nativeEvent))O.current=!1;else{let Me=!1;Pe(se).createElement("div").focus({get preventScroll(){return Me=!0,!1}}),Me?O.current=!1:O.current=!0}}S.on("openchange",pe);function Ie(le){let Me=M.current,$=typeof Me=="function"?Me(le):Me;if($===void 0||$===!1)return null;$===null&&($=!0);let fe=v?.isConnected?v:null,Fe=xe?.isConnected&&no(xe)!=="body"?xe:null,Ge=de?Fe||fe:fe||Fe;return Ge||(Ge=L5()||null),typeof $=="boolean"?Ge:Tr($)||Ge||null}return()=>{S.off("openchange",pe);let le=so(ce),Me=_e(),$=ae(x,le)||Me.some(Z=>Z===le||ae(Z,le))||k&&rr(k.nodesRef.current,R(),!1).some(Z=>ae(Z.context?.elements.floating,le)),fe=M.current,Fe=F.current,Ge=Ie(Fe),j={cancelled:!1};me.current=j,queueMicrotask(()=>{me.current===j&&(me.current=null);let Z=RY(Ge),Re=T.current??typeof fe!="boolean";if(!j.cancelled&&fe&&!O.current&&We(Z)&&(!(!Re&&Z!==le&&le!==ce.body)||$)){let re={preventScroll:!0};Fe==="keyboard"&&(re.focusVisible=!0),Z.focus(re)}O.current=!1})}},[n,x,se,M,T,D,S,k,v,R,_e]),U(()=>{if(!rt.engine.webkit||f||!x)return;let ce=so(Pe(x));!We(ce)||!Oi(ce)||ae(x,ce)&&ce.blur()},[f,x]),U(()=>{if(!(n||!A))return A.setFocusManagerState({modal:d,closeOnFocusOut:p,open:f,onOpenChange:t.setOpen,domReference:v}),()=>{A.setFocusManagerState(null)}},[n,A,d,f,t,p,v]),U(()=>{if(!(n||!se))return V5(se),()=>{queueMicrotask(hw)}},[n,se]);let ve=!n&&(d?!E:!0)&&(ye||d);return(0,sp.jsxs)(jo.Fragment,{children:[ve&&(0,sp.jsx)(Xc,{"data-type":"inside",ref:oe,onFocus:ce=>{if(d){let xe=Ce();Jc(xe[xe.length-1])}else A?.portalNode&&(O.current=!1,ka(ce,A.portalNode)?Sf(v)?.focus():Tr(g??A.beforeOutsideRef)?.focus())}}),o,ve&&(0,sp.jsx)(Xc,{"data-type":"inside",ref:H,onFocus:ce=>{d?Jc(Ce()[0]):A?.portalNode&&(p&&(O.current=!0),ka(ce,A.portalNode)?_f(v)?.focus():Tr(m??A.afterOutsideRef)?.focus())}})]})}var jo,sp,D5,_s,F5=c(()=>{"use strict";"use client";jo=a(I(),1);Rt();Zr();Ra();hs();Li();Ke();Ae();Po();Sn();Qr();mo();rw();To();Bn();Ef();Qc();Ea();gt();ct();np();dw();k5();Mf();Hi();Rs();gw();sp=a(C(),1);D5=20,_s=[]});function Bi(e,t={}){let{enabled:o=!0,event:n="click",toggle:r=!0,ignoreMouse:i=!1,stickIfOpen:s=!0,touchOpenDelay:l=0,reason:d=G.triggerPress}=t,p=e.context.dataRef,u=ap.useRef(void 0),m=mn(),g=pt(),h=ap.useMemo(()=>{function b(f,v,x,S){let w=ne(d,v,x);f&&S==="touch"&&l>0?g.start(l,()=>{e.setOpen(!0,w)}):e.setOpen(f,w)}function y(f,v,x){let S=p.current.openEvent,w=e.select("domReferenceElement")!==v;return f&&w||!f||!r?!0:S&&(typeof s=="function"?s():s)?!x(S.type):!1}return{onPointerDown(f){u.current=Hn(f.pointerType,!0)&&$c(f.nativeEvent)?"virtual":f.pointerType},onMouseDown(f){let v=u.current,x=f.nativeEvent,S=e.select("open");if(f.button!==0||n==="click"||Hn(v,!0)&&i)return;let w=y(S,f.currentTarget,P=>P==="click"||P==="mousedown"),R=qe(x),_=Oi(R);if(_||v==="virtual"){b(w,x,_?R:f.currentTarget,v);return}let E=f.currentTarget;m.request(()=>{b(w,x,E,v)})},onClick(f){if(n==="mousedown-only")return;let v=u.current;if(n==="mousedown"&&v){u.current=void 0;return}if(Hn(v,!0)&&i)return;let x=e.select("open"),S=y(x,f.currentTarget,w=>w==="click"||w==="mousedown"||w==="keydown"||w==="keyup");b(S,f.nativeEvent,f.currentTarget,v)},onKeyDown(){u.current=void 0}}},[p,n,i,d,e,s,r,m,g,l]);return ap.useMemo(()=>o?{reference:h}:Ue,[o,h])}var ap,H5=c(()=>{"use strict";"use client";ap=a(I(),1);Qr();Po();Nt();To();Bn();gt();ct()});function SY(e,t){let o=null,n=null,r=!1;return{contextElement:e||void 0,getBoundingClientRect(){let i=e?.getBoundingClientRect()||{width:0,height:0,x:0,y:0},s=t.axis==="x"||t.axis==="both",l=t.axis==="y"||t.axis==="both",d=["mouseenter","mousemove"].includes(t.dataRef.current.openEvent?.type||"")&&t.pointerType!=="touch",p=t.axis==="y"?i.width:0,u=t.axis==="x"?i.height:0,m=i.x,g=i.y;return o==null&&t.x&&s&&(o=i.x-t.x),n==null&&t.y&&l&&(n=i.y-t.y),m-=o||0,g-=n||0,(!r||d)&&(m=s&&t.x!=null?t.x:m,g=l&&t.y!=null?t.y:g),r=!0,{width:p,height:u,x:m,y:g,top:g,right:m+p,bottom:g+u,left:m}}}}function B5(e){return e!=null&&e.clientX!=null}function bw(e,t={}){let{enabled:o=!0,axis:n="both"}=t,r=e.useState("open"),i=e.useState("floatingElement"),s=e.useState("domReferenceElement"),l=e.context.dataRef,d=En.useRef(!1),p=En.useRef(null),[u,m]=En.useState(),[g,h]=En.useState([]),b=W(S=>{e.set("positionReference",S)}),y=W((S,w,R)=>{d.current||l.current.openEvent&&!B5(l.current.openEvent)||e.set("positionReference",SY(R??s,{x:S,y:w,axis:n,dataRef:l,pointerType:u}))}),f=W(S=>{r?p.current||(y(S.clientX,S.clientY,S.currentTarget),h([])):y(S.clientX,S.clientY,S.currentTarget)}),v=Hn(u)?i:r;En.useEffect(()=>{if(!o){b(s);return}if(!v)return;function S(){p.current?.(),p.current=null}let w=et(i);function R(_){let E=qe(_);ae(i,E)?S():y(_.clientX,_.clientY)}return!l.current.openEvent||B5(l.current.openEvent)?p.current=Ne(w,"mousemove",R):b(s),S},[v,o,i,l,s,e,y,b,g]),En.useEffect(()=>()=>{e.set("positionReference",null)},[e]),En.useEffect(()=>{o&&!i&&(d.current=!1)},[o,i]),En.useEffect(()=>{!o&&r&&(d.current=!0)},[o,r]);let x=En.useMemo(()=>{function S(w){m(w.pointerType)}return{onPointerDown:S,onPointerEnter:S,onMouseMove:f,onMouseEnter:f}},[f]);return En.useMemo(()=>o?{reference:x,trigger:x}:{},[o,x])}var En,z5=c(()=>{"use strict";"use client";En=a(I(),1);Zr();Ke();Rt();To();Bn()});function _Y(){return!1}function EY(e){return{escapeKey:typeof e=="boolean"?e:e?.escapeKey??!1,outsidePress:typeof e=="boolean"?e:e?.outsidePress??!0}}function zi(e,t={}){let{enabled:o=!0,escapeKey:n=!0,outsidePress:r=!0,outsidePressEvent:i="sloppy",referencePress:s=_Y,bubbles:l,externalTree:d}=t,p=e.useState("open"),u=e.useState("floatingElement"),{dataRef:m,events:g}=e.context,h=ir(d),b=W(typeof r=="function"?r:()=>!1),y=typeof r=="function"?b:r,f=y!==!1,v=W(()=>i),{escapeKey:x,outsidePress:S}=EY(l),w=Jo.useRef(!1),R=Jo.useRef(!1),_=Jo.useRef(!1),E=Jo.useRef(!1),P=Jo.useRef(!1),M=Jo.useRef(""),T=Jo.useRef(null),D=pt(),L=pt(),k=pt(),A=W(()=>{L.clear(),m.current.insideReactTree=!1}),O=W(H=>{let Y=m.current.floatingContext?.nodeId;return(h?rr(h.nodesRef.current,Y):[]).some(J=>J.context?.open&&!J.context.dataRef.current[H])}),V=W(H=>mf(H,e.select("floatingElement"))||mf(H,e.select("domReferenceElement"))),Q=W(H=>{s()&&e.setOpen(!1,ne(G.triggerPress,H.nativeEvent))}),z=W(H=>{if(!p||!o||!n||H.key!=="Escape")return;let Y=KI(H)?H.nativeEvent:H;if(P.current||Y.isComposing||!x&&O("__escapeKeyBubbles"))return;let te=ne(G.escapeKey,Y);e.setOpen(!1,te),te.isCanceled||H.preventDefault(),!x&&!te.isPropagationAllowed&&H.stopPropagation()}),F=W(()=>{m.current.insideReactTree=!0,L.start(0,A)}),B=W(H=>{if(!p||!o||H.button!==0)return;let Y=qe(H.nativeEvent);ae(e.select("floatingElement"),Y)&&(w.current||(w.current=!0,R.current=!1))}),X=W(H=>{!p||!o||(H.defaultPrevented||H.nativeEvent.defaultPrevented)&&w.current&&(R.current=!0)});Jo.useEffect(()=>{function H(Y){Y.open||(E.current=!1)}return g.on("openchange",H),()=>{g.off("openchange",H)}},[g]),Jo.useEffect(()=>A,[A]),Jo.useEffect(()=>{if(!p||!o)return p||(E.current=!1,P.current=!1,M.current="",T.current=null),A;m.current.__escapeKeyBubbles=x,m.current.__outsidePressBubbles=S;let H=new pn,Y=Pe(u);function te(){k.clear(),P.current=!0}function J(){P.current=!0,k.start(rt.engine.webkit?5:0,()=>{P.current=!1})}function ye(){_.current=!0,H.start(0,()=>{_.current=!1})}function se(){w.current=!1,R.current=!1}function Ce(){let j=M.current,Z=j==="pen"||!j?"mouse":j,Re=v(),re=typeof Re=="function"?Re():Re;return typeof re=="string"?re:re[Z]}function _e(j){let Z=Ce();return Z==="intentional"&&j.type!=="click"||Z==="sloppy"&&j.type==="click"}function me(j){let Z=m.current.floatingContext?.nodeId,Re=h&&rr(h.nodesRef.current,Z).some(re=>mf(j,re.context?.elements.floating));return V(j)||Re}function ve(j){if(_e(j)){j.type!=="click"&&!V(j)&&(H.clear(),_.current=!1),A();return}if(m.current.insideReactTree){A();return}let Z=qe(j),Re=`[${oi("inert")}]`,re=Le(Z)?Z.getRootNode():null,he=Array.from((Fn(re)?re:Pe(e.select("floatingElement"))).querySelectorAll(Re)),dt=e.context.triggerElements;if(Z&&(dt.hasElement(Z)||dt.hasMatchingElement(ot=>ae(ot,Z))))return;let bt=Le(Z)?Z:null;for(;bt&&!Er(bt);){let ot=Sr(bt);if(Er(ot)||!Le(ot))break;bt=ot}if(!(he.length&&Le(Z)&&!QI(Z)&&!ae(Z,e.select("floatingElement"))&&he.every(ot=>!ae(bt,ot)))){if(We(Z)&&!("touches"in j)){let ot=Er(Z),at=ro(Z),sn=/auto|scroll/,Gr=ot||sn.test(at.overflowX),tr=ot||sn.test(at.overflowY),Ko=Gr&&Z.clientWidth>0&&Z.scrollWidth>Z.clientWidth,wn=tr&&Z.clientHeight>0&&Z.scrollHeight>Z.clientHeight,an=at.direction==="rtl",cn=wn&&(an?j.offsetX<=Z.offsetWidth-Z.clientWidth:j.offsetX>Z.clientWidth),Pt=Ko&&j.offsetY>Z.clientHeight;if(cn||Pt)return}if(!me(j)){if(Ce()==="intentional"){if(j.detail!==0&&!Xr(j)&&!E.current)return;if(_.current){H.clear(),_.current=!1;return}}typeof y=="function"&&!y(j)||O("__outsidePressBubbles")||(e.setOpen(!1,ne(G.outsidePress,j)),A())}}}function ce(j){Ce()!=="sloppy"||j.pointerType==="touch"||!e.select("open")||!o||V(j)||ve(j)}function xe(j){if(Ce()!=="sloppy"||!e.select("open")||!o||V(j))return;let Z=j.touches[0];Z&&(T.current={startTime:Date.now(),startX:Z.clientX,startY:Z.clientY,dismissOnTouchEnd:!1,dismissOnMouseDown:!0},D.start(1e3,()=>{T.current&&(T.current.dismissOnTouchEnd=!1,T.current.dismissOnMouseDown=!1)}))}function de(j,Z){let Re=qe(j);if(!Re)return;let re=Ne(Re,j.type,()=>{Z(j),re()})}function pe(j){M.current="touch",de(j,xe)}function Ie(j){D.clear(),j.type==="pointerdown"&&(j.button===0&&(E.current=!0),M.current=j.pointerType),!(j.type==="mousedown"&&T.current&&!T.current.dismissOnMouseDown)&&de(j,Z=>{Z.type==="pointerdown"?ce(Z):ve(Z)})}function le(j){if(j.type==="pointercancel"&&(E.current=!1),!w.current)return;let Z=R.current;if(se(),Ce()==="intentional"){if(j.type==="pointercancel"){Z&&ye();return}if(!me(j)){if(Z){ye();return}typeof y=="function"&&!y(j)||(H.clear(),_.current=!0,A())}}}function Me(j){if(Ce()!=="sloppy"||!T.current||V(j))return;let Z=j.touches[0];if(!Z)return;let Re=Math.abs(Z.clientX-T.current.startX),re=Math.abs(Z.clientY-T.current.startY),he=Math.sqrt(Re*Re+re*re);he>5&&(T.current.dismissOnTouchEnd=!0),he>10&&(ve(j),D.clear(),T.current=null)}function $(j){de(j,Me)}function fe(j){Ce()!=="sloppy"||!T.current||V(j)||(T.current.dismissOnTouchEnd&&ve(j),D.clear(),T.current=null)}function Fe(j){de(j,fe)}let Ge=Qo(n&&Qo(Ne(Y,"keydown",z),Ne(Y,"compositionstart",te),Ne(Y,"compositionend",J)),f&&Qo(Ne(Y,"click",Ie,!0),Ne(Y,"pointerdown",Ie,!0),Ne(Y,"pointerup",le,!0),Ne(Y,"pointercancel",le,!0),Ne(Y,"mousedown",Ie,!0),Ne(Y,"mouseup",le,!0),Ne(Y,"touchstart",pe,{capture:!0,passive:!0}),Ne(Y,"touchmove",$,{capture:!0,passive:!0}),Ne(Y,"touchend",Fe,{capture:!0,passive:!0})));return()=>{Ge(),H.clear(),se(),_.current=!1}},[m,u,n,f,y,p,o,x,S,z,A,v,O,V,h,e,D,k]);let q=Jo.useMemo(()=>({onKeyDown:z,onPointerDown:Q,onClick:Q}),[z,Q]),oe=Jo.useMemo(()=>({onKeyDown:z,onPointerDown:X,onMouseDown:X,onClickCapture:F,onMouseDownCapture(H){F(),B(H)},onPointerDownCapture(H){F(),B(H)},onMouseUpCapture:F,onTouchEndCapture:F,onTouchMoveCapture:F}),[z,F,B,X]);return Jo.useMemo(()=>o?{reference:q,floating:oe,trigger:q}:{},[o,q,oe])}var Jo,U5=c(()=>{"use strict";"use client";Jo=a(I(),1);Zr();Ra();mo();Ke();Po();Rt();Sn();Hi();gt();ct();np();To();Bn();Qc()});var j5=c(()=>{"use strict"});var el,Nf=c(()=>{"use strict";Ht();gt();ct();el=class{attachedStores=[];attachedStoreValue=null;storeListeners=new Set;constructor(t,o,n=!0){this.fallbackStore=t,this.componentName=o,this.throwOnMissingTrigger=n}get attachedStore(){return this.attachedStoreValue}get store(){return this.attachedStoreValue??this.fallbackStore}get serverStore(){return this.fallbackStore}subscribeStore(t){return this.storeListeners.add(t),()=>{this.storeListeners.delete(t)}}attachStore(t){return this.attachedStores.push(t),this.setActiveStore(t),()=>{let o=this.attachedStores.lastIndexOf(t);o!==-1&&this.attachedStores.splice(o,1),this.setActiveStore(this.attachedStores[this.attachedStores.length-1]??null)}}setActiveStore(t){this.attachedStoreValue!==t&&(this.attachedStoreValue=t,this.storeListeners.forEach(o=>{o()}))}openByTrigger(t){let o=this.attachedStore;if(o===null)return;let n;if(t){for(let r=this.attachedStores.length-1;r>=0&&!n;r-=1)n=this.attachedStores[r].context.triggerElements.getById(t);n??=this.fallbackStore.context.triggerElements.getById(t)}if(t&&!n&&this.throwOnMissingTrigger)throw new Error(Te(99,this.componentName,t,this.componentName));o.setOpen(!0,ne(G.imperativeAction,void 0,n))}closePopup(){let t=this.attachedStore;t!==null&&t.setOpen(!1,ne(G.imperativeAction))}}});function W5(e){let{popupStore:t,treatPopupAsFloatingElement:o=!1,floatingRootContext:n,floatingId:r,nested:i,onOpenChange:s}=e,l=t.useState("open"),d=t.useState("activeTriggerElement"),p=t.useState(o?"popupElement":"positionerElement"),u=s;return t.useSyncedValue("floatingId",r),U(()=>{let m={open:l,floatingId:r,referenceElement:d,floatingElement:p};Le(d)&&(m.domReferenceElement=d),n.state.positionReference===n.state.referenceElement&&(m.positionReference=d),n.update(m)},[l,r,d,p,n]),n.context.onOpenChange=u,n.context.nested=i,n}var G5=c(()=>{"use strict";"use client";Ae();Rt()});function sr(e,t=!1,o=!1,n=!1){let[r,i]=xw.useState(e&&t?"idle":void 0),[s,l]=xw.useState(e&&!n);return e&&!s&&(l(!0),i("starting")),!e&&s&&r!=="ending"&&!o&&i("ending"),!e&&!s&&r==="ending"&&i(void 0),U(()=>{if(!e&&s&&r!=="ending"&&o){let d=nr.request(()=>{i("ending")});return()=>{nr.cancel(d)}}},[e,s,r,o]),U(()=>{if(!e||t||r===void 0)return;let d=nr.request(()=>{i(void 0)});return()=>{nr.cancel(d)}},[t,e,r]),U(()=>{if(!e||!t)return;e&&s&&r!=="idle"&&i("starting");let d=nr.request(()=>{i("idle")});return()=>{nr.cancel(d)}},[t,e,s,r]),{mounted:s,setMounted:l,transitionStatus:r}}var xw,Ma=c(()=>{"use strict";"use client";xw=a(I(),1);Ae();Qr()});function yw(e,t){return e.getAnimations(t).filter(o=>{let n=o.effect?.getTiming();return n?.duration!==1/0&&n?.iterations!==1/0})}var $5=c(()=>{"use strict"});function kY(e){if(!Df){let t=[];Df=t,queueMicrotask(()=>{Df=null,vw.flushSync(()=>{for(let o of t)o()})})}Df.push(e)}function tl(e,t=!1,o=!1){let n=mn();return W((r,i=null)=>{n.cancel();let s=Tr(e);if(s==null)return;let l=s,d=()=>{if(!o){vw.flushSync(r);return}kY(()=>{i?.aborted||r()})};if(typeof l.getAnimations!="function"||globalThis.BASE_UI_ANIMATIONS_DISABLED){r();return}function p(){Promise.all(yw(l).map(u=>u.finished.then(Oe))).then(()=>{i?.aborted||d()},()=>{if(i?.aborted)return;if(yw(l).some(m=>m.pending||m.playState!=="finished")){p();return}d()})}if(t){let u=ba;if(!l.hasAttribute(u)){n.request(p);return}let m=new MutationObserver(()=>{l.hasAttribute(u)||(m.disconnect(),p())});m.observe(l,{attributes:!0,attributeFilter:[u]}),i?.addEventListener("abort",()=>m.disconnect(),{once:!0});return}n.request(p)})}var vw,Df,Of=c(()=>{"use strict";"use client";vw=a(or(),1);Qr();Ke();Nt();gw();$5();Km();Df=null});function Ao(e){let{enabled:t=!0,open:o,ref:n,batch:r=!1,onComplete:i}=e,s=W(i),l=tl(n,o,r);q5.useEffect(()=>{if(!t)return;let d=new AbortController;return l(s,d.signal),()=>{d.abort()}},[t,o,s,l])}var q5,ni=c(()=>{"use strict";"use client";q5=a(I(),1);Ke();Of()});function ol(e){let{open:t,ref:o,preventUnmountOnClose:n,setPreventUnmountOnClose:r,onUnmount:i,animateInitialOpen:s}=e,l=W(r),{mounted:d,setMounted:p,transitionStatus:u}=sr(t,!1,!1,s),m=t?!1:n;U(()=>{t&&l(!1)},[t,l]);let g=ww.useRef(d),h=ww.useRef(!1),b=cf(),y=()=>{g.current=!1,p(!1),i()};U(()=>{g.current=d,h.current&&(h.current=!1,!t&&d&&y())});let f=W(()=>{if(g.current){if(t){h.current=!0,b();return}y()}});return Ao({enabled:d&&!t&&!m,open:t,ref:o,onComplete(){t||f()}}),{mounted:d,transitionStatus:u,preventUnmountingOnClose:m,forceUnmount:f}}var ww,Lf=c(()=>{"use strict";"use client";ww=a(I(),1);Ke();Ae();Uv();Ma();ni()});function X5(e){return t=>t==="touch"?e.current:!0}function Vf(e,t=!1){let o=ys(),n=Ss()!=null,r=nt(()=>e(o,n)).current;return W5({popupStore:r,treatPopupAsFloatingElement:t,floatingRootContext:r.state.floatingRootContext,floatingId:o,nested:n,onOpenChange:r.setOpen}),r}function Ff({handle:e,store:t}){return U(()=>e.attachStore(t),[e,t]),null}function Y5(e){let t=e.context.triggerElements.size;e.select("open")&&e.state.triggerCount!==t&&e.set("triggerCount",t)}function IY(e,t){let o=Cw.useRef(null);return W(n=>{let r=o.current;if(r!==null){if(r.element===n&&r.store===t&&r.id===e)return;o.current=null;let i=r.store;i.context.triggerElements.getById(r.id)===r.element&&(i.context.triggerElements.delete(r.id),Y5(i))}n!==null&&e!==void 0&&(o.current={store:t,id:e,element:n},t.context.triggerElements.add(e,n),Y5(t))})}function Rw(e,t,o,n=!1){let r=e.preventUnmountingOnClose;t?r=!1:n&&(r=!0);let i=o?.id??null,s=e.activeTriggerId,l=e.activeTriggerElement;return(i||t)&&(s=i,l=o??null),{open:t,preventUnmountingOnClose:r,activeTriggerId:s,activeTriggerElement:l,openedWithoutTrigger:t?o==null:e.openedWithoutTrigger}}function cp(e){let t=!1;return e.preventUnmountOnClose=()=>{t=!0},()=>t}function Z5(e,t,o,n={}){let r=o.reason,i=r===G.triggerHover,s=t&&r===G.triggerFocus,l=!t&&(r===G.triggerPress||r===G.escapeKey),d=cp(o);if(e.context.onOpenChange?.(t,o),o.isCanceled)return;n.onBeforeDispatch?.(),e.state.floatingRootContext.dispatchOpenChange(t,o);let p=()=>{let u=Rw(e.state,t,o.trigger,d()),m={...n.extraState,...u};s?m.instantType="focus":l?m.instantType="dismiss":i&&(m.instantType=void 0),e.update(m)};i?K5.flushSync(p):p()}function Hf(e,t,o,n){let r=o.useState("isMountedByTrigger",e),i=IY(e,o),s=W(d=>{let p=o.select("open"),u=o.select("activeTriggerId");if(u===e){let m={activeTriggerElement:d,...p?n:null};o.update(m);return}if(u==null&&p&&!o.state.openedWithoutTrigger){let m={activeTriggerId:e??null,activeTriggerElement:d,...n};o.update(m)}}),l=W(d=>{i(d),d&&s(d)});return U(()=>(l(t.current),()=>l(null)),[l,t,o,e]),U(()=>{if(r){let d={activeTriggerElement:t.current,...n};o.update(d)}},[r,o,t,...Object.values(n)]),{registerTrigger:l,isMountedByThisTrigger:r}}function Bf(e,t={}){let{closeOnActiveTriggerUnmount:o=!1}=t,n=Cw.useRef(null),r=e.useState("open"),i=e.useState("triggerCount"),s=e.useState("activeTriggerId"),l=e.useState("activeTriggerElement");U(()=>{if(!r){n.current=null,e.state.triggerCount!==0&&e.set("triggerCount",0),e.state.openedWithoutTrigger&&e.set("openedWithoutTrigger",!1);return}let d=e.context.triggerElements.size,p={};e.state.triggerCount!==d&&(p.triggerCount=d);let u=e.select("activeTriggerId"),m=null;if(u){let g=e.context.triggerElements.getById(u);if(g)n.current=u,g!==e.state.activeTriggerElement&&(p.activeTriggerElement=g);else{for(let[h,b]of e.context.triggerElements.entries())if(b===e.state.activeTriggerElement){p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h;break}p.activeTriggerId===void 0&&(n.current===u?m=u:n.current=null)}}else n.current=null;if(!m&&!u&&!e.state.openedWithoutTrigger&&d===1){let g=e.context.triggerElements.entries().next();if(!g.done){let[h,b]=g.value;p.activeTriggerId=h,p.activeTriggerElement=b,n.current=h}}(p.triggerCount!==void 0||p.activeTriggerId!==void 0||p.activeTriggerElement!==void 0)&&e.update(p),m&&o&&queueMicrotask(()=>{if(e.select("open")&&e.select("activeTriggerId")===m&&!e.context.triggerElements.getById(m)){let g=ne(G.none);e.setOpen(!1,g),g.isCanceled||e.update({activeTriggerId:null,activeTriggerElement:null})}})},[r,e,i,s,l,o])}function zf(e,t,o,n){let{mounted:r,transitionStatus:i,forceUnmount:s}=ol({open:e,ref:t.context.popupRef,preventUnmountOnClose:t.useState("preventUnmountingOnClose"),setPreventUnmountOnClose:l=>t.set("preventUnmountingOnClose",l),animateInitialOpen:n,onUnmount(){t.update({activeTriggerId:null,activeTriggerElement:null,mounted:!1,preventUnmountingOnClose:!1}),o?.(),t.context.onOpenChangeComplete?.(!1)}});return nt(()=>(t.set("mounted",r),null)),t.useSyncedValues({mounted:r,transitionStatus:i}),{forceUnmount:s,transitionStatus:i}}function Uf(e,t){e.useSyncedValues(t),U(()=>()=>{e.update({activeTriggerProps:Ue,inactiveTriggerProps:Ue,popupProps:Ue})},[e])}function Q5(e,t){U(()=>{!t&&e.state.openMethod!==null&&e.set("openMethod",null)},[t,e]),U(()=>()=>{e.state.openMethod!==null&&e.set("openMethod",null)},[e])}var Cw,K5,Es,jf=c(()=>{"use strict";"use client";Cw=a(I(),1),K5=a(or(),1);Nt();jd();Ke();Ae();Ho();qd();Hi();G5();Lf();gt();ct();Es={tabIndex:-1,[Gd]:""}});var ri,J5=c(()=>{"use strict";ri=class{idMap=new Map;add(t,o){this.idMap.set(t,o)}delete(t){this.idMap.delete(t)}hasElement(t){for(let o of this.idMap.values())if(o===t)return!0;return!1}hasMatchingElement(t){for(let o of this.idMap.values())if(t(o))return!0;return!1}getById(t){return this.idMap.get(t)}entries(){return this.idMap.entries()}elements(){return this.idMap.values()}get size(){return this.idMap.size}}});var eP=c(()=>{"use strict"});function lp(){return{s:AY,v:void 0,o:null,p:null}}function MY(e){return e instanceof oP?e.deref():e}function NY(e,t={}){let o=lp(),{resultEqualityCheck:n,maxSize:r}=t,i=r!==void 0;if(i&&(!Number.isInteger(r)||r<1))throw new TypeError(`maxSize must be a positive integer, received: ${r}`);let s=null,l=0,d,p=0,u=!1;function m(){l>=r&&(s=o,o=lp(),l=0)}function g(){let h=o,{length:b}=arguments;for(let v=0,x=b;v<x;v++){let S=arguments[v];if(typeof S=="function"||typeof S=="object"&&S!==null){let w=h.o;w===null&&(h.o=w=new WeakMap);let R=w.get(S);R===void 0?(h=lp(),w.set(S,h)):h=R}else{let w=h.p;w===null&&(h.p=w=new Map);let R=w.get(S);R===void 0?(h=lp(),w.set(S,h),l++):h=R}}if(h.s===Wf)return h.v;if(s!==null){let v=s;for(let x=0,S=b;x<S;x++){let w=arguments[x],R;if(typeof w=="function"||typeof w=="object"&&w!==null){let _=v.o;R=_!==null?_.get(w):void 0}else{let _=v.p;R=_!==null?_.get(w):void 0}if(R===void 0){v=null;break}v=R}if(v!==null&&v.s===Wf){let x=h;return x.s=Wf,x.v=v.v,m(),v.v}}let y=h,f=e.apply(null,arguments);if(p++,n){let v=MY(d);v!=null&&n(v,f)&&(f=v,p!==0&&p--),d=typeof f=="object"&&f!==null||typeof f=="function"?new oP(f):f}return y.s=Wf,y.v=f,i&&m(),f}return g.clearCache=()=>{o=lp(),s=null,l=0,g.resetResultsCount()},g.resultsCount=()=>p,g.resetResultsCount=()=>{p=0},g}function DY(e,t=`expected a function, instead received ${typeof e}`){if(typeof e!="function")throw new TypeError(t)}function OY(e,t="expected all items to be functions, instead received the following types: "){if(!e.every(o=>typeof o=="function")){let o=e.map(n=>typeof n=="function"?`function ${n.name||"unnamed"}()`:typeof n).join(", ");throw new TypeError(`${t}[${o}]`)}}function LY(e){let t=Array.isArray(e[0])?e[0]:e;return OY(t,"createSelector expects all input-selectors to be functions, but received the following types: "),t}function nP(e,...t){let o=typeof e=="function"?{memoize:e,memoizeOptions:t}:e,n=(...r)=>{let i=0,s=0,l,d={},p=r.pop();typeof p=="object"&&(d=p,p=r.pop()),DY(p,`createSelector expects an output function after the inputs, but received: [${typeof p}]`);let u={...o,...d},{memoize:m,memoizeOptions:g=[],argsMemoize:h=NY,argsMemoizeOptions:b=[]}=u,y=tP(g),f=tP(b),v=LY(r),x=m(function(){return i++,p.apply(null,arguments)},...y),S=!0,w=h(function(){s++;let{length:_}=v,E=new Array(_);for(let P=0;P<_;P++)E[P]=v[P].apply(null,arguments);return l=x.apply(null,E),l},...f);return Object.assign(w,{resultFunc:p,memoizedResultFunc:x,dependencies:v,dependencyRecomputations:()=>s,resetDependencyRecomputations:()=>{s=0},lastResult:()=>l,recomputations:()=>i,resetRecomputations:()=>{i=0},memoize:m,argsMemoize:h})};return Object.assign(n,{withTypes:()=>n}),n}function VY(e){let t;return{get(o){return t&&e(t.key,o)?t.value:Sw},put(o,n){t={key:o,value:n}},findMatchingEntry(o,n){let r=t;return r!==void 0&&n(r.value,o)?r:void 0},clear(){t=void 0}}}function FY(e,t){let o=[];function n(l){let d=o.findIndex(p=>t(p.key,l));if(d>-1){let p=o[d];return d>0&&(o.splice(d,1),o.unshift(p)),p.value}return Sw}function r(l,d){o.unshift({key:l,value:d}),o.length>e&&o.pop()}function i(l,d){let p=o,{length:u}=p;for(let m=0;m<u;m++){let g=p[m];if(d(g.value,l))return g}}function s(){o=[]}return{get:n,put:r,findMatchingEntry:i,clear:s}}function BY(e){return function(o,n){if(o===null||n===null||o.length!==n.length)return!1;let{length:r}=o;for(let i=0;i<r;i++)if(!e(o[i],n[i]))return!1;return!0}}function _w(e,t){let o=typeof t=="object"?t:{equalityCheck:t},{equalityCheck:n=HY,maxSize:r=1,resultEqualityCheck:i}=o,s=BY(n),l=0,d=r<=1?VY(s):FY(r,s);function p(){let u=d.get(arguments);if(u===Sw){if(u=e.apply(null,arguments),l++,i){let m=d.findMatchingEntry(u,i);m&&(u=m.value,l!==0&&l--)}d.put(arguments,u)}return u}return p.clearCache=()=>{d.clear(),p.resetResultsCount()},p.resultsCount=()=>l,p.resetResultsCount=()=>{l=0},p}var PY,TY,oP,AY,Wf,Sw,tP,HY,Ew=c(()=>{"use strict";PY=class{constructor(e){this.value=e}deref(){return this.value}},TY=()=>typeof WeakRef>"u"?PY:WeakRef,oP=TY(),AY=0,Wf=1;Sw=Symbol("NOT_FOUND");tP=e=>Array.isArray(e)?e:[e];HY=(e,t)=>e===t});var rP=c(()=>{"use strict";Ew()});var iP,zY,UY,bde,sP=c(()=>{"use strict";Ht();Ew();rP();iP={maxSize:1,equalityCheck:Object.is},zY=nP({memoize:_w,memoizeOptions:iP}),UY=e=>{let t=e?.memoizeOptions,o=e;return e!==void 0&&(e.memoize!==void 0?t===void 0&&(o={...e,memoizeOptions:void 0}):typeof t=="object"&&t!==null&&!Array.isArray(t)&&(o={...e,memoizeOptions:{...iP,...t}})),(...n)=>{let r=new WeakMap,i=1,s=n[n.length-1],l=n.length===1?[m=>m,s]:n,d=l.length-1,p=s.length===0?0:s.length-d;if(p<0||p>3)throw new Error(Te(2));return(m,g,h,b)=>{let y=m.__cacheKey__;y||(y={id:i},m.__cacheKey__=y,i+=1);let f=r.get(y);if(!f){let v=l,x=[void 0,void 0,void 0];switch(p){case 0:break;case 1:{v=[...l.slice(0,-1),()=>x[0],s];break}case 2:{v=[...l.slice(0,-1),()=>x[0],()=>x[1],s];break}default:{v=[...l.slice(0,-1),()=>x[0],()=>x[1],()=>x[2],s];break}}o&&(v=[...v,o]),f=zY(...v),f.selectorArgs=x,r.set(y,f)}switch(p){case 3:f.selectorArgs[2]=b;case 2:f.selectorArgs[1]=h;case 1:f.selectorArgs[0]=g;case 0:default:}switch(p){case 0:return f(m);case 1:return f(m,g);case 2:return f(m,g,h);default:return f(m,g,h,b)}}}},bde=UY()});var cP=Ct(aP=>{"use strict";var nl=I();function jY(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var WY=typeof Object.is=="function"?Object.is:jY,GY=nl.useState,$Y=nl.useEffect,qY=nl.useLayoutEffect,YY=nl.useDebugValue;function KY(e,t){var o=t(),n=GY({inst:{value:o,getSnapshot:t}}),r=n[0].inst,i=n[1];return qY(function(){r.value=o,r.getSnapshot=t,kw(r)&&i({inst:r})},[e,o,t]),$Y(function(){return kw(r)&&i({inst:r}),e(function(){kw(r)&&i({inst:r})})},[e]),YY(o),o}function kw(e){var t=e.getSnapshot;e=e.value;try{var o=t();return!WY(e,o)}catch{return!0}}function XY(e,t){return t()}var ZY=typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"?XY:KY;aP.useSyncExternalStore=nl.useSyncExternalStore!==void 0?nl.useSyncExternalStore:ZY});var dp=Ct((vde,lP)=>{"use strict";lP.exports=cP()});var pP=Ct(dP=>{"use strict";var Gf=I(),QY=dp();function JY(e,t){return e===t&&(e!==0||1/e===1/t)||e!==e&&t!==t}var eK=typeof Object.is=="function"?Object.is:JY,tK=QY.useSyncExternalStore,oK=Gf.useRef,nK=Gf.useEffect,rK=Gf.useMemo,iK=Gf.useDebugValue;dP.useSyncExternalStoreWithSelector=function(e,t,o,n,r){var i=oK(null);if(i.current===null){var s={hasValue:!1,value:null};i.current=s}else s=i.current;i=rK(function(){function d(h){if(!p){if(p=!0,u=h,h=n(h),r!==void 0&&s.hasValue){var b=s.value;if(r(b,h))return m=b}return m=h}if(b=m,eK(u,h))return b;var y=n(h);return r!==void 0&&r(b,y)?(u=h,b):(u=h,m=y)}var p=!1,u,m,g=o===void 0?null:o;return[function(){return d(t())},g===null?void 0:function(){return d(g())}]},[t,o,n,r]);var l=tK(e,i[0],i[1]);return nK(function(){s.hasValue=!0,s.value=l},[l]),iK(l),l}});var mP=Ct((Cde,uP)=>{"use strict";uP.exports=pP()});function gP(){return Pw}function hP(e){Iw.push(e)}function pp(e){let t=(o,n)=>{let r=nt(sK).current,i;try{Pw=r;for(let s of Iw)s.before(r);i=e(o,n);for(let s of Iw)s.after(r);r.didInitialize=!0}finally{Pw=void 0}return i};return t.displayName=e.displayName||e.name,t}function $f(e){return fP.forwardRef(pp(e))}function sK(){return{didInitialize:!1}}var fP,Iw,Pw,rl=c(()=>{"use strict";fP=a(I(),1);Ho();Iw=[]});function qf(e,t,o,n,r){return cK(e,t,o,n,r)}function lK(e,t,o,n,r){let i=bP.useCallback(()=>t(e.getSnapshot(),o,n,r),[e,t,o,n,r]);return(0,Tw.useSyncExternalStore)(e.subscribe,i,i)}function dK(e,t,o,n,r){let i=gP();if(!i)return lK(e,t,o,n,r);let s=i.syncIndex;i.syncIndex+=1;let l;return i.didInitialize?(l=i.syncHooks[s],(l.store!==e||l.selector!==t||!Object.is(l.a1,o)||!Object.is(l.a2,n)||!Object.is(l.a3,r))&&(l.store!==e&&(i.didChangeStore=!0),l.store=e,l.selector=t,l.a1=o,l.a2=n,l.a3=r,l.value=t(e.getSnapshot(),o,n,r))):(l={store:e,selector:t,a1:o,a2:n,a3:r,value:t(e.getSnapshot(),o,n,r)},i.syncHooks.push(l)),l.value}function pK(e,t,o,n,r){return(0,xP.useSyncExternalStoreWithSelector)(e.subscribe,e.getSnapshot,e.getSnapshot,i=>t(i,o,n,r))}var bP,Tw,xP,aK,cK,Yf=c(()=>{"use strict";bP=a(I(),1),Tw=a(dp(),1),xP=a(mP(),1);qm();rl();aK=Uc(19),cK=aK?dK:pK;hP({before(e){e.syncIndex=0,e.didInitialize||(e.syncTick=1,e.syncHooks=[],e.didChangeStore=!0,e.getSnapshot=()=>{let t=!1;for(let o=0;o<e.syncHooks.length;o+=1){let n=e.syncHooks[o],r=n.selector(n.store.state,n.a1,n.a2,n.a3);Object.is(n.value,r)||(t=!0,n.value=r)}return t&&(e.syncTick+=1),e.syncTick})},after(e){e.syncHooks.length>0&&(e.didChangeStore&&(e.didChangeStore=!1,e.subscribe=t=>{let o=new Set;for(let r of e.syncHooks)o.add(r.store);let n=[];for(let r of o)n.push(r.subscribe(t));return()=>{for(let r of n)r()}}),(0,Tw.useSyncExternalStore)(e.subscribe,e.getSnapshot,e.getSnapshot))}})});var Kf,Aw=c(()=>{"use strict";Yf();Kf=class{static create(t){return new this(t)}constructor(t){this.state=t,this.listeners=new Set,this.updateTick=0}subscribe=t=>(this.listeners.add(t),()=>{this.listeners.delete(t)});getSnapshot=()=>this.state;setState(t){if(this.state===t)return;this.state=t,this.updateTick+=1;let o=this.updateTick;for(let n of this.listeners){if(o!==this.updateTick)return;n(t)}}update(t){for(let o in t)if(!Object.is(this.state[o],t[o])){this.setState({...this.state,...t});return}}set(t,o){Object.is(this.state[t],o)||this.setState({...this.state,[t]:o})}notifyAll(){let t={...this.state};this.setState(t)}use(t,o,n,r){return qf(this,t,o,n,r)}}});var Na,kn,yP=c(()=>{"use strict";"use client";Na=a(I(),1);Aw();Yf();Ke();Ae();Nt();kn=class extends Kf{constructor(t,o={},n){super(t),this.context=o,this.selectors=n}useSyncedValue(t,o){Na.useDebugValue(t);let n=this;U(()=>{n.state[t]!==o&&n.set(t,o)},[n,t,o])}useSyncedValueWithCleanup(t,o){let n=this;U(()=>(n.state[t]!==o&&n.set(t,o),()=>{n.set(t,void 0)}),[n,t,o])}useSyncedValues(t){let o=this,n=Object.values(t);U(()=>{o.update(t)},[o,...n])}useControlledProp(t,o){Na.useDebugValue(t);let n=this,r=o!==void 0;U(()=>{r&&!Object.is(n.state[t],o)&&n.setState({...n.state,[t]:o})},[n,t,o,r])}select(t,o,n,r){let i=this.selectors[t];return i(this.state,o,n,r)}useState(t,o,n,r){return Na.useDebugValue(t),qf(this,this.selectors[t],o,n,r)}useContextCallback(t,o){Na.useDebugValue(t);let n=W(o??Oe);this.context[t]=n}useStateSetter(t){let o=Na.useRef(void 0);return o.current===void 0&&(o.current=n=>{this.set(t,n)}),o.current}observe(t,o){let n;typeof t=="function"?n=t:n=this.selectors[t];let r=n(this.state);return o(r,r,this),this.subscribe(i=>{let s=n(i);if(!Object.is(r,s)){let l=r;r=s,o(s,l,this)}})}}});var Xf,uK,mK,vP,wP=c(()=>{"use strict";"use client";Xf=a(I(),1),uK=a(or(),1),mK=a(dp(),1),vP=a(C(),1)});var Da=c(()=>{"use strict";eP();sP();Yf();Aw();yP();wP()});var en=c(()=>{"use strict";To();Qc();Bn();Ea();Ef()});var fK,il,Mw=c(()=>{"use strict";Da();N5();en();fK={open:e=>e.open,transitionStatus:e=>e.transitionStatus,domReferenceElement:e=>e.domReferenceElement,referenceElement:e=>e.positionReference??e.referenceElement,floatingElement:e=>e.floatingElement,floatingId:e=>e.floatingId},il=class extends kn{constructor(t){let{syncOnly:o,nested:n,onOpenChange:r,triggerElements:i,...s}=t;super({...s,positionReference:s.referenceElement,domReferenceElement:s.referenceElement},{onOpenChange:r,dataRef:{current:{}},events:M5(),nested:n,triggerElements:i},fK),this.syncOnly=o}syncOpenEvent=(t,o)=>{(!t||!this.state.open||o!=null&&XI(o))&&(this.context.dataRef.current.openEvent=t?o:void 0)};dispatchOpenChange=(t,o)=>{this.syncOpenEvent(t,o.event);let n={open:t,reason:o.reason,nativeEvent:o.event,nested:this.context.nested,triggerElement:o.trigger};this.context.events.emit("openchange",n)};setOpen=(t,o)=>{if(this.syncOnly){this.context.onOpenChange?.(t,o);return}this.dispatchOpenChange(t,o),this.context.onOpenChange?.(t,o)}}});function Qf(e,t,o=!1){return{open:!1,openProp:void 0,mounted:!1,transitionStatus:void 0,floatingRootContext:new il({open:!1,transitionStatus:void 0,floatingElement:null,referenceElement:null,triggerElements:e,floatingId:t,syncOnly:!0,nested:o,onOpenChange:void 0}),floatingId:t,triggerCount:0,preventUnmountingOnClose:!1,payload:void 0,activeTriggerId:null,activeTriggerElement:null,openedWithoutTrigger:!1,triggerIdProp:void 0,popupElement:null,positionerElement:null,activeTriggerProps:Ue,inactiveTriggerProps:Ue,popupProps:Ue}}function RP(e,t){return t!==void 0&&Zf(e)&&up(e)===t}function gK(e,t){return RP(e,t)?!0:t!==void 0&&Zf(e)&&up(e)==null&&!e.openedWithoutTrigger&&e.triggerCount===1}var up,Zf,CP,Jf,SP=c(()=>{"use strict";Nt();Mw();up=e=>e.triggerIdProp??e.activeTriggerId,Zf=e=>e.openProp??e.open,CP=e=>(e.popupElement?.id??e.floatingId)||void 0;Jf={open:Zf,mounted:e=>e.mounted,transitionStatus:e=>Zf(e)&&!e.mounted?"starting":e.transitionStatus,floatingRootContext:e=>e.floatingRootContext,triggerCount:e=>e.triggerCount,preventUnmountingOnClose:e=>e.preventUnmountingOnClose,payload:e=>e.payload,activeTriggerId:up,activeTriggerElement:e=>e.mounted?e.activeTriggerElement:null,popupId:CP,isTriggerActive:(e,t)=>t!==void 0&&up(e)===t,isOpenedByTrigger:(e,t)=>RP(e,t),isMountedByTrigger:(e,t)=>t!==void 0&&up(e)===t&&e.mounted,triggerProps:(e,t)=>t?e.activeTriggerProps:e.inactiveTriggerProps,triggerPopupId:(e,t)=>gK(e,t)?CP(e):void 0,popupProps:e=>e.popupProps,popupElement:e=>e.popupElement,positionerElement:e=>e.positionerElement}});function eg(e){let t=Nw.useCallback(n=>e===void 0?Oe:e.subscribeStore(n),[e]),o=Nw.useCallback(()=>e===void 0?void 0:e.store,[e]);return(0,_P.useSyncExternalStore)(t,o,()=>e?.serverStore)}var Nw,_P,EP=c(()=>{"use strict";"use client";Nw=a(I(),1),_P=a(dp(),1);Nt()});var jn=c(()=>{"use strict";j5();Nf();jf();J5();SP();EP()});function mp(e){let{open:t=!1,onOpenChange:o,elements:n={}}=e,r=ys(),i=Ss()!=null,s=nt(()=>new il({open:t,transitionStatus:void 0,onOpenChange:o,referenceElement:n.reference??null,floatingElement:n.floating??null,triggerElements:new ri,floatingId:r,syncOnly:!1,nested:i})).current;return U(()=>{let l={open:t,floatingId:r};n.reference!==void 0&&(l.referenceElement=n.reference,l.domReferenceElement=Le(n.reference)?n.reference:null),n.floating!==void 0&&(l.floatingElement=n.floating),s.update(l)},[t,r,n.reference,n.floating,s]),s.context.onOpenChange=o,s.context.nested=i,s}var kP=c(()=>{"use strict";"use client";Rt();jd();Ae();Ho();jn();Hi();Mw()});function Ow(e,t={}){let{enabled:o=!0,delay:n}=t,{events:r,dataRef:i}=e.context,s=ii.useRef(!1),l=ii.useRef(null),d=ii.useRef(!0),p=pt();ii.useEffect(()=>{let m=e.select("domReferenceElement");if(!o)return;let g=et(m);function h(){let f=e.select("domReferenceElement");!e.select("open")&&We(f)&&f===so(Pe(f))&&(s.current=!0,l.current=f)}function b(){d.current=!0}function y(){d.current=!1}return Qo(Ne(g,"blur",h),Dw&&Ne(g,"keydown",b,!0),Dw&&Ne(g,"pointerdown",y,!0))},[e,o]),ii.useEffect(()=>{if(!o)return;function m(g){if(g.reason===G.triggerPress||g.reason===G.escapeKey){let h=e.select("domReferenceElement");Le(h)&&(l.current=h,s.current=!0)}}return r.on("openchange",m),()=>{r.off("openchange",m)}},[r,o,e]);let u=ii.useMemo(()=>{function m(){s.current=!1,l.current=null}return{onMouseLeave(){m()},onFocus(g){let h=g.currentTarget;if(s.current){if(l.current===h)return;m()}let b=qe(g.nativeEvent);if(Le(b)){if(Dw&&!g.relatedTarget){if(!d.current&&!Oi(b))return}else if(!JI(b))return}let y=vs(g.relatedTarget,e.context.triggerElements),{nativeEvent:f,currentTarget:v}=g;if(e.select("open")&&y||!n){e.setOpen(!0,ne(G.triggerFocus,f,v));return}p.start(n,()=>{s.current||e.setOpen(!0,ne(G.triggerFocus,f,v))})},onBlur(g){m();let h=g.relatedTarget,b=g.nativeEvent,y=Le(h)&&h.hasAttribute(oi("focus-guard"))&&h.getAttribute("data-type")==="outside";p.start(0,()=>{let f=e.select("domReferenceElement"),v=so(Pe(f));!h&&v===f||ae(i.current.floatingContext?.refs.floating.current,v)||ae(f,v)||y||vs(h??v,e.context.triggerElements)||e.setOpen(!1,ne(G.triggerFocus,b))})}}},[i,n,e,p]);return ii.useMemo(()=>o?{reference:u,trigger:u}:{},[o,u])}var ii,Dw,IP=c(()=>{"use strict";"use client";ii=a(I(),1);Zr();Sn();Ra();mo();Po();Rt();np();To();gt();ct();Dw=rt.os.mac&&rt.engine.webkit});function sl(e){if(!e.performedPointerEventsMutation)return;let t=e.pointerEventsScopeElement;t&&tg.get(t)===e&&(e.pointerEventsScopeElement?.style.removeProperty("pointer-events"),e.pointerEventsReferenceElement?.style.removeProperty("pointer-events"),e.pointerEventsFloatingElement?.style.removeProperty("pointer-events"),tg.delete(t)),e.performedPointerEventsMutation=!1,e.pointerEventsScopeElement=null,e.pointerEventsReferenceElement=null,e.pointerEventsFloatingElement=null}function og(e,t){let{scopeElement:o,referenceElement:n,floatingElement:r}=t,i=tg.get(o);i&&i!==e&&sl(i),sl(e),e.performedPointerEventsMutation=!0,e.pointerEventsScopeElement=o,e.pointerEventsReferenceElement=n,e.pointerEventsFloatingElement=r,tg.set(o,e),o.style.pointerEvents="none",n.style.pointerEvents="auto",r.style.pointerEvents="auto"}function al(e){let t=e.context.dataRef.current,o=nt(()=>t.hoverInteractionState??Lw.create()).current;return t.hoverInteractionState||(t.hoverInteractionState=o),Gc(t.hoverInteractionState.disposeEffect),t.hoverInteractionState}var Lw,tg,ng=c(()=>{"use strict";"use client";df();Ho();Po();en();Lw=class e{pointerType=void 0;interactedInside=!1;handler=void 0;blockMouseMove=!0;performedPointerEventsMutation=!1;pointerEventsScopeElement=null;pointerEventsReferenceElement=null;pointerEventsFloatingElement=null;restTimeoutPending=!1;openChangeTimeout=new pn;restTimeout=new pn;handleCloseOptions=void 0;static create(){return new e}dispose=()=>{this.openChangeTimeout.clear(),this.restTimeout.clear()};disposeEffect=()=>this.dispose},tg=new WeakMap});function Fw(e,t={}){let{enabled:o=!0,closeDelay:n=0,nodeId:r}=t,i=e.useState("open"),s=e.useState("floatingElement"),l=e.useState("domReferenceElement"),{dataRef:d}=e.context,p=ir(),u=Ss(),m=al(e),g=pt(),h=W(()=>ff(d.current.openEvent?.type,m.interactedInside)),b=W(()=>e5(d.current.openEvent?.type)),y=W(()=>{sl(m)});U(()=>{i||(m.pointerType=void 0,m.restTimeoutPending=!1,m.interactedInside=!1,y())},[i,m,y]),Vw.useEffect(()=>y,[y]),U(()=>{if(o&&i&&m.handleCloseOptions?.blockPointerEvents&&b()&&Le(l)&&s){let f=l,v=s,x=Pe(s),S=p?.nodesRef.current.find(E=>E.id===u)?.context?.elements.floating;S&&(S.style.pointerEvents="");let w=m.pointerEventsScopeElement!==v?m.pointerEventsScopeElement:null,R=S!==v?S:null,_=m.handleCloseOptions?.getScope?.()??w??R??Zo(f,"[data-rootownerid]")??x.body;return og(m,{scopeElement:_,referenceElement:f,floatingElement:v}),()=>{y()}}},[o,i,l,s,m,b,p,u,y]),Vw.useEffect(()=>{if(!o)return;function f(){return!!(p&&u&&rr(p.nodesRef.current,u).length>0)}function v(E){let P=kr(n,"close",m.pointerType),M=()=>{e.setOpen(!1,ne(G.triggerHover,E)),p?.events.emit("floating.closed",E)};P?m.openChangeTimeout.start(P,M):(m.openChangeTimeout.clear(),M())}function x(E){let P=qe(E);if(!Kd(P)){m.interactedInside=!1;return}m.interactedInside=Zo(P,"[aria-haspopup]")!=null}function S(){m.openChangeTimeout.clear(),g.clear(),p?.events.off("floating.closed",R),y()}function w(E){if(f()&&p){p.events.on("floating.closed",R);return}if(vs(E.relatedTarget,e.context.triggerElements))return;let P=d.current.floatingContext?.nodeId??r,M=E.relatedTarget;if(!(p&&P&&Le(M)&&rr(p.nodesRef.current,P,!1).some(D=>ae(D.context?.elements.floating,M)))){if(m.handler){m.handler(E);return}y(),b()&&!h()&&v(E)}}function R(E){!p||!u||f()||g.start(0,()=>{p.events.off("floating.closed",R),e.setOpen(!1,ne(G.triggerHover,E)),p.events.emit("floating.closed",E)})}let _=s;return Qo(_&&Ne(_,"mouseenter",S),_&&Ne(_,"mouseleave",w),_&&Ne(_,"pointerdown",x,!0),()=>{p?.events.off("floating.closed",R)})},[o,s,e,d,n,r,b,h,y,m,p,u,g])}var Vw,PP=c(()=>{"use strict";"use client";Vw=a(I(),1);Zr();Ra();Ae();mo();Ke();Po();Rt();gt();ct();Hi();To();Qc();ng();Zd()});function Hw(e,t={}){let{enabled:o=!0,delay:n=0,handleClose:r=null,mouseOnly:i=!1,restMs:s=0,move:l=!0,triggerElementRef:d=hK,externalTree:p,isActiveTrigger:u=!0,getHandleCloseContext:m,isClosing:g,shouldOpen:h,guardStaleOpen:b=!1}=t,{dataRef:y,events:f}=e.context,v=ir(p),x=al(e),S=ks.useRef(!1),w=ht(r),R=ht(n),_=ht(s),E=ht(o),P=ht(h),M=ht(g),T=W(()=>ff(y.current.openEvent?.type,x.interactedInside)),D=W(()=>P.current?.()!==!1),L=W((O,V,Q)=>{let z=e.context.triggerElements;if(z.hasElement(V))return!O||!ae(O,V);if(!Le(Q))return!1;let F=Q;return z.hasMatchingElement(B=>ae(B,F))&&(!O||!ae(O,F))}),k=W(()=>{if(!x.handler)return;Pe(e.select("domReferenceElement")).removeEventListener("mousemove",x.handler),x.handler=void 0}),A=W(()=>{sl(x)});return u&&(x.handleCloseOptions=r?.__options),ks.useEffect(()=>k,[k]),ks.useEffect(()=>{if(!o)return;function O(V){V.open?S.current=!1:(S.current=V.reason===G.triggerHover,k(),x.openChangeTimeout.clear(),x.restTimeout.clear(),x.blockMouseMove=!0,x.restTimeoutPending=!1)}return f.on("openchange",O),()=>{f.off("openchange",O)}},[o,f,x,k]),ks.useEffect(()=>{if(!o)return;function O(X,q=!0){let oe=kr(R.current,"close",x.pointerType);oe?x.openChangeTimeout.start(oe,()=>{e.setOpen(!1,ne(G.triggerHover,X)),v?.events.emit("floating.closed",X)}):q&&(x.openChangeTimeout.clear(),e.setOpen(!1,ne(G.triggerHover,X)),v?.events.emit("floating.closed",X))}let V=d.current??(u?e.select("domReferenceElement"):null);if(!Le(V))return;function Q(X){if(x.openChangeTimeout.clear(),x.blockMouseMove=!1,i&&!Hn(x.pointerType))return;let q=ew(_.current),oe=kr(R.current,"open",x.pointerType),H=qe(X),Y=X.currentTarget??null,te=e.select("domReferenceElement"),J=Y;if(Le(H)&&!e.context.triggerElements.hasElement(H)){for(let de of e.context.triggerElements.elements())if(ae(de,H)){J=de;break}}Le(Y)&&Le(te)&&!e.context.triggerElements.hasElement(Y)&&ae(Y,te)&&(J=te);let ye=J==null?!1:L(te,J,H),se=e.select("open"),Ce=M.current?.()??e.select("transitionStatus")==="ending",_e=!se&&Ce&&S.current,me=!ye&&Le(J)&&Le(te)&&ae(te,J)&&_e,ve=q>0&&!oe,ce=ye&&(se||_e)||me,xe=!se||ye;if(ce){D()&&e.setOpen(!0,ne(G.triggerHover,X,J));return}ve||(oe?x.openChangeTimeout.start(oe,()=>{xe&&D()&&e.setOpen(!0,ne(G.triggerHover,X,J))}):xe&&D()&&e.setOpen(!0,ne(G.triggerHover,X,J)))}function z(X){if(T()){A();return}k();let q=e.select("domReferenceElement"),oe=Pe(q);x.restTimeout.clear(),x.restTimeoutPending=!1;let H=y.current.floatingContext??m?.();if(vs(X.relatedTarget,e.context.triggerElements))return;if(w.current&&H){e.select("open")||x.openChangeTimeout.clear();let te=d.current;x.handler=w.current({...H,tree:v,x:X.clientX,y:X.clientY,onClose(){A(),k(),E.current&&!T()&&te===e.select("domReferenceElement")&&O(X,!0)}}),oe.addEventListener("mousemove",x.handler),x.handler(X);return}(x.pointerType==="touch"?!ae(e.select("floatingElement"),X.relatedTarget):!0)&&O(X)}function F(X){ae(V,X.relatedTarget)||(x.openChangeTimeout.clear(),x.restTimeout.clear(),x.restTimeoutPending=!1)}let B=b?Ne(V,"mouseout",F):void 0;return l?Qo(Ne(V,"mousemove",Q,{once:!0}),Ne(V,"mouseenter",Q),Ne(V,"mouseleave",z),B):Qo(Ne(V,"mouseenter",Q),Ne(V,"mouseleave",z),B)},[k,A,y,R,e,o,w,x,u,L,T,i,l,_,d,v,E,m,M,D,b]),ks.useMemo(()=>{if(!o)return;function O(V){x.pointerType=V.pointerType}return{onPointerDown:O,onPointerEnter:O,onMouseMove(V){let{nativeEvent:Q}=V,z=V.currentTarget,F=e.select("domReferenceElement"),B=e.select("open"),X=L(F,z,V.target);if(i&&!Hn(x.pointerType))return;if(B&&X&&x.handleCloseOptions?.blockPointerEvents){let H=e.select("floatingElement");if(H){let Y=x.handleCloseOptions?.getScope?.()??z.ownerDocument.body;og(x,{scopeElement:Y,referenceElement:z,floatingElement:H})}}let q=ew(_.current);if(B&&!X||q===0||!X&&x.restTimeoutPending&&V.movementX**2+V.movementY**2<2)return;x.restTimeout.clear();function oe(){if(x.restTimeoutPending=!1,T())return;let H=e.select("open");!x.blockMouseMove&&(!H||X)&&D()&&e.setOpen(!0,ne(G.triggerHover,Q,z))}x.pointerType==="touch"?TP.flushSync(()=>{oe()}):X&&B?oe():(x.restTimeoutPending=!0,x.restTimeout.start(q,oe))}}},[o,x,T,L,i,e,_,D])}var ks,TP,hK,AP=c(()=>{"use strict";"use client";ks=a(I(),1),TP=a(or(),1);Zr();Ra();mo();Ke();Li();Rt();gt();ct();Hi();To();Bn();ng();Zd();hK={current:null}});function MP(e){return rt.engine.webkit&&e.movementX===0&&e.movementY===0}function ig(e,t,o){switch(e){case"vertical":return t;case"horizontal":return o;default:return t||o}}function rg(e,t){return ig(t,e===$d||e===qc,e===Ni||e===Di)}function Bw(e,t,o){return ig(t,e===qc,o?e===Ni:e===Di)||e==="Enter"||e===" "||e===""}function bK(e,t,o){return ig(t,o?e===Ni:e===Di,e===qc)}function xK(e,t,o,n){let r=o?e===Di:e===Ni,i=e===$d;return t==="both"||t==="horizontal"&&n?e==="Escape":ig(t,r,i)}function fp(e,t){let{listRef:o,activeIndex:n,onNavigate:r=()=>{},enabled:i=!0,selectedIndex:s=null,allowEscape:l=!1,loopFocus:d=!1,nested:p=!1,rtl:u=!1,virtual:m=!1,focusItemOnOpen:g="auto",focusItemOnHover:h=!0,openOnArrowKeyDown:b=!0,disabledIndices:y=void 0,orientation:f="vertical",triggerOrientation:v=f,parentOrientation:x,id:S,resetOnPointerLeave:w=!0,externalTree:R,nestedReturnFocusRef:_,grid:E}=t,P=E!=null,M=e.useState("open"),T=e.useState("floatingElement"),D=e.useState("domReferenceElement"),L=e.context.dataRef,k=Ca(T),A=Xd(D),O=ht(k),V=Ss(),Q=ir(R),z=Wo.useRef(g),F=Wo.useRef(s??-1),B=Wo.useRef(null),X=Wo.useRef(!0),q=W(j=>{r(F.current===-1?null:F.current,j)}),oe=Wo.useRef(!!T),H=Wo.useRef(M),Y=Wo.useRef(!1),te=Wo.useRef(!1),J=Wo.useRef(null),ye=ht(y),se=ht(M),Ce=ht(s),_e=ht(w),me=mn(),ve=mn(),ce=W(()=>{me.cancel();function j(he){m||(J.current=Jc(he,{sync:Y.current,preventScroll:!0}))}let Z=o.current[F.current],Re=te.current;Z&&j(Z),(Y.current?he=>he():he=>me.request(he))(()=>{let he=o.current[F.current]||Z;if(!he)return;Z||j(he),Me&&(Re||!X.current)&&he.scrollIntoView?.({block:"nearest",inline:"nearest"})})});U(()=>{L.current.orientation=f},[L,f]),U(()=>{M||(B.current=null),(!M||g!=="auto")&&(z.current=g)},[M,g]),U(()=>{i&&(M&&T?(F.current=s??-1,z.current&&s!=null&&(te.current=!0,q())):oe.current&&(F.current=-1,q()))},[i,M,T,s,q]),U(()=>{if(i){if(!M){Y.current=!1;return}if(T)if(n==null){if(Y.current=!1,Ce.current!=null)return;if(oe.current&&(F.current=-1,ce()),(!H.current||!oe.current)&&z.current&&(B.current!=null||z.current===!0&&B.current==null)){let j=0,Z=()=>{o.current[0]==null?(j<2&&(j?re=>ve.request(re):queueMicrotask)(Z),j+=1):(F.current=B.current==null||Bw(B.current,v,u)||p?Sa(o):Zc(o),B.current=null,q())};Z()}}else Un(o.current,n)||(F.current=n,ce(),te.current=!1)}},[i,M,T,n,Ce,p,o,v,u,q,ce,ve]),U(()=>{if(!i||T||!Q||m||!oe.current)return;let j=Q.nodesRef.current,Z=j.find(he=>he.id===V)?.context?.elements.floating,Re=so(Pe(D??Z??null)),re=j.some(he=>he.context&&ae(he.context.elements.floating,Re));Z&&!re&&X.current&&Z.focus({preventScroll:!0})},[i,T,D,Q,V,m]),U(()=>{H.current=M,oe.current=!!T});let xe=n!=null,de=W(j=>{if(!se.current)return;let Z=o.current.indexOf(j.currentTarget);Z!==-1&&(F.current!==Z||n!==Z)&&(F.current=Z,q(j))}),pe=W(()=>x??Q?.nodesRef.current.find(j=>j.id===V)?.context?.dataRef?.current.orientation),Ie=W(()=>Sa(o,ye.current)),le=W(j=>{if(X.current=!1,Y.current=!0,j.which===229||!se.current&&j.currentTarget===O.current)return;if(p&&xK(j.key,f,u,P)){rg(j.key,pe())||ut(j),e.setOpen(!1,ne(G.listNavigation,j.nativeEvent));let he=_?.current??D;We(he)&&he.focus();return}n!=null&&n!==F.current&&!Un(o.current,n)&&(F.current=n);let Z=F.current,Re=Sa(o,y),re=Zc(o,y);if(A||(j.key==="Home"&&(ut(j),F.current=Re,q(j)),j.key==="End"&&(ut(j),F.current=re,q(j))),E!=null){let he=E(j,F.current,o,f,d,u,y,Re,re);if(he!=null&&he!==F.current&&(F.current=he,q(j)),f==="both")return}if(rg(j.key,f)){ut(j);let he=so(j.currentTarget.ownerDocument);if(M&&!m&&ae(j.currentTarget,he)&&!o.current.some(ot=>ot!=null&&ae(ot,he))){F.current=Bw(j.key,f,u)?Re:re,q(j),n===F.current&&ce();return}let{index:dt,wrapped:bt}=u5(o.current,Z,{decrement:!Bw(j.key,f,u),loopFocus:d,allowEscape:l,disabledIndices:y,minIndex:Re,maxIndex:re});bt&&(Y.current=!1),F.current=dt,q(j)}}),Me=Wo.useMemo(()=>({onFocus(Z){Y.current=!0,de(Z)},onClick({currentTarget:Z}){m||Z.focus({preventScroll:!0})},onMouseMove(Z){MP(Z)||(Y.current=!0,te.current=!1,h&&de(Z))},onPointerLeave(Z){if(!se.current||!X.current||Z.pointerType==="touch")return;Y.current=!0;let Re=Z.relatedTarget;if(!(!h||o.current.includes(Re))&&_e.current&&(J.current?.(),J.current=null,F.current=-1,q(Z),!m)){let re=O.current,he=so(Pe(re));re&&ae(re,he)&&re.focus({preventScroll:!0})}}}),[de,se,O,h,o,q,_e,m]),$=Wo.useMemo(()=>m&&M&&xe&&{"aria-activedescendant":`${S}-${n}`},[m,M,xe,S,n]),fe=Wo.useMemo(()=>({...A?{}:$,onKeyDown(j){if(j.key==="Tab"&&j.shiftKey&&M&&!m){let Z=qe(j.nativeEvent);if(Z&&!ae(O.current,Z))return;ut(j);let Re=ne(G.focusOut,j.nativeEvent);e.setOpen(!1,Re);let re=_?.current??D;!Re.isCanceled&&We(re)&&re.focus();return}le(j)},onPointerMove(j){MP(j)||(X.current=!0)}}),[$,le,O,A,e,M,m,D,_]),Fe=Wo.useMemo(()=>{function j(re){e.setOpen(!0,ne(G.listNavigation,re.nativeEvent,re.currentTarget))}function Z(re){g==="auto"&&Xr(re.nativeEvent)&&(z.current=!m)}function Re(re){z.current=g,g==="auto"&&$c(re.nativeEvent)&&(z.current=!0)}return{onKeyDown(re){let he=e.select("open");X.current=!1;let dt=re.key.startsWith("Arrow"),bt=bK(re.key,pe(),u),ot=rg(re.key,he?f:v),at=(p?bt:ot)||re.key==="Enter"||re.key.trim()==="";if(m&&he&&(!p||Oi(re.currentTarget)))return le(re);if(!(!he&&!b&&dt)){if(at){let sn=rg(re.key,pe());B.current=p&&sn?null:re.key}if(p){bt&&(ut(re),he?(F.current=Ie(),q(re),m&&O.current?.focus()):j(re));return}ot&&(Ce.current!=null&&(F.current=Ce.current),ut(re),!he&&b?j(re):le(re),he&&q(re))}},onFocus(re){re.target===re.currentTarget&&e.select("open")&&!m&&(F.current=-1,q(re))},onPointerDown:Re,onPointerEnter:Re,onMouseDown:Z,onClick:Z}},[le,g,Ie,p,q,e,b,f,v,pe,u,Ce,m,O]),Ge=Wo.useMemo(()=>({...$,...Fe}),[$,Fe]);return Wo.useMemo(()=>i?{reference:Ge,floating:fe,item:Me,trigger:Fe}:{},[i,Ge,fe,Fe,Me])}var Wo,NP=c(()=>{"use strict";"use client";Wo=a(I(),1);Qr();Ae();mo();Ke();Li();Sn();Rt();gt();ct();Hi();Ea();qd();To();dw();Bn()});function gp(e,t){let{listRef:o,elementsRef:n,activeIndex:r,onMatch:i,disabledIndices:s,onTyping:l,enabled:d=!0,resetMs:p=750,selectedIndex:u=null}=t,m=W(l),g=e.useState("open"),h=pt(),b=Oa.useRef(""),y=Oa.useRef(u??r??-1),f=Oa.useRef(null),v=W(w=>{function R(A){return n?.current[A]}function _(A){let O=R(A);return O&&!_a(O)||O?.matches(":disabled")?!1:s==null||!Pr(wo,A,s)}function E(A,O,V=0){if(A.length===0)return-1;let Q=(V%A.length+A.length)%A.length,z=O.toLowerCase();for(let F=0;F<A.length;F+=1){let B=(Q+F)%A.length;if(!(!A[B]?.toLowerCase().startsWith(z)||!_(B)))return B}return-1}let P=o.current;if(b.current.length>0&&w.key===" "&&(ut(w),m?.(!0)),b.current.length>0&&b.current[0]!==" "&&E(P,b.current)===-1&&w.key!==" "&&m?.(!1),P==null||w.key.length!==1||w.ctrlKey||w.metaKey||w.altKey)return;g&&w.key!==" "&&(ut(w),m?.(!0));let M=b.current==="";M&&(y.current=u??r??-1),P.every((A,O)=>A&&_(O)?A[0]?.toLowerCase()!==A[1]?.toLowerCase():!0)&&b.current===w.key&&(b.current="",y.current=f.current),b.current+=w.key,h.start(p,()=>{b.current="",y.current=f.current,m?.(!1)});let L=((M?u??r??-1:y.current)??0)+1,k=E(P,b.current,L);k!==-1?(i?.(k,w),f.current=k):w.key!==" "&&(b.current="",m?.(!1))}),x=W(w=>{let R=w.relatedTarget,_=e.select("domReferenceElement"),E=e.select("floatingElement");ae(_,R)||ae(E,R)||(h.clear(),b.current="",y.current=f.current,m?.(!1))});U(()=>{!g&&u!==null||(h.clear(),f.current=null,b.current!==""&&(b.current="",m?.(!1)))},[g,u,h,m]);let S=Oa.useMemo(()=>({onKeyDown:v,onBlur:x}),[v,x]);return Oa.useMemo(()=>d?{reference:S,floating:S}:{},[d,S])}var Oa,DP=c(()=>{"use strict";"use client";Oa=a(I(),1);Ae();Ke();Po();Nt();Ea();To();Bn()});function sg(e,t,o,n,r,i){return n>=t!=i>=t&&e<=(r-o)*(t-n)/(i-n)+o}function ag(e,t,o,n,r,i,s,l,d,p){let u=!1;return sg(e,t,o,n,r,i)&&(u=!u),sg(e,t,r,i,s,l)&&(u=!u),sg(e,t,s,l,d,p)&&(u=!u),sg(e,t,d,p,o,n)&&(u=!u),u}function vK(e,t,o){return e>=o.x&&e<=o.x+o.width&&t>=o.y&&t<=o.y+o.height}function cg(e,t,o,n,r,i){let s=Math.min(o,r),l=Math.max(o,r),d=Math.min(n,i),p=Math.max(n,i);return e>=s&&e<=l&&t>=d&&t<=p}function zw(e={}){let{blockPointerEvents:t=!1}=e,o=new pn,n=({x:r,y:i,placement:s,elements:l,onClose:d,nodeId:p,tree:u})=>{let m=s?.split("-")[0],g=!1,h=null,b=null,y=typeof performance<"u"?performance.now():0;function f(x,S){let w=performance.now(),R=w-y;if(h===null||b===null||R===0)return h=x,b=S,y=w,!1;let _=x-h,E=S-b,P=_*_+E*E,M=R*R*yK;return h=x,b=S,y=w,P<M}function v(){o.clear(),d()}return function(S){o.clear();let w=l.domReference,R=l.floating;if(!w||!R||m==null||r==null||i==null)return;let{clientX:_,clientY:E}=S,P=qe(S),M=S.type==="mouseleave",T=ae(R,P),D=ae(w,P);if(T&&(g=!0,!M))return;if(D&&(g=!1,!M)){g=!0;return}if(M&&Le(S.relatedTarget)&&ae(R,S.relatedTarget))return;function L(){return!!(u&&rr(u.nodesRef.current,p).length>0)}function k(){L()||v()}if(L())return;let A=w.getBoundingClientRect(),O=R.getBoundingClientRect(),V=r>O.right-O.width/2,Q=i>O.bottom-O.height/2,z=O.width>A.width,F=O.height>A.height,B=(z?A:O).left,X=(z?A:O).right,q=(F?A:O).top,oe=(F?A:O).bottom;if(m==="top"&&i>=A.bottom-1||m==="bottom"&&i<=A.top+1||m==="left"&&r>=A.right-1||m==="right"&&r<=A.left+1){k();return}let H=!1;switch(m){case"top":H=cg(_,E,B,A.top+1,X,O.bottom-1);break;case"bottom":H=cg(_,E,B,O.top+1,X,A.bottom-1);break;case"left":H=cg(_,E,O.right-1,oe,A.left+1,q);break;case"right":H=cg(_,E,A.right-1,oe,O.left+1,q);break;default:}if(H)return;if(g&&!vK(_,E,A)){k();return}if(!M&&f(_,E)){k();return}let Y=!1;switch(m){case"top":{let te=z?kt/2:kt*4,J=z||V?r+te:r-te,ye=z?r-te:V?r+te:r-te,se=i+kt+1,Ce=V||z?O.bottom-kt:O.top,_e=V?z?O.bottom-kt:O.top:O.bottom-kt;Y=ag(_,E,J,se,ye,se,O.left,Ce,O.right,_e);break}case"bottom":{let te=z?kt/2:kt*4,J=z||V?r+te:r-te,ye=z?r-te:V?r+te:r-te,se=i-kt,Ce=V||z?O.top+kt:O.bottom,_e=V?z?O.top+kt:O.bottom:O.top+kt;Y=ag(_,E,J,se,ye,se,O.left,Ce,O.right,_e);break}case"left":{let te=F?kt/2:kt*4,J=F||Q?i+te:i-te,ye=F?i-te:Q?i+te:i-te,se=r+kt+1,Ce=Q||F?O.right-kt:O.left,_e=Q?F?O.right-kt:O.left:O.right-kt;Y=ag(_,E,Ce,O.top,_e,O.bottom,se,J,se,ye);break}case"right":{let te=F?kt/2:kt*4,J=F||Q?i+te:i-te,ye=F?i-te:Q?i+te:i-te,se=r-kt,Ce=Q||F?O.left+kt:O.right,_e=Q?F?O.left+kt:O.right:O.left+kt;Y=ag(_,E,se,J,se,ye,Ce,O.top,_e,O.bottom);break}default:}Y?g||o.start(40,k):k()}};return n.__options={...e,blockPointerEvents:t},n}var OP,yK,kt,LP=c(()=>{"use strict";Rt();Po();To();Qc();OP=.1,yK=OP*OP,kt=.5});function VP(e,t,o){let{reference:n,floating:r}=e,i=_n(t),s=tp(t),l=ep(s),d=zo(t),p=i==="y",u=n.x+n.width/2-r.width/2,m=n.y+n.height/2-r.height/2,g=n[l]/2-r[l]/2,h;switch(d){case"top":h={x:u,y:n.y-r.height};break;case"bottom":h={x:u,y:n.y+n.height};break;case"right":h={x:n.x+n.width,y:m};break;case"left":h={x:n.x-r.width,y:m};break;default:h={x:n.x,y:n.y}}let b=zn(t);return b&&(h[s]+=g*(b==="end"?1:-1)*(o&&p?-1:1)),h}async function FP(e,t){var o;t===void 0&&(t={});let{x:n,y:r,platform:i,rects:s,elements:l,strategy:d}=e,{boundary:p="clippingAncestors",rootBoundary:u="viewport",elementContext:m="floating",altBoundary:g=!1,padding:h=0}=ei(t,e),b=wf(h),f=l[g?m==="floating"?"reference":"floating":m],v=Fi(await i.getClippingRect({element:(o=await(i.isElement==null?void 0:i.isElement(f)))==null||o?f:f.contextElement||await(i.getDocumentElement==null?void 0:i.getDocumentElement(l.floating)),boundary:p,rootBoundary:u,strategy:d})),x=m==="floating"?{x:n,y:r,width:s.floating.width,height:s.floating.height}:s.reference,S=await(i.getOffsetParent==null?void 0:i.getOffsetParent(l.floating)),w=await(i.isElement==null?void 0:i.isElement(S))&&await(i.getScale==null?void 0:i.getScale(S))||{x:1,y:1},R=Fi(i.convertOffsetParentRelativeRectToViewportRelativeRect?await i.convertOffsetParentRelativeRectToViewportRelativeRect({elements:l,rect:x,offsetParent:S,strategy:d}):x);return{top:(v.top-R.top+b.top)/w.y,bottom:(R.bottom-v.bottom+b.bottom)/w.y,left:(v.left-R.left+b.left)/w.x,right:(R.right-v.right+b.right)/w.x}}async function CK(e,t){let{placement:o,platform:n,elements:r}=e,i=await(n.isRTL==null?void 0:n.isRTL(r.floating)),s=zo(o),l=zn(o),d=_n(o)==="y",p=zP.has(s)?-1:1,u=i&&d?-1:1,m=ei(t,e),{mainAxis:g,crossAxis:h,alignmentAxis:b}=typeof m=="number"?{mainAxis:m,crossAxis:0,alignmentAxis:null}:{mainAxis:m.mainAxis||0,crossAxis:m.crossAxis||0,alignmentAxis:m.alignmentAxis};return l&&typeof b=="number"&&(h=l==="end"?b*-1:b),d?{x:h*u,y:g*p}:{x:g*p,y:h*u}}var wK,HP,BP,zP,UP,jP,WP,GP,$P=c(()=>{"use strict";ti();ti();wK=50,HP=async(e,t,o)=>{let{placement:n="bottom",strategy:r="absolute",middleware:i=[],platform:s}=o,l=s.detectOverflow?s:{...s,detectOverflow:FP},d=await(s.isRTL==null?void 0:s.isRTL(t)),p=await s.getElementRects({reference:e,floating:t,strategy:r}),{x:u,y:m}=VP(p,n,d),g=n,h=0,b={};for(let y=0;y<i.length;y++){let f=i[y];if(!f)continue;let{name:v,fn:x}=f,{x:S,y:w,data:R,reset:_}=await x({x:u,y:m,initialPlacement:n,placement:g,strategy:r,middlewareData:b,rects:p,platform:l,elements:{reference:e,floating:t}});u=S??u,m=w??m,b[v]={...b[v],...R},_&&h<wK&&(h++,typeof _=="object"&&(_.placement&&(g=_.placement),_.rects&&(p=_.rects===!0?await s.getElementRects({reference:e,floating:t,strategy:r}):_.rects),{x:u,y:m}=VP(p,g,d)),y=-1)}return{x:u,y:m,placement:g,strategy:r,middlewareData:b}},BP=function(e){return e===void 0&&(e={}),{name:"flip",options:e,async fn(t){var o,n;let{placement:r,middlewareData:i,rects:s,initialPlacement:l,platform:d,elements:p}=t,{mainAxis:u=!0,crossAxis:m=!0,fallbackPlacements:g,fallbackStrategy:h="bestFit",fallbackAxisSideDirection:b="none",flipAlignment:y=!0,...f}=ei(e,t);if((o=i.arrow)!=null&&o.alignmentOffset)return{};let v=zo(r),x=_n(l),S=zo(l)===l,w=await(d.isRTL==null?void 0:d.isRTL(p.floating)),R=g||(S||!y?[Jd(l)]:d5(l)),_=b!=="none";!g&&_&&R.push(...p5(l,y,b,w));let E=[l,...R],P=await d.detectOverflow(t,f),M=[],T=((n=i.flip)==null?void 0:n.overflows)||[];if(u&&M.push(P[v]),m){let A=l5(r,s,w);M.push(P[A[0]],P[A[1]])}if(T=[...T,{placement:r,overflows:M}],!M.every(A=>A<=0)){var D,L;let A=(((D=i.flip)==null?void 0:D.index)||0)+1,O=E[A];if(O&&(!(m==="alignment"?x!==_n(O):!1)||T.every(z=>_n(z.placement)===x?z.overflows[0]>0:!0)))return{data:{index:A,overflows:T},reset:{placement:O}};let V=(L=T.filter(Q=>Q.overflows[0]<=0).sort((Q,z)=>Q.overflows[1]-z.overflows[1])[0])==null?void 0:L.placement;if(!V)switch(h){case"bestFit":{var k;let Q=(k=T.filter(z=>{if(_){let F=_n(z.placement);return F===x||F==="y"}return!0}).map(z=>[z.placement,z.overflows.filter(F=>F>0).reduce((F,B)=>F+B,0)]).sort((z,F)=>z[1]-F[1])[0])==null?void 0:k[0];Q&&(V=Q);break}case"initialPlacement":V=l;break}if(r!==V)return{reset:{placement:V}}}return{}}}},zP=new Set(["left","top"]);UP=function(e){return e===void 0&&(e=0),{name:"offset",options:e,async fn(t){var o,n;let{x:r,y:i,placement:s,middlewareData:l}=t,d=await CK(t,e);return s===((o=l.offset)==null?void 0:o.placement)&&(n=l.arrow)!=null&&n.alignmentOffset?{}:{x:r+d.x,y:i+d.y,data:{...d,placement:s}}}}},jP=function(e){return e===void 0&&(e={}),{name:"shift",options:e,async fn(t){let{x:o,y:n,placement:r,platform:i}=t,{mainAxis:s=!0,crossAxis:l=!1,limiter:d={fn:x=>{let{x:S,y:w}=x;return{x:S,y:w}}},...p}=ei(e,t),u={x:o,y:n},m=await i.detectOverflow(t,p),g=_n(r),h=vf(g),b=u[h],y=u[g],f=(x,S)=>yf(S+m[x==="y"?"top":"left"],S,S-m[x==="y"?"bottom":"right"]);s&&(b=f(h,b)),l&&(y=f(g,y));let v=d.fn({...t,[h]:b,[g]:y});return{...v,data:{x:v.x-o,y:v.y-n,enabled:{[h]:s,[g]:l}}}}}},WP=function(e){return e===void 0&&(e={}),{options:e,fn(t){var o,n;let{x:r,y:i,placement:s,rects:l,middlewareData:d}=t,{offset:p=0,mainAxis:u=!0,crossAxis:m=!0}=ei(e,t),g={x:r,y:i},h=_n(s),b=vf(h),y=g[b],f=g[h],v=ei(p,t),x=typeof v=="number"?{mainAxis:v,crossAxis:0}:{mainAxis:(o=v.mainAxis)!=null?o:0,crossAxis:(n=v.crossAxis)!=null?n:0};if(u){let R=b==="y"?"height":"width",_=l.reference[b]-l.floating[R]+x.mainAxis,E=l.reference[b]+l.reference[R]-x.mainAxis;y<_?y=_:y>E&&(y=E)}if(m){var S,w;let R=b==="y"?"width":"height",_=zP.has(zo(s)),E=l.reference[h]-l.floating[R]+(_&&((S=d.offset)==null?void 0:S[h])||0)+(_?0:x.crossAxis),P=l.reference[h]+l.reference[R]+(_?0:((w=d.offset)==null?void 0:w[h])||0)-(_?x.crossAxis:0);f<E?f=E:f>P&&(f=P)}return{[b]:y,[h]:f}}}},GP=function(e){return e===void 0&&(e={}),{name:"size",options:e,async fn(t){let{placement:o,rects:n,platform:r,elements:i}=t,{apply:s=()=>{},...l}=ei(e,t),d=await r.detectOverflow(t,l),p=zo(o),u=zn(o),m=_n(o)==="y",{width:g,height:h}=n.floating,b,y;p==="top"||p==="bottom"?(b=p,y=u===(await(r.isRTL==null?void 0:r.isRTL(i.floating))?"start":"end")?"left":"right"):(y=p,b=u==="end"?"top":"bottom");let f=h-d.top-d.bottom,v=g-d.left-d.right,x=ws(h-d[b],f),S=ws(g-d[y],v),w=t.middlewareData.shift,R=!w,_=x,E=S;w!=null&&w.enabled.x&&(E=v),w!=null&&w.enabled.y&&(_=f),R&&!u&&(m?E=g-2*Ir(d.left,d.right):_=h-2*Ir(d.top,d.bottom)),await s({...t,availableWidth:E,availableHeight:_});let P=await r.getDimensions(i.floating);return g!==P.width||h!==P.height?{reset:{rects:!0}}:{}}}}});function KP(e){let t=ro(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=We(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n,l=Cs(o)!==i||Cs(n)!==s;return l&&(o=i,n=s),{width:o,height:n,$:l}}function jw(e){return Le(e)?e:e.contextElement}function cl(e){let t=jw(e);if(!We(t))return Jr(1);let o=t.getBoundingClientRect(),{width:n,height:r,$:i}=KP(t),s=(i?Cs(o.width):o.width)/n,l=(i?Cs(o.height):o.height)/r;return(!s||!Number.isFinite(s))&&(s=1),(!l||!Number.isFinite(l))&&(l=1),{x:s,y:l}}function XP(e){let t=et(e);return!tf()||!t.visualViewport?RK:{x:t.visualViewport.offsetLeft,y:t.visualViewport.offsetTop}}function SK(e,t,o){return t===void 0&&(t=!1),!!o&&t&&o===et(e)}function La(e,t,o,n){t===void 0&&(t=!1),o===void 0&&(o=!1);let r=e.getBoundingClientRect(),i=jw(e),s=Jr(1);t&&(n?Le(n)&&(s=cl(n)):s=cl(e));let l=SK(i,o,n)?XP(i):Jr(0),d=(r.left+l.x)/s.x,p=(r.top+l.y)/s.y,u=r.width/s.x,m=r.height/s.y;if(i&&n){let g=et(i),h=Le(n)?et(n):n,b=g,y=of(b);for(;y&&h!==b;){let f=cl(y),v=y.getBoundingClientRect(),x=ro(y),S=v.left+(y.clientLeft+parseFloat(x.paddingLeft))*f.x,w=v.top+(y.clientTop+parseFloat(x.paddingTop))*f.y;d*=f.x,p*=f.y,u*=f.x,m*=f.y,d+=S,p+=w,b=et(y),y=of(b)}}return Fi({width:u,height:m,x:d,y:p})}function lg(e,t){let o=zd(e).scrollLeft;return t?t.left+o:La(Kr(e)).left+o}function ZP(e,t){let o=e.getBoundingClientRect(),n=o.left+t.scrollLeft-lg(e,o),r=o.top+t.scrollTop;return{x:n,y:r}}function _K(e){let{elements:t,rect:o,offsetParent:n,strategy:r}=e,i=r==="fixed",s=Kr(n),l=t?Bd(t.floating):!1;if(n===s||l&&i)return o;let d={scrollLeft:0,scrollTop:0},p=Jr(1),u=Jr(0),m=We(n);if((m||!i)&&((no(n)!=="body"||ya(s))&&(d=zd(n)),m)){let h=La(n);p=cl(n),u.x=h.x+n.clientLeft,u.y=h.y+n.clientTop}let g=s&&!m&&!i?ZP(s,d):Jr(0);return{width:o.width*p.x,height:o.height*p.y,x:o.x*p.x-d.scrollLeft*p.x+u.x+g.x,y:o.y*p.y-d.scrollTop*p.y+u.y+g.y}}function EK(e){return e.getClientRects?Array.from(e.getClientRects()):[]}function kK(e){let t=zd(e),o=e.ownerDocument.body,n=Ir(e.scrollWidth,e.clientWidth,o.scrollWidth,o.clientWidth),r=Ir(e.scrollHeight,e.clientHeight,o.scrollHeight,o.clientHeight),i=-t.scrollLeft+lg(e),s=-t.scrollTop;return ro(o).direction==="rtl"&&(i+=Ir(e.clientWidth,o.clientWidth)-n),{width:n,height:r,x:i,y:s}}function PK(e,t,o){o===void 0&&(o="viewport");let n=o==="layoutViewport",r=et(e),i=Kr(e),s=r.visualViewport,l=i.clientWidth,d=i.clientHeight,p=0,u=0;if(s){let g=!tf()||t==="fixed";n?g||(p=-s.offsetLeft,u=-s.offsetTop):(l=s.width,d=s.height,g&&(p=s.offsetLeft,u=s.offsetTop))}if(lg(i)<=0){let g=i.ownerDocument,h=g.body,b=getComputedStyle(h),y=g.compatMode==="CSS1Compat"&&parseFloat(b.marginLeft)+parseFloat(b.marginRight)||0,f=Math.abs(i.clientWidth-h.clientWidth-y),v=getComputedStyle(i).scrollbarGutter==="stable both-edges"?f/2:f;v<=IK&&(l-=v)}return{width:l,height:d,x:p,y:u}}function TK(e,t){let o=La(e,!0,t==="fixed"),n=o.top+e.clientTop,r=o.left+e.clientLeft,i=cl(e),s=e.clientWidth*i.x,l=e.clientHeight*i.y,d=r*i.x,p=n*i.y;return{width:s,height:l,x:d,y:p}}function qP(e,t,o){let n;if(t==="viewport"||t==="layoutViewport")n=PK(e,o,t);else if(t==="document")n=kK(Kr(e));else if(Le(t))n=TK(t,o);else{let r=XP(e);n={x:t.x-r.x,y:t.y-r.y,width:t.width,height:t.height}}return Fi(n)}function AK(e,t){let o=t.get(e);if(o)return o;let n=_r(e,[],!1).filter(l=>Le(l)&&no(l)!=="body"),r=null,i=ro(e).position==="fixed",s=i?Sr(e):e;for(;Le(s)&&!Er(s);){let l=ro(s),d=ef(s),p=r?r.position:i?"fixed":"";!d&&(p==="fixed"||p==="absolute"&&l.position==="static")?n=n.filter(m=>m!==s):r=l,s=Sr(s)}return t.set(e,n),n}function MK(e){let{element:t,boundary:o,rootBoundary:n,strategy:r}=e,s=[...o==="clippingAncestors"?Bd(t)?[]:AK(t,this._c):[].concat(o),n],l=qP(t,s[0],r),d=l.top,p=l.right,u=l.bottom,m=l.left;for(let g=1;g<s.length;g++){let h=qP(t,s[g],r);d=Ir(h.top,d),p=ws(h.right,p),u=ws(h.bottom,u),m=Ir(h.left,m)}return{width:p-m,height:u-d,x:m,y:d}}function NK(e){let{width:t,height:o}=KP(e);return{width:t,height:o}}function DK(e,t,o){let n=We(t),r=Kr(t),i=o==="fixed",s=La(e,!0,i,t),l={scrollLeft:0,scrollTop:0},d=Jr(0);if((n||!i)&&((no(t)!=="body"||ya(r))&&(l=zd(t)),n)){let g=La(t,!0,i,t);d.x=g.x+t.clientLeft,d.y=g.y+t.clientTop}!n&&r&&(d.x=lg(r));let p=r&&!n&&!i?ZP(r,l):Jr(0),u=s.left+l.scrollLeft-d.x-p.x,m=s.top+l.scrollTop-d.y-p.y;return{x:u,y:m,width:s.width,height:s.height}}function Uw(e){return ro(e).position==="static"}function YP(e,t){if(!We(e)||ro(e).position==="fixed")return null;if(t)return t(e);let o=e.offsetParent;return Kr(e)===o&&(o=o.ownerDocument.body),o}function QP(e,t){let o=et(e);if(Bd(e))return o;if(!We(e)){let r=Sr(e);for(;r&&!Er(r);){if(Le(r)&&!Uw(r))return r;r=Sr(r)}return o}let n=YP(e,t);for(;n&&vI(n)&&Uw(n);)n=YP(n,t);return n&&Er(n)&&Uw(n)&&!ef(n)?o:n||wI(e)||o}function LK(e){return ro(e).direction==="rtl"}function JP(e,t){return e.x===t.x&&e.y===t.y&&e.width===t.width&&e.height===t.height}function VK(e,t,o){let n=null,r,i=Kr(e);function s(){var u;clearTimeout(r),(u=n)==null||u.disconnect(),n=null}function l(u,m){u===void 0&&(u=!1),m===void 0&&(m=1),s();let g=e.getBoundingClientRect(),{left:h,top:b,width:y,height:f}=g;if(u||t(),!y||!f)return;let v=Vi(b),x=Vi(i.clientWidth-(h+y)),S=Vi(i.clientHeight-(b+f)),w=Vi(h),_={rootMargin:-v+"px "+-x+"px "+-S+"px "+-w+"px",threshold:Ir(0,ws(1,m))||1},E=!0;function P(M){let T=M[0].intersectionRatio;if(!JP(g,e.getBoundingClientRect()))return l();if(T!==m){if(!E)return l();T?l(!1,T):r=setTimeout(()=>{l(!1,1e-7)},1e3)}E=!1}try{n=new IntersectionObserver(P,{..._,root:i.ownerDocument})}catch{n=new IntersectionObserver(P,_)}n.observe(e)}let d=et(e),p=()=>l(o);return d.addEventListener("resize",p),l(!0),()=>{d.removeEventListener("resize",p),s()}}function bp(e,t,o,n){n===void 0&&(n={});let{ancestorScroll:r=!0,ancestorResize:i=!0,elementResize:s=typeof ResizeObserver=="function",layoutShift:l=typeof IntersectionObserver=="function",animationFrame:d=!1}=n,p=jw(e),u=r||i?[...p?_r(p):[],...t?_r(t):[]]:[];u.forEach(v=>{r&&v.addEventListener("scroll",o),i&&v.addEventListener("resize",o)});let m=p&&l?VK(p,o,i):null,g=-1,h=null;s&&(h=new ResizeObserver(v=>{let[x]=v;x&&x.target===p&&h&&t&&(h.unobserve(t),cancelAnimationFrame(g),g=requestAnimationFrame(()=>{var S;(S=h)==null||S.observe(t)})),o()}),p&&!d&&h.observe(p),t&&h.observe(t));let b,y=d?La(e):null;d&&f();function f(){let v=La(e);y&&!JP(y,v)&&o(),y=v,b=requestAnimationFrame(f)}return o(),()=>{var v;u.forEach(x=>{r&&x.removeEventListener("scroll",o),i&&x.removeEventListener("resize",o)}),m?.(),(v=h)==null||v.disconnect(),h=null,d&&cancelAnimationFrame(b)}}var RK,IK,OK,hp,eT,tT,oT,nT,rT,dg,Ww=c(()=>{"use strict";$P();ti();Rt();Rt();RK=Jr(0);IK=25;OK=async function(e){let t=this.getOffsetParent||QP,o=this.getDimensions,n=await o(e.floating);return{reference:DK(e.reference,await t(e.floating),e.strategy),floating:{x:0,y:0,width:n.width,height:n.height}}};hp={convertOffsetParentRelativeRectToViewportRelativeRect:_K,getDocumentElement:Kr,getClippingRect:MK,getOffsetParent:QP,getElementRects:OK,getClientRects:EK,getDimensions:NK,getScale:cl,isElement:Le,isRTL:LK};eT=UP,tT=jP,oT=BP,nT=GP,rT=WP,dg=(e,t,o)=>{let n=new Map,r=o??{},i={...hp,...r.platform,_c:n};return HP(e,t,{...r,platform:i})}});function ug(e,t){if(e===t)return!0;if(typeof e!=typeof t)return!1;if(typeof e=="function"&&e.toString()===t.toString())return!0;let o,n,r;if(e&&t&&typeof e=="object"){if(Array.isArray(e)){if(o=e.length,o!==t.length)return!1;for(n=o;n--!==0;)if(!ug(e[n],t[n]))return!1;return!0}if(r=Object.keys(e),o=r.length,o!==Object.keys(t).length)return!1;for(n=o;n--!==0;)if(!{}.hasOwnProperty.call(t,r[n]))return!1;for(n=o;n--!==0;){let i=r[n];if(!(i==="_owner"&&e.$$typeof)&&!ug(e[i],t[i]))return!1}return!0}return e!==e&&t!==t}function cT(e){return typeof window>"u"?1:(e.ownerDocument.defaultView||window).devicePixelRatio||1}function iT(e,t){let o=cT(e);return Math.round(t*o)/o}function Gw(e){let t=fo.useRef(e);return pg(()=>{t.current=e}),t}function lT(e){e===void 0&&(e={});let{placement:t="bottom",strategy:o="absolute",middleware:n=[],platform:r,elements:{reference:i,floating:s}={},transform:l=!0,whileElementsMounted:d,open:p}=e,[u,m]=fo.useState({x:0,y:0,strategy:o,placement:t,middlewareData:{},isPositioned:!1}),[g,h]=fo.useState(n);ug(g,n)||h(n);let[b,y]=fo.useState(null),[f,v]=fo.useState(null),x=fo.useCallback(z=>{z!==_.current&&(_.current=z,y(z))},[]),S=fo.useCallback(z=>{z!==E.current&&(E.current=z,v(z))},[]),w=i||b,R=s||f,_=fo.useRef(null),E=fo.useRef(null),P=fo.useRef(u),M=d!=null,T=Gw(d),D=Gw(r),L=Gw(p),k=fo.useCallback(()=>{if(!_.current||!E.current)return;let z={placement:t,strategy:o,middleware:g};D.current&&(z.platform=D.current),dg(_.current,E.current,z).then(F=>{let B={...F,isPositioned:L.current!==!1};A.current&&!ug(P.current,B)&&(P.current=B,aT.flushSync(()=>{m(B)}))})},[g,t,o,D,L]);pg(()=>{p===!1&&P.current.isPositioned&&(P.current.isPositioned=!1,m(z=>({...z,isPositioned:!1})))},[p]);let A=fo.useRef(!1);pg(()=>(A.current=!0,()=>{A.current=!1}),[]),pg(()=>{if(w&&(_.current=w),R&&(E.current=R),w&&R){if(T.current)return T.current(w,R,k);k()}},[w,R,k,T,M]);let O=fo.useMemo(()=>({reference:_,floating:E,setReference:x,setFloating:S}),[x,S]),V=fo.useMemo(()=>({reference:w,floating:R}),[w,R]),Q=fo.useMemo(()=>{let z={position:o,left:0,top:0};if(!V.floating)return z;let F=iT(V.floating,u.x),B=iT(V.floating,u.y);return l?{...z,transform:"translate("+F+"px, "+B+"px)",...cT(V.floating)>=1.5&&{willChange:"transform"}}:{position:o,left:F,top:B}},[o,l,V.floating,u.x,u.y]);return fo.useMemo(()=>({...u,update:k,refs:O,elements:V,floatingStyles:Q}),[u,k,O,V,Q])}var fo,sT,aT,HK,BK,pg,$w,qw,Yw,Kw,Xw,Zw=c(()=>{"use strict";Ww();Ww();fo=a(I(),1),sT=a(I(),1),aT=a(or(),1),HK=typeof document<"u",BK=function(){},pg=HK?sT.useLayoutEffect:BK;$w=(e,t)=>{let o=eT(e);return{name:o.name,fn:o.fn,options:[e,t]}},qw=(e,t)=>{let o=tT(e);return{name:o.name,fn:o.fn,options:[e,t]}},Yw=(e,t)=>({fn:rT(e).fn,options:[e,t]}),Kw=(e,t)=>{let o=oT(e);return{name:o.name,fn:o.fn,options:[e,t]}},Xw=(e,t)=>{let o=nT(e);return{name:o.name,fn:o.fn,options:[e,t]}}});var Go=c(()=>{"use strict";r5();F5();Mf();H5();z5();U5();kP();IP();PP();AP();NP();DP();LP();Zw()});function fg(){let e=mg.useContext(Qw);if(e===void 0)throw new Error(Te(26));return e}var mg,Qw,gg=c(()=>{"use strict";"use client";Ht();mg=a(I(),1),Qw=mg.createContext(void 0)});function zK(e){return We(e)&&e.tagName==="INPUT"}function e1(e){return!!(zK(e)&&e.selectionStart!=null||We(e)&&e.tagName==="TEXTAREA")}function t1(e,t,o,n){if(!e||!t||!t.scrollTo)return;let r=e.scrollLeft,i=e.scrollTop,s=e.clientWidth<e.scrollWidth,l=e.clientHeight<e.scrollHeight;if(s&&n!=="vertical"){let d=dT(e,t,"left"),p=hg(e),u=hg(t);o==="ltr"&&(d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight?r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight:d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft&&(r=d-u.scrollMarginLeft-p.scrollPaddingLeft)),o==="rtl"&&(d-u.scrollMarginLeft<e.scrollLeft+p.scrollPaddingLeft?r=d-u.scrollMarginLeft-p.scrollPaddingLeft:d+t.offsetWidth+u.scrollMarginRight>e.scrollLeft+e.clientWidth-p.scrollPaddingRight&&(r=d+t.offsetWidth+u.scrollMarginRight-e.clientWidth+p.scrollPaddingRight))}if(l&&n!=="horizontal"){let d=dT(e,t,"top"),p=hg(e),u=hg(t);d-u.scrollMarginTop<e.scrollTop+p.scrollPaddingTop?i=d-u.scrollMarginTop-p.scrollPaddingTop:d+t.offsetHeight+u.scrollMarginBottom>e.scrollTop+e.clientHeight-p.scrollPaddingBottom&&(i=d+t.offsetHeight+u.scrollMarginBottom-e.clientHeight+p.scrollPaddingBottom)}e.scrollTo({left:r,top:i,behavior:"auto"})}function dT(e,t,o){let n=o==="left"?"offsetLeft":"offsetTop",r=0;for(;t.offsetParent&&(r+=t[n],t.offsetParent!==e);)t=t.offsetParent;return r}function hg(e){let t=getComputedStyle(e);return{scrollMarginTop:parseFloat(t.scrollMarginTop)||0,scrollMarginRight:parseFloat(t.scrollMarginRight)||0,scrollMarginBottom:parseFloat(t.scrollMarginBottom)||0,scrollMarginLeft:parseFloat(t.scrollMarginLeft)||0,scrollPaddingTop:parseFloat(t.scrollPaddingTop)||0,scrollPaddingRight:parseFloat(t.scrollPaddingRight)||0,scrollPaddingBottom:parseFloat(t.scrollPaddingBottom)||0,scrollPaddingLeft:parseFloat(t.scrollPaddingLeft)||0}}var bg,xg,yg,vg,wg,Cg,ll,Jw,pT,xp=c(()=>{"use strict";Rt();en();bg="ArrowUp",xg="ArrowDown",yg="ArrowLeft",vg="ArrowRight",wg="Home",Cg="End",ll=new Set([bg,xg,yg,vg,wg,Cg]),Jw="Shift",pT=[Jw,"Control","Alt","Meta"]});var uT,Rg=c(()=>{"use strict";uT="--nested-dialogs"});var Mme,Nme,Dme,Ome,mT,Sg=c(()=>{"use strict";be();Mme=N.open,Nme=N.closed,Dme=N.startingStyle,Ome=N.endingStyle,mT="data-nested-dialog-open"});var _g,r1=c(()=>{"use strict";Gt();be();Sg();_g={...Bo,...uo,nestedDialogOpen(e){return e?{[mT]:""}:null}}});var fT,gT,hT,bT=c(()=>{"use strict";"use client";fT=a(I(),1);Go();Yr();Ee();gg();ni();xp();jn();Rg();r1();gT=a(C(),1),hT=fT.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,initialFocus:l,...d}=t,p=Io(),u=p.useState("descriptionElementId"),m=p.useState("disablePointerDismissal"),g=p.useState("floatingRootContext"),h=p.useState("popupProps"),b=p.useState("modal"),y=p.useState("mounted"),f=p.useState("nested"),v=p.useState("nestedOpenDialogCount"),x=p.useState("open"),S=p.useState("openMethod"),w=p.useState("titleElementId"),R=p.useState("transitionStatus"),_=p.useState("role"),E=g.useState("floatingId");fg(),Ao({open:x,ref:p.context.popupRef,onComplete(){x&&p.context.onOpenChangeComplete?.(!0)}});let P=l===void 0?X5(p.context.popupRef):l,M=v>0,T=p.useStateSetter("popupElement"),L=ee("div",t,{state:{open:x,nested:f,transitionStatus:R,nestedDialogOpen:M},props:[h,{id:E,"aria-labelledby":w,"aria-describedby":u,role:_,...Es,hidden:!y,onKeyDown(k){ll.has(k.key)&&k.stopPropagation()},style:{[uT]:v}},d],ref:[o,p.context.popupRef,T],stateAttributesMapping:_g});return(0,gT.jsx)(Aa,{context:g,openInteractionType:S,disabled:!y,closeOnFocusOut:!m,initialFocus:P,returnFocus:s,modal:b!==!1,restoreFocus:"popup",children:L})})});function Is(e){return Uc(19)?e:e?"true":void 0}var yp=c(()=>{"use strict";qm()});var xT,yT,dl,Eg=c(()=>{"use strict";xT=a(I(),1),yT=a(C(),1),dl=xT.forwardRef(function(t,o){let{cutout:n,...r}=t,i;if(n){let s=n.getBoundingClientRect();i=`polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${s.left}px ${s.top}px,${s.left}px ${s.bottom}px,${s.right}px ${s.bottom}px,${s.right}px ${s.top}px,${s.left}px ${s.top}px)`}return(0,yT.jsx)("div",{ref:o,role:"presentation","data-base-ui-inert":"",...r,style:{position:"fixed",inset:0,userSelect:"none",WebkitUserSelect:"none",clipPath:i}})})});var vT,vp,wT,CT=c(()=>{"use strict";"use client";vT=a(I(),1);yp();Go();Yr();gg();Eg();vp=a(C(),1),wT=vT.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Io(),s=i.useState("mounted"),l=i.useState("modal"),d=i.useState("open");return s||n?(0,vp.jsx)(Qw.Provider,{value:n,children:(0,vp.jsxs)(Pa,{ref:o,...r,children:[s&&l===!0&&(0,vp.jsx)(dl,{ref:i.context.internalBackdropRef,inert:Is(!d)}),t.children]})}):null})});function kg(e,t){return ya(e)?e:t}function ET(e,t,o){return/hidden|clip/.test(e.getComputedStyle(kg(t,o)).overflowY)}function UK(e){if(typeof document>"u")return!1;let t=Pe(e);return et(t).innerWidth-t.documentElement.clientWidth>0}function jK(e){if(!(typeof CSS<"u"&&CSS.supports&&CSS.supports("scrollbar-gutter","stable"))||typeof document>"u")return!1;let o=Pe(e),n=o.documentElement,r=o.body,i=kg(n,r),s=i.style.overflowY,l=n.style.scrollbarGutter;n.style.scrollbarGutter="stable",i.style.overflowY="scroll";let d=i.offsetWidth;i.style.overflowY="hidden";let p=i.offsetWidth;return i.style.overflowY=s,n.style.scrollbarGutter=l,d===p}function WK(e){let t=Pe(e),o=t.documentElement,n=t.body,r=kg(o,n),i={overflowY:r.style.overflowY,overflowX:r.style.overflowX};return Object.assign(r.style,{overflowY:"hidden",overflowX:"hidden"}),()=>{Object.assign(r.style,i)}}function GK(e){let t=Pe(e),o=t.documentElement,n=t.body,r=et(o),i=0,s=0,l=!1,d=nr.create();if(rt.engine.webkit&&(r.visualViewport?.scale??1)!==1)return()=>{};function p(){let h=r.getComputedStyle(o),b=r.getComputedStyle(n),v=(h.scrollbarGutter||"").includes("both-edges")?"stable both-edges":"stable";i=o.scrollTop,s=o.scrollLeft,RT={scrollbarGutter:o.style.scrollbarGutter,overflowY:o.style.overflowY,overflowX:o.style.overflowX},_T=o.style.scrollBehavior,ST={position:n.style.position,height:n.style.height,width:n.style.width,boxSizing:n.style.boxSizing,overflowY:n.style.overflowY,overflowX:n.style.overflowX,scrollBehavior:n.style.scrollBehavior};let x=o.scrollHeight>o.clientHeight,S=o.scrollWidth>o.clientWidth,w=h.overflowY==="scroll"||b.overflowY==="scroll",R=h.overflowX==="scroll"||b.overflowX==="scroll",_=Math.max(0,r.innerWidth-n.clientWidth),E=Math.max(0,r.innerHeight-n.clientHeight),P=parseFloat(b.marginTop)+parseFloat(b.marginBottom),M=parseFloat(b.marginLeft)+parseFloat(b.marginRight),T=kg(o,n);if(l=jK(e),l){o.style.scrollbarGutter=v,T.style.overflowY="hidden",T.style.overflowX="hidden";return}Object.assign(o.style,{scrollbarGutter:v,overflowY:"hidden",overflowX:"hidden"}),(x||w)&&(o.style.overflowY="scroll"),(S||R)&&(o.style.overflowX="scroll"),Object.assign(n.style,{position:"relative",height:P||E?`calc(100dvh - ${P+E}px)`:"100dvh",width:M||_?`calc(100vw - ${M+_}px)`:"100vw",boxSizing:"border-box",overflowY:"hidden",overflowX:"hidden",scrollBehavior:"unset"}),n.scrollTop=i,n.scrollLeft=s,o.setAttribute("data-base-ui-scroll-locked",""),o.style.scrollBehavior="unset"}function u(){Object.assign(o.style,RT),Object.assign(n.style,ST),l||(o.scrollTop=i,o.scrollLeft=s,o.removeAttribute("data-base-ui-scroll-locked"),o.style.scrollBehavior=_T)}function m(){u(),d.request(p)}p();let g=Ne(r,"resize",m);return()=>{d.cancel(),u(),typeof r.removeEventListener=="function"&&g()}}function Ig(e=!0,t=null){U(()=>{if(e)return $K.acquire(t)},[e,t])}var RT,ST,_T,i1,$K,s1=c(()=>{"use strict";"use client";Rt();Zr();Sn();mo();Ae();Po();Qr();RT={},ST={},_T="";i1=class{lockCount=0;restore=null;timeoutLock=pn.create();timeoutUnlock=pn.create();acquire(t){return this.lockCount+=1,this.lockCount===1&&this.restore===null&&this.timeoutLock.start(0,()=>this.lock(t)),this.release}release=()=>{this.lockCount-=1,this.lockCount===0&&this.restore&&this.timeoutUnlock.start(0,this.unlock)};unlock=()=>{this.lockCount===0&&this.restore&&(this.restore?.(),this.restore=null)};lock(t){if(this.lockCount===0||this.restore!==null)return;let o=Pe(t),n=o.documentElement,r=o.body,i=et(n);if(ET(i,n,r)){let l=new i.MutationObserver(()=>{ET(i,n,r)||(l.disconnect(),this.restore=null,this.lock(t))}),d={attributes:!0};l.observe(n,d),l.observe(r,d),this.restore=()=>l.disconnect();return}let s=rt.os.ios||!UK(t);this.restore=s?WK(t):GK(t)}},$K=new i1});function kT({store:e,parentContext:t,isDrawer:o}){let n=e.useState("open"),r=e.useState("mounted"),i=e.useState("disablePointerDismissal"),s=e.useState("modal"),l=e.useState("popupElement"),d=e.useState("floatingRootContext"),[p,u]=a1.useState(0),[m,g]=a1.useState(0),h=p===0,b=zi(d,{outsidePressEvent(){return e.context.internalBackdropRef.current||e.context.backdropRef.current?"intentional":{mouse:s==="trap-focus"?"sloppy":"intentional",touch:"sloppy"}},outsidePress(y){if(!e.context.outsidePressEnabledRef.current||"button"in y&&y.button!==0)return!1;if("touches"in y){if(y.type==="touchend"){if(y.changedTouches.length!==1||y.touches.length!==0)return!1}else if(y.touches.length!==1)return!1}let f=qe(y);if(h&&!i){if(s){let v=e.context.internalBackdropRef.current,x=e.context.backdropRef.current;return v||x?v===f||x===f||ae(f,l)&&!f?.hasAttribute("data-base-ui-portal"):!0}return!0}return!1},escapeKey:h});return Ig(n&&s===!0,l),e.useContextCallback("onNestedDialogOpen",(y,f)=>{!e.select("open")&&!e.select("mounted")||(u(y),g(f))}),U(()=>{!n&&!r&&(u(0),g(0))},[n,r]),U(()=>(t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(p+1,m+(o?1:0)),()=>{t?.onNestedDialogOpen&&n&&t.onNestedDialogOpen(0,0)}),[o,n,p,m,t]),Uf(e,{activeTriggerProps:b.reference,inactiveTriggerProps:b.trigger,popupProps:b.floating,nestedOpenDialogCount:p,nestedOpenDrawerCount:m}),null}var a1,IT=c(()=>{"use strict";"use client";a1=a(I(),1);Ae();s1();Go();en();jn()});var pl,c1=c(()=>{"use strict";Da();pl=class extends kn{setState(t){}update(t){}set(t,o){}notifyAll(){}}});function TT(){let e=new ri;return new pl(Object.freeze(AT(void 0,e)),Object.freeze(MT(e)),PT)}function AT(e,t,o,n=!1){return{...Qf(t,o,n),modal:!0,disablePointerDismissal:!1,viewportElement:null,descriptionElementId:void 0,titleElementId:void 0,openMethod:null,nested:!1,nestedOpenDialogCount:0,nestedOpenDrawerCount:0,role:"dialog",...e}}function MT(e){return{popupRef:Pg.createRef(),backdropRef:Pg.createRef(),internalBackdropRef:Pg.createRef(),outsidePressEnabledRef:{current:!0},triggerElements:e,onOpenChange:void 0,onOpenChangeComplete:void 0}}var Pg,PT,Tg,l1=c(()=>{"use strict";Pg=a(I(),1);Da();c1();jn();PT={...Jf,modal:e=>e.modal,nested:e=>e.nested,nestedOpenDialogCount:e=>e.nestedOpenDialogCount,nestedOpenDrawerCount:e=>e.nestedOpenDrawerCount,disablePointerDismissal:e=>e.disablePointerDismissal,openMethod:e=>e.openMethod,descriptionElementId:e=>e.descriptionElementId,titleElementId:e=>e.titleElementId,viewportElement:e=>e.viewportElement,role:e=>e.role},Tg=class extends kn{constructor(t,o,n){let r=new ri,i=AT(t,r,o,n);super(i,MT(r),PT)}setOpen=(t,o)=>{o.preventUnmountOnClose=()=>{this.set("preventUnmountingOnClose",!0)},!t&&o.trigger==null&&this.state.activeTriggerId!=null&&(o.trigger=this.state.activeTriggerElement??void 0),this.context.onOpenChange?.(t,o),!o.isCanceled&&(this.state.floatingRootContext.dispatchOpenChange(t,o),this.update(Rw(this.state,t,o.trigger)))}}});function DT(e,t){let{children:o,open:n,defaultOpen:r=!1,onOpenChange:i,onOpenChangeComplete:s,disablePointerDismissal:l=!1,modal:d=!0,actionsRef:p,handle:u,triggerId:m,defaultTriggerId:g=null}=t,h=e==="drawer",b=e==="alert-dialog",y=b?!0:d,f=b||l,v=b?"alertdialog":"dialog",x=Io(!0),S=x!=null,w={modal:y,disablePointerDismissal:f,nested:S,role:v},R=Vf((D,L)=>new Tg({open:r,openProp:n,activeTriggerId:g,triggerIdProp:m,...w},D,L),!0);R.useControlledProp("openProp",n),R.useControlledProp("triggerIdProp",m),R.useSyncedValues(w),R.useContextCallback("onOpenChange",i),R.useContextCallback("onOpenChangeComplete",s);let _=R.useState("open"),E=R.useState("mounted"),P=R.useState("payload");Q5(R,_),Bf(R);let{forceUnmount:M}=zf(_,R);NT.useImperativeHandle(p,()=>({unmount:M,close:()=>R.setOpen(!1,ne(G.imperativeAction))}),[M,R]);let T=_||E||u!=null;return(0,wp.jsxs)(kv.Provider,{value:R,children:[u&&(0,wp.jsx)(Ff,{handle:u,store:R}),T&&(0,wp.jsx)(kT,{store:R,parentContext:x?.context,isDrawer:h}),typeof o=="function"?o({payload:P}):o]})}var NT,wp,OT=c(()=>{"use strict";"use client";NT=a(I(),1);IT();Yr();l1();gt();ct();jn();wp=a(C(),1)});var LT,VT=c(()=>{"use strict";"use client";rl();OT();LT=pp(function(t){return DT("dialog",t)})});var FT,HT,BT=c(()=>{"use strict";"use client";FT=a(I(),1);Ee();Yr();gg();r1();HT=FT.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=fg(),p=Io(),u=p.useState("open"),m=p.useState("nested"),g=p.useState("transitionStatus"),h=p.useState("nestedOpenDialogCount"),b=p.useState("mounted"),y=p.useStateSetter("viewportElement"),f=h>0;return ee("div",t,{enabled:d||b,state:{open:u,nested:m,transitionStatus:g,nestedDialogOpen:f},ref:[o,y],stateAttributesMapping:_g,props:[{role:"presentation",hidden:!b,style:{pointerEvents:u?void 0:"none"},children:s},l]})})});var zT,UT,jT=c(()=>{"use strict";"use client";zT=a(I(),1);Yr();Ee();Rn();UT=zT.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,d=Io(),p=Dt(s);return d.useSyncedValueWithCleanup("titleElementId",p),ee("h2",t,{ref:o,props:[{id:p},l]})})});function WT(e){let t=Cp.useRef(""),o=Cp.useCallback(r=>{r.defaultPrevented||(t.current=r.pointerType,e(r,r.pointerType))},[e]);return{onClick:Cp.useCallback(r=>{if(r.detail===0){e(r,"keyboard");return}"pointerType"in r?e(r,r.pointerType):e(r,t.current),t.current=""},[e]),onPointerDown:o}}var Cp,GT=c(()=>{"use strict";"use client";Cp=a(I(),1)});function fn(e,t){let o=$T.useRef(e),n=W(t);U(()=>{o.current!==e&&n(o.current),o.current=e},[e,n])}var $T,ul=c(()=>{"use strict";"use client";$T=a(I(),1);Ae();Ke()});function d1(e,t){let o=W((i,s)=>{(typeof e=="function"?e():e)||t(s||(rt.os.ios?"touch":""))}),{onClick:n,onPointerDown:r}=WT(o);return Rp.useMemo(()=>({onClick:n,onPointerDown:r}),[n,r])}function Ag(e){let[t,o]=Rp.useState(null),n=d1(e,o);return fn(e,r=>{r&&!e&&o(null)}),Rp.useMemo(()=>({openMethod:t,triggerProps:n}),[t,n])}var Rp,Mg=c(()=>{"use strict";"use client";Rp=a(I(),1);Ke();GT();Sn();ul()});var qT,YT,KT=c(()=>{"use strict";"use client";Ht();qT=a(I(),1);rl();Yr();sf();Ee();be();Rs();jn();Rn();Go();Mg();YT=$f(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,nativeButton:l=!0,id:d,payload:p,handle:u,...m}=t,g=Io(!0),b=eg(u)??g;if(!b)throw new Error(Te(79));let y=Dt(d),f=b.useState("floatingRootContext"),v=b.useState("isOpenedByTrigger",y),x=b.useState("triggerPopupId",y),S=qT.useRef(null),{registerTrigger:w,isMountedByThisTrigger:R}=Hf(y,S,b,{payload:p}),{getButtonProps:_,buttonRef:E}=io({disabled:s,native:l}),P=Bi(f),M=d1(()=>b.select("open"),L=>{b.set("openMethod",L)}),T={disabled:s,open:v},D=b.useState("triggerProps",R);return ee("button",t,{state:T,ref:[E,o,w,S],props:[P.reference,D,M,{[Pf]:"",id:y,"aria-haspopup":"dialog","aria-expanded":v,"aria-controls":x},m,_],stateAttributesMapping:xs})})});function XT(){return new Sp}var Sp,ZT=c(()=>{"use strict";l1();gt();ct();Nf();Sp=class extends el{constructor(){super(TT(),"Dialog",!1)}open(t){this.openByTrigger(t)}openWithPayload(t){let o=this.attachedStore;o!==null&&(o.set("payload",t),o.setOpen(!0,ne(G.imperativeAction)))}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var tn={};Mt(tn,{Backdrop:()=>xI,Close:()=>MI,Description:()=>VI,Handle:()=>Sp,Popup:()=>hT,Portal:()=>wT,Root:()=>LT,Title:()=>UT,Trigger:()=>YT,Viewport:()=>HT,createHandle:()=>XT});var QT=c(()=>{"use strict";yI();NI();FI();bT();CT();VT();BT();jT();KT();ZT()});var _ge,Ege,kge,Ige,p1=c(()=>{"use strict";be();_ge=N.open,Ege=N.closed,kge=N.startingStyle,Ige=N.endingStyle});var Ng=c(()=>{"use strict"});var Tge,Age,Mge,Nge,m1=c(()=>{"use strict";be();Tge=N.open,Age=N.closed,Mge=N.startingStyle,Nge=N.endingStyle});var Oge,f1=c(()=>{"use strict";be();Oge=$e.popupOpen});var Ps=c(()=>{"use strict";QT();p1();Ng();Rg();Sg();m1();f1()});var o2,ml,Dg=c(()=>{"use strict";o2=a(I(),1),ml=(0,o2.createContext)({})});function r2({title:e,...t}){let o=(0,n2.useMemo)(()=>({title:e}),[e]);return(0,g1.jsx)(tn.Root,{...t,children:(0,g1.jsx)(ml.Provider,{value:o,children:t.children})})}var n2,g1,i2=c(()=>{"use strict";Ps();n2=a(I(),1);Dg();g1=a(C(),1)});var s2,c2,a2,l2=c(()=>{"use strict";s2=a(I(),1);Ps();c2=a(C(),1),a2=(0,s2.forwardRef)(function(t,o){return(0,c2.jsx)(tn.Trigger,{ref:o,...t})})});function d2(e){var t,o,n="";if(typeof e=="string"||typeof e=="number")n+=e;else if(typeof e=="object")if(Array.isArray(e)){var r=e.length;for(t=0;t<r;t++)e[t]&&(o=d2(e[t]))&&(n&&(n+=" "),n+=o)}else for(o in e)e[o]&&(n&&(n+=" "),n+=o);return n}function qK(){for(var e,t,o=0,n="",r=arguments.length;o<r;o++)(e=arguments[o])&&(t=d2(e))&&(n&&(n+=" "),n+=t);return n}var K,Se=c(()=>{"use strict";K=qK});var si,_p=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3227b5ff3b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3227b5ff3b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .LFBHiG-backdrop {
    z-index: var(--wp-ui-dialog-z-index, initial);
    background-color: #00000059;
    position: fixed;
    inset: 0;

    &[data-starting-style], &[data-ending-style] {
      opacity: 0;
    }

    &[data-open] {
      opacity: 1;
    }

    @media not (prefers-reduced-motion) {
      transition: opacity .2s ease-out;
    }
  }

  .LFBHiG-popup {
    z-index: var(--wp-ui-dialog-z-index, initial);
    min-width: 384px;
    max-width: 90vw;
    max-height: 90vh;
    padding: calc(8 * var(--wpds-dimension-gap-xs));
    background-color: var(--wpds-color-background-surface-neutral-strong);
    border-radius: var(--wpds-border-radius-lg);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    line-height: var(--wpds-typography-line-height-md);
    color: var(--wpds-color-foreground-content-neutral);
    position: fixed;
    top: 50%;
    left: 50%;
    overflow: auto;
    transform: translate(-50%, -50%);

    &[data-starting-style], &[data-ending-style] {
      opacity: 0;
      transform: translate(-50%, -50%) scale(.9);
    }

    @media not (prefers-reduced-motion) {
      transition: opacity .2s cubic-bezier(1, 0, .2, 1), transform .2s cubic-bezier(1, 0, .2, 1);

      &[data-open] {
        transition: opacity .2s cubic-bezier(.29, 0, 0, 1), transform .2s cubic-bezier(.29, 0, 0, 1);
      }
    }

    &.LFBHiG-is-small {
      width: clamp(384px, 90vw, 384px);
    }

    &.LFBHiG-is-medium {
      width: clamp(384px, 90vw, 512px);
    }

    &.LFBHiG-is-large {
      width: clamp(384px, 90vw, 840px);
    }
  }

  .LFBHiG-header {
    margin-bottom: calc(4 * var(--wpds-dimension-gap-xs));
    justify-content: space-between;
    align-items: center;
    display: flex;
  }

  .LFBHiG-heading {
    font-size: var(--wpds-typography-font-size-xl);
    font-weight: 590;
    line-height: var(--wpds-typography-line-height-xl);
    color: var(--wpds-color-foreground-content-neutral);
    margin: 0;
  }

  .LFBHiG-footer {
    justify-content: flex-end;
    align-items: center;
    gap: calc(2 * var(--wpds-dimension-gap-xs));
    margin: calc(4 * var(--wpds-dimension-gap-xs)) 0 0 0;
    padding-top: calc(4 * var(--wpds-dimension-gap-xs));
    display: flex;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}si={backdrop:"LFBHiG-backdrop",footer:"LFBHiG-footer",header:"LFBHiG-header",heading:"LFBHiG-heading","is-large":"LFBHiG-is-large","is-medium":"LFBHiG-is-medium","is-small":"LFBHiG-is-small",popup:"LFBHiG-popup"}});var Og,Ep,p2,u2=c(()=>{"use strict";Og=a(I(),1);Se();Ps();_p();Dg();Ep=a(C(),1),p2=(0,Og.forwardRef)(function({className:t,size:o,children:n,...r},i){let{title:s}=(0,Og.useContext)(ml);return(0,Ep.jsxs)(tn.Portal,{children:[(0,Ep.jsx)(tn.Backdrop,{className:si.backdrop}),(0,Ep.jsx)(tn.Popup,{ref:i,className:K(si.popup,t,o&&si[`is-${o}`]),...r,"aria-labelledby":void 0,"aria-label":s,children:n})]})})});var m2,g2,f2,h2=c(()=>{"use strict";m2=a(I(),1);Se();_p();g2=a(C(),1),f2=(0,m2.forwardRef)(function({className:t,...o},n){return(0,g2.jsx)("div",{ref:n,className:K(si.header,t),...o})})});var Lg,x2,b2,y2=c(()=>{"use strict";Lg=a(I(),1);Ps();_p();Dg();x2=a(C(),1),b2=(0,Lg.forwardRef)(function(t,o){let{title:n}=(0,Lg.useContext)(ml);return(0,x2.jsx)(tn.Title,{ref:o,className:si.heading,...t,children:n})})});var De=Ct((nhe,v2)=>{"use strict";v2.exports=window.wp.element});var ge=Ct((rhe,w2)=>{"use strict";w2.exports=window.wp.primitives});var Vg,h1,kp,C2=c(()=>{"use strict";Vg=a(ge(),1),h1=a(C(),1),kp=(0,h1.jsx)(Vg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h1.jsx)(Vg.Path,{d:"M8.5 11H15.5M8.5 14.5H15.5M20.25 17.5V8.5C20.25 7.80964 19.6904 7.25 19 7.25H13.3463C12.8352 7.25 12.3755 6.93881 12.1857 6.46424L11.8143 5.53576C11.6245 5.06119 11.1648 4.75 10.6537 4.75H5C4.30964 4.75 3.75 5.30964 3.75 6V17.5C3.75 18.1904 4.30964 18.75 5 18.75H19C19.6904 18.75 20.25 18.1904 20.25 17.5Z"})})});var Fg,b1,x1,R2=c(()=>{"use strict";Fg=a(ge(),1),b1=a(C(),1),x1=(0,b1.jsx)(Fg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b1.jsx)(Fg.Path,{d:"M12 4V19M7 14L12 19L17 14"})})});var Hg,y1,Ip,S2=c(()=>{"use strict";Hg=a(ge(),1),y1=a(C(),1),Ip=(0,y1.jsx)(Hg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,y1.jsx)(Hg.Path,{d:"M20 12L5 12M10 7L5 12L10 17"})})});var Bg,v1,w1,_2=c(()=>{"use strict";Bg=a(ge(),1),v1=a(C(),1),w1=(0,v1.jsx)(Bg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v1.jsx)(Bg.Path,{d:"M17.25 6.75L6.5 17.5M10 6.75L17.25 6.75L17.25 14"})})});var zg,C1,R1,E2=c(()=>{"use strict";zg=a(ge(),1),C1=a(C(),1),R1=(0,C1.jsx)(zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C1.jsx)(zg.Path,{d:"M12 20L12 5M17 10L12 5L7 10"})})});var Pp,Tp,Ap,k2=c(()=>{"use strict";Pp=a(ge(),1),Tp=a(C(),1),Ap=(0,Tp.jsxs)(Pp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Tp.jsx)(Pp.Path,{d:"M16.25 9C16.25 6.65279 14.3472 4.75 12 4.75C9.65279 4.75 7.75 6.65279 7.75 9V12C7.75 13.6 7 15.25 5 15.25H19C17 15.25 16.25 13.6 16.25 12V9Z"}),(0,Tp.jsx)(Pp.Path,{d:"M12 19.25C12.6904 19.25 13.25 18.6904 13.25 18H10.75C10.75 18.6904 11.3096 19.25 12 19.25Z",fill:"currentColor"})]})});var Ug,S1,_1,I2=c(()=>{"use strict";Ug=a(ge(),1),S1=a(C(),1),_1=(0,S1.jsx)(Ug.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S1.jsx)(Ug.Path,{d:"M4.75 8.75H3.75V6C3.75 5.30964 4.30964 4.75 5 4.75H19C19.6904 4.75 20.25 5.30964 20.25 6V8.75H19.25M4.75 8.75V18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V8.75M4.75 8.75H19.25"})})});var jg,E1,Ui,P2=c(()=>{"use strict";jg=a(ge(),1),E1=a(C(),1),Ui=(0,E1.jsx)(jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E1.jsx)(jg.Path,{d:"M17 15.25L17.5858 14.6642C18.3668 13.8832 18.3668 12.6168 17.5858 11.8358L16.7071 10.9571C16.3166 10.5666 16.3166 9.93342 16.7071 9.54289L20 6.25C20.5523 5.69772 20.5523 4.80228 20 4.25C19.4477 3.69772 18.5523 3.69771 18 4.25L14.7071 7.54289C14.3166 7.93342 13.6834 7.93342 13.2929 7.54289L12.4142 6.66421C11.6332 5.88316 10.3668 5.88316 9.58579 6.66421L9 7.25M17 15.25L14.1213 18.1287C12.9497 19.3003 11.0503 19.3003 9.87868 18.1287L8 16.25M17 15.25L9 7.25M9 7.25L4 12.25L6 14.25M6 14.25L8 12.25M6 14.25L8 16.25M8 16.25L10 14.25"})})});var Mp,Np,k1,T2=c(()=>{"use strict";Mp=a(ge(),1),Np=a(C(),1),k1=(0,Np.jsxs)(Mp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Np.jsx)(Mp.Path,{d:"M4.75 7.25L4.75 18C4.75 18.6904 5.30964 19.25 6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.25V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25ZM19.25 7.25H4.75M7.25 10.75H9.25M11 10.75H13M14.75 10.75H16.75M7.25 14.5H9.25M11 14.5H13M14.75 14.5H16.75"}),(0,Np.jsx)(Mp.Path,{d:"M18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V7.25H19.25V6C19.25 5.30964 18.6904 4.75 18 4.75Z",fill:"currentColor"})]})});var Va,Fa,Wg,A2=c(()=>{"use strict";Va=a(ge(),1),Fa=a(C(),1),Wg=(0,Fa.jsxs)(Va.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Fa.jsx)(Va.Path,{d:"M4.75 6C4.75 5.30964 5.30964 4.75 6 4.75H9C9.69036 4.75 10.25 5.30964 10.25 6V9C10.25 9.69036 9.69036 10.25 9 10.25H6C5.30964 10.25 4.75 9.69036 4.75 9V6Z"}),(0,Fa.jsx)(Va.Path,{d:"M4.75 15C4.75 14.3096 5.30964 13.75 6 13.75H9C9.69036 13.75 10.25 14.3096 10.25 15V18C10.25 18.6904 9.69036 19.25 9 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15Z"}),(0,Fa.jsx)(Va.Path,{d:"M13.75 6C13.75 5.30964 14.3096 4.75 15 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V9C19.25 9.69036 18.6904 10.25 18 10.25H15C14.3096 10.25 13.75 9.69036 13.75 9V6Z"}),(0,Fa.jsx)(Va.Path,{d:"M13.75 15C13.75 14.3096 14.3096 13.75 15 13.75H18C18.6904 13.75 19.25 14.3096 19.25 15V18C19.25 18.6904 18.6904 19.25 18 19.25H15C14.3096 19.25 13.75 18.6904 13.75 18V15Z"})]})});var Gg,I1,P1,M2=c(()=>{"use strict";Gg=a(ge(),1),I1=a(C(),1),P1=(0,I1.jsx)(Gg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I1.jsx)(Gg.Path,{d:"M12 8L12 13M12 14.5L12 16M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})})});var $g,T1,Ts,N2=c(()=>{"use strict";$g=a(ge(),1),T1=a(C(),1),Ts=(0,T1.jsx)($g.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T1.jsx)($g.Path,{d:"M6.75 20V10M12 20V5M17.25 20V14"})})});var qg,A1,Ha,D2=c(()=>{"use strict";qg=a(ge(),1),A1=a(C(),1),Ha=(0,A1.jsx)(qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A1.jsx)(qg.Path,{d:"M7 12L10 15L17 8"})})});var Yg,M1,N1,O2=c(()=>{"use strict";Yg=a(ge(),1),M1=a(C(),1),N1=(0,M1.jsx)(Yg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M1.jsx)(Yg.Path,{d:"M8.5 10.5L12 13.5L15.5 10.5"})})});var Kg,D1,ji,L2=c(()=>{"use strict";Kg=a(ge(),1),D1=a(C(),1),ji=(0,D1.jsx)(Kg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,D1.jsx)(Kg.Path,{d:"M7 11L12 15L17 11"})})});var Xg,O1,Dp,V2=c(()=>{"use strict";Xg=a(ge(),1),O1=a(C(),1),Dp=(0,O1.jsx)(Xg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O1.jsx)(Xg.Path,{d:"M13.5 8.5L10.5 12L13.5 15.5"})})});var Zg,L1,Op,F2=c(()=>{"use strict";Zg=a(ge(),1),L1=a(C(),1),Op=(0,L1.jsx)(Zg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L1.jsx)(Zg.Path,{d:"M14 6.5L9 12L14 17.5"})})});var Qg,V1,Lp,H2=c(()=>{"use strict";Qg=a(ge(),1),V1=a(C(),1),Lp=(0,V1.jsx)(Qg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,V1.jsx)(Qg.Path,{d:"M10.5 8.5L13.5 12L10.5 15.5"})})});var Jg,F1,Vp,B2=c(()=>{"use strict";Jg=a(ge(),1),F1=a(C(),1),Vp=(0,F1.jsx)(Jg.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F1.jsx)(Jg.Path,{d:"M10 6.5L15 12L10 17.5"})})});var eh,H1,Ba,z2=c(()=>{"use strict";eh=a(ge(),1),H1=a(C(),1),Ba=(0,H1.jsx)(eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,H1.jsx)(eh.Path,{d:"M7.75 16.25L16.25 7.75M16.25 16.25L7.75 7.75"})})});var th,B1,z1,U2=c(()=>{"use strict";th=a(ge(),1),B1=a(C(),1),z1=(0,B1.jsx)(th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B1.jsx)(th.Path,{d:"M5 19L19 5M19 19L5 5"})})});var oh,U1,j1,j2=c(()=>{"use strict";oh=a(ge(),1),U1=a(C(),1),j1=(0,U1.jsx)(oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,U1.jsx)(oh.Path,{d:"M16.5 10.25C16.5 8.04086 14.7091 6.25 12.5 6.25C10.4456 6.25 8.75298 7.79872 8.5259 9.79233C8.35472 9.76448 8.17905 9.75 8 9.75C6.20507 9.75 4.75 11.2051 4.75 13C4.75 14.7949 6.20507 16.25 8 16.25H16.5C18.0188 16.25 19.25 15.0188 19.25 13.5C19.25 11.9812 18.0188 10.75 16.5 10.75L16.469 10.7502C16.4895 10.5863 16.5 10.4194 16.5 10.25Z"})})});var nh,W1,rh,W2=c(()=>{"use strict";nh=a(ge(),1),W1=a(C(),1),rh=(0,W1.jsx)(nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,W1.jsx)(nh.Path,{d:"M7.99997 7L3.70708 11.2929C3.31655 11.6834 3.31655 12.3166 3.70708 12.7071L7.99997 17M16 17L20.2929 12.7071C20.6834 12.3166 20.6834 11.6834 20.2929 11.2929L16 7",strokeLinejoin:"round"})})});var fl,gl,G1,G2=c(()=>{"use strict";fl=a(ge(),1),gl=a(C(),1),G1=(0,gl.jsxs)(fl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,gl.jsx)(fl.Path,{d:"M8 18.0476V16C8 14.8954 8.89543 14 10 14H14C15.1046 14 16 14.8954 16 16V18.0476"}),(0,gl.jsx)(fl.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99593 19.25 12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75Z",strokeLinejoin:"round"}),(0,gl.jsx)(fl.Path,{d:"M13.75 10C13.75 10.9665 12.9665 11.75 12 11.75C11.0335 11.75 10.25 10.9665 10.25 10C10.25 9.0335 11.0335 8.25 12 8.25C12.9665 8.25 13.75 9.0335 13.75 10Z"})]})});var ih,$1,Wi,$2=c(()=>{"use strict";ih=a(ge(),1),$1=a(C(),1),Wi=(0,$1.jsx)(ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,$1.jsx)(ih.Path,{d:"M8 12H12M8 9H16M4.75 16.25V6C4.75 5.30964 5.30964 4.75 6 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V15C19.25 15.6904 18.6904 16.25 18 16.25H8L5.62784 18.9871C5.32471 19.3369 4.75 19.1225 4.75 18.6596V16.25Z"})})});var Fp,Hp,q1,q2=c(()=>{"use strict";Fp=a(ge(),1),Hp=a(C(),1),q1=(0,Hp.jsxs)(Fp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Hp.jsx)(Fp.Path,{d:"M7.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V7.75"}),(0,Hp.jsx)(Fp.Path,{d:"M6 16.25H15C15.6904 16.25 16.25 15.6904 16.25 15V6C16.25 5.30964 15.6904 4.75 15 4.75L6 4.75C5.30964 4.75 4.75 5.30964 4.75 6L4.75 15C4.75 15.6904 5.30964 16.25 6 16.25Z"})]})});var sh,Y1,ah,Y2=c(()=>{"use strict";sh=a(ge(),1),Y1=a(C(),1),ah=(0,Y1.jsx)(sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Y1.jsx)(sh.Path,{d:"M20.25 8.5V7C20.25 6.30964 19.6904 5.75 19 5.75H5C4.30964 5.75 3.75 6.30964 3.75 7V8.5M20.25 8.5V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V8.5M20.25 8.5L12 14.5L3.75 8.5"})})});var ch,K1,lh,K2=c(()=>{"use strict";ch=a(ge(),1),K1=a(C(),1),lh=(0,K1.jsx)(ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,K1.jsx)(ch.Path,{d:"M12 9L12 14M12 15.5V17M11.1284 5.04947L3.83827 18.0097C3.46331 18.6763 3.94502 19.5 4.70985 19.5H19.2902C20.055 19.5 20.5367 18.6763 20.1617 18.0097L12.8716 5.04947C12.4893 4.36982 11.5107 4.36982 11.1284 5.04947Z"})})});var dh,X1,Z1,X2=c(()=>{"use strict";dh=a(ge(),1),X1=a(C(),1),Z1=(0,X1.jsx)(dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,X1.jsx)(dh.Path,{d:"M9.5 6.25H6.5C5.80964 6.25 5.25 6.80964 5.25 7.5V17.5C5.25 18.1904 5.80964 18.75 6.5 18.75H16.5C17.1904 18.75 17.75 18.1904 17.75 17.5V14.5M11.5 12.5L18.75 5.25M12.5 5.25H18.75V11.5"})})});var Bp,zp,ph,Z2=c(()=>{"use strict";Bp=a(ge(),1),zp=a(C(),1),ph=(0,zp.jsxs)(Bp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,zp.jsx)(Bp.Path,{d:"M14 4.75V7.75C14 8.44036 14.5596 9 15.25 9H18.25"}),(0,zp.jsx)(Bp.Path,{d:"M5.75 18L5.75 6C5.75 5.30964 6.30964 4.75 7 4.75H14L18.25 9V18C18.25 18.6904 17.6904 19.25 17 19.25H7C6.30964 19.25 5.75 18.6904 5.75 18Z",strokeLinejoin:"round"})]})});var uh,Q1,J1,Q2=c(()=>{"use strict";uh=a(ge(),1),Q1=a(C(),1),J1=(0,Q1.jsx)(uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,Q1.jsx)(uh.Path,{d:"M4.75 10V4.75H10M4.75 4.75L10 10M14 19.25H19.25V14M19.25 19.25L14 14"})})});var mh,e0,Gi,J2=c(()=>{"use strict";mh=a(ge(),1),e0=a(C(),1),Gi=(0,e0.jsx)(mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,e0.jsx)(mh.Path,{d:"M12 4.75C8.87453 4.75 6.21099 6.72773 5.19257 9.5M18.8074 14.5C19.0937 13.7207 19.25 12.8786 19.25 12C19.25 11.1214 19.0937 10.2793 18.8074 9.5C17.789 6.72773 15.1255 4.75 12 4.75M12 4.75C11 5.5 9 8.63218 9 12C9 15.3678 11 18.5 12 19.25M12 4.75C13 5.5 15 8.63218 15 12C15 15.3678 13 18.5 12 19.25M5.19257 9.5C4.90628 10.2793 4.75 11.1214 4.75 12C4.75 12.8786 4.90629 13.7207 5.19257 14.5C6.21099 17.2723 8.87453 19.25 12 19.25M12 19.25C15.1255 19.25 17.789 17.2723 18.8074 14.5M5.19257 9.5L18.8074 9.5M5.19257 14.5L18.8074 14.5",strokeLinejoin:"round"})})});var fh,t0,hl,eA=c(()=>{"use strict";fh=a(ge(),1),t0=a(C(),1),hl=(0,t0.jsx)(fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,t0.jsx)(fh.Path,{d:"M12 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V12M12 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V12M12 4.75V19.25M12 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V12M12 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V12M19.25 12H4.75"})})});var Up,jp,o0,tA=c(()=>{"use strict";Up=a(ge(),1),jp=a(C(),1),o0=(0,jp.jsxs)(Up.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,jp.jsx)(Up.Path,{d:"M4.75 11C4.75 10.3096 5.30964 9.75 6 9.75H13C13.6904 9.75 14.25 10.3096 14.25 11V18C14.25 18.6904 13.6904 19.25 13 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V11Z"}),(0,jp.jsx)(Up.Path,{d:"M9.75 6C9.75 5.30964 10.3096 4.75 11 4.75H18C18.6904 4.75 19.25 5.30964 19.25 6V13C19.25 13.6904 18.6904 14.25 18 14.25H11C10.3096 14.25 9.75 13.6904 9.75 13V6Z"})]})});var Wp,Gp,$p,oA=c(()=>{"use strict";Wp=a(ge(),1),Gp=a(C(),1),$p=(0,Gp.jsxs)(Wp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Gp.jsx)(Wp.Path,{d:"M9.75 10.25C9.75 9.00736 10.7574 8 12 8C13.2426 8 14.25 9.00736 14.25 10.25C14.25 11.4083 13.3748 12.3621 12.2496 12.4863C12.1124 12.5015 12 12.6119 12 12.75V14M12 15V16.5"}),(0,Gp.jsx)(Wp.Path,{d:"M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})]})});var gh,n0,bl,nA=c(()=>{"use strict";gh=a(ge(),1),n0=a(C(),1),bl=(0,n0.jsx)(gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,n0.jsx)(gh.Path,{d:"M13.75 19.25H19.25V8.5L12 5L4.75 8.5V19.25H10.25M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25"})})});var hh,r0,za,rA=c(()=>{"use strict";hh=a(ge(),1),r0=a(C(),1),za=(0,r0.jsx)(hh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,r0.jsx)(hh.Path,{d:"M19.25 14.2513L16.0707 11.0707C16.0317 11.0317 15.9683 11.0317 15.9293 11.0707L12.0584 14.9416C12.0245 14.9755 11.9713 14.9806 11.9316 14.9537L8.65791 12.7392C8.62313 12.7156 8.57736 12.7163 8.54332 12.7409L4.75 15.4808M19.25 14.2513V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V15.4808M19.25 14.2513V18C19.25 18.6904 18.6904 19.25 18 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V15.4808"})})});var bh,i0,s0,iA=c(()=>{"use strict";bh=a(ge(),1),i0=a(C(),1),s0=(0,i0.jsx)(bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,i0.jsx)(bh.Path,{d:"M12 16V11M12 9.5V8M19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12C4.75 7.99594 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12Z",strokeLinejoin:"round"})})});var xh,a0,c0,sA=c(()=>{"use strict";xh=a(ge(),1),a0=a(C(),1),c0=(0,a0.jsx)(xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,a0.jsx)(xh.Path,{d:"M11.75 12C11.75 13.7949 10.2949 15.25 8.5 15.25C6.70507 15.25 5.25 13.7949 5.25 12C5.25 10.2051 6.70507 8.75 8.5 8.75C10.2949 8.75 11.75 10.2051 11.75 12ZM11.75 12H15.75M19 12H16.25M15.75 12V15H16.25V12M15.75 12H16.25"})})});var yh,l0,d0,aA=c(()=>{"use strict";yh=a(ge(),1),l0=a(C(),1),d0=(0,l0.jsx)(yh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,l0.jsx)(yh.Path,{d:"M9.75 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V9.75M9.75 19.25H6C5.30964 19.25 4.75 18.6904 4.75 18V9.75M9.75 19.25V9.75M19.25 9.75V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V9.75M19.25 9.75H9.75M9.75 9.75H4.75"})})});var vh,p0,wh,cA=c(()=>{"use strict";vh=a(ge(),1),p0=a(C(),1),wh=(0,p0.jsx)(vh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,p0.jsx)(vh.Path,{d:"M10 17.5H21M6.5 12H17.5M3 6.5H14",strokeLinejoin:"round"})})});var Ch,u0,m0,lA=c(()=>{"use strict";Ch=a(ge(),1),u0=a(C(),1),m0=(0,u0.jsx)(Ch.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,u0.jsx)(Ch.Path,{d:"M9.25 10.75H7.75C7.47386 10.75 7.25 10.9739 7.25 11.25V17.25C7.25 17.5261 7.47386 17.75 7.75 17.75H16.25C16.5261 17.75 16.75 17.5261 16.75 17.25V11.25C16.75 10.9739 16.5261 10.75 16.25 10.75H14.75M9.25 10.75V7.5C9.25 5.98122 10.4812 4.75 12 4.75C13.5188 4.75 14.75 5.98122 14.75 7.5V10.75M9.25 10.75H14.75"})})});var qp,Yp,Rh,dA=c(()=>{"use strict";qp=a(ge(),1),Yp=a(C(),1),Rh=(0,Yp.jsxs)(qp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Yp.jsx)(qp.Path,{d:"M6.75 10.37C6.75 7.4705 9.10051 5.12 12 5.12C14.8995 5.12 17.25 7.4705 17.25 10.37C17.25 13.2695 14 17 12 19.25C10 17 6.75 13.2695 6.75 10.37Z"}),(0,Yp.jsx)(qp.Path,{d:"M12 12A1.5 1.5 0 1 0 12 9A1.5 1.5 0 0 0 12 12Z",fill:"currentColor",stroke:"none"})]})});var Sh,f0,_h,pA=c(()=>{"use strict";Sh=a(ge(),1),f0=a(C(),1),_h=(0,f0.jsx)(Sh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,f0.jsx)(Sh.Path,{d:"M5 12H19M5 18.25H19M5 5.75H19"})})});var Eh,g0,kh,uA=c(()=>{"use strict";Eh=a(ge(),1),g0=a(C(),1),kh=(0,g0.jsx)(Eh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,g0.jsx)(Eh.Path,{d:"M11 4H15C16.933 4 18.5 5.567 18.5 7.5C18.5 9.433 16.933 11 15 11H8.5C6.567 11 5 12.567 5 14.5C5 16.433 6.567 18 8.5 18H11H17M14 21L17 18L14 15"})})});var Kp,Xp,Zp,mA=c(()=>{"use strict";Kp=a(ge(),1),Xp=a(C(),1),Zp=(0,Xp.jsxs)(Kp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Xp.jsx)(Kp.Path,{d:"M9 16L13.5 12.8421L15 8L10.5 11.1579L9 16Z",fill:"currentColor",stroke:"none"}),(0,Xp.jsx)(Kp.Path,{d:"M4.75 12C4.75 7.99593 7.99594 4.75 12 4.75C16.0041 4.75 19.25 7.99594 19.25 12C19.25 16.0041 16.0041 19.25 12 19.25C7.99594 19.25 4.75 16.0041 4.75 12Z",strokeLinejoin:"round"})]})});var Ih,h0,xl,fA=c(()=>{"use strict";Ih=a(ge(),1),h0=a(C(),1),xl=(0,h0.jsx)(Ih.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,h0.jsx)(Ih.Path,{d:"M8.5 8.25H15.5M8.5 11.75H15.5M8.5 15.25H15.5M18.25 18V6C18.25 5.30964 17.6904 4.75 17 4.75H7C6.30964 4.75 5.75 5.30964 5.75 6L5.75 18C5.75 18.6904 6.30964 19.25 7 19.25H17C17.6904 19.25 18.25 18.6904 18.25 18Z"})})});var Qp,Jp,Ph,gA=c(()=>{"use strict";Qp=a(ge(),1),Jp=a(C(),1),Ph=(0,Jp.jsxs)(Qp.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Jp.jsx)(Qp.Path,{d:"M10.75 20V4.75L14.75 4.75M14.75 20V4.75M14.75 4.75H18.5"}),(0,Jp.jsx)(Qp.Path,{d:"M5.75 9C5.75 11.3472 7.65279 13.25 10 13.25H10.75V4.75H10C7.65279 4.75 5.75 6.65279 5.75 9Z",fill:"currentColor"})]})});var eu,tu,yl,hA=c(()=>{"use strict";eu=a(ge(),1),tu=a(C(),1),yl=(0,tu.jsxs)(eu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,tu.jsx)(eu.Path,{d:"M3.75 7C3.75 6.30964 4.30964 5.75 5 5.75H19C19.6904 5.75 20.25 6.30964 20.25 7V17C20.25 17.6904 19.6904 18.25 19 18.25H5C4.30964 18.25 3.75 17.6904 3.75 17V7Z"}),(0,tu.jsx)(eu.Path,{d:"M4.25 10.25H20.25V11.75H4.25V10.25Z",fill:"currentColor"})]})});var Th,b0,As,bA=c(()=>{"use strict";Th=a(ge(),1),b0=a(C(),1),As=(0,b0.jsx)(Th.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,b0.jsx)(Th.Path,{d:"M4.5 17V15C4.5 13.8954 5.39543 13 6.5 13H10.5C11.6046 13 12.5 13.8954 12.5 15V17M15 13H17.5C18.6046 13 19.5 13.8954 19.5 15V17M10.25 8.5C10.25 9.4665 9.4665 10.25 8.5 10.25C7.5335 10.25 6.75 9.4665 6.75 8.5C6.75 7.5335 7.5335 6.75 8.5 6.75C9.4665 6.75 10.25 7.5335 10.25 8.5ZM17.25 8.5C17.25 9.4665 16.4665 10.25 15.5 10.25C14.5335 10.25 13.75 9.4665 13.75 8.5C13.75 7.5335 14.5335 6.75 15.5 6.75C16.4665 6.75 17.25 7.5335 17.25 8.5Z"})})});var Ah,x0,y0,xA=c(()=>{"use strict";Ah=a(ge(),1),x0=a(C(),1),y0=(0,x0.jsx)(Ah.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,x0.jsx)(Ah.Path,{d:"M5.75 18.25L10 14M13.5355 17.5355L6.46448 10.4645C7.731 9.19794 9.50794 8.75292 11.1332 9.12941L14.25 5.25L18.75 9.75L14.8706 12.8669C15.2471 14.4921 14.8021 16.269 13.5355 17.5355Z"})})});var Mh,v0,w0,yA=c(()=>{"use strict";Mh=a(ge(),1),v0=a(C(),1),w0=(0,v0.jsx)(Mh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,v0.jsx)(Mh.Path,{d:"M8.25 16.75L15.25 12L8.25 7.25L8.25 16.75Z",fill:"currentColor"})})});var Nh,C0,vl,vA=c(()=>{"use strict";Nh=a(ge(),1),C0=a(C(),1),vl=(0,C0.jsx)(Nh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,C0.jsx)(Nh.Path,{d:"M15.3995 11.5711L12.2175 8.38909L10.273 6.44454L7.67678 9.04074C7.3017 9.41581 7.09099 9.92452 7.09099 10.455L7.09099 13.455C7.09099 13.7202 6.98563 13.9745 6.7981 14.1621L5.14645 15.8137C4.95118 16.009 4.95118 16.3256 5.14645 16.5208L7.26777 18.6421C7.46303 18.8374 7.77961 18.8374 7.97487 18.6421L9.62652 16.9905C9.81406 16.8029 10.0684 16.6976 10.3336 16.6976H13.3336C13.8641 16.6976 14.3728 16.4869 14.7478 16.1118L17.344 13.5156L15.3995 11.5711ZM12.2175 8.38909L16.1066 4.5M15.3995 11.5711L19.2886 7.68198"})})});var ou,nu,R0,wA=c(()=>{"use strict";ou=a(ge(),1),nu=a(C(),1),R0=(0,nu.jsxs)(ou.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,nu.jsx)(ou.Path,{d:"M8.25 12H12M12 12H15.75M12 12V8.25M12 12V15.75"}),(0,nu.jsx)(ou.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var Dh,S0,_0,CA=c(()=>{"use strict";Dh=a(ge(),1),S0=a(C(),1),_0=(0,S0.jsx)(Dh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,S0.jsx)(Dh.Path,{d:"M12 18V6M18 12H6",strokeLinecap:"square"})})});var Oh,E0,Lh,RA=c(()=>{"use strict";Oh=a(ge(),1),E0=a(C(),1),Lh=(0,E0.jsx)(Oh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,E0.jsx)(Oh.Path,{d:"M4 15H20M4 19H13M4.75 12V11C4.75 9.89543 5.64543 9 6.75 9H10.75C11.8546 9 12.75 9.89543 12.75 11V12M10.5 4.5C10.5 5.4665 9.7165 6.25 8.75 6.25C7.7835 6.25 7 5.4665 7 4.5C7 3.5335 7.7835 2.75 8.75 2.75C9.7165 2.75 10.5 3.5335 10.5 4.5Z"})})});var Vh,k0,wl,SA=c(()=>{"use strict";Vh=a(ge(),1),k0=a(C(),1),wl=(0,k0.jsx)(Vh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,k0.jsx)(Vh.Path,{d:"M4 14H20M4 18H20M4 10H20M4 6H13"})})});var Fh,I0,Hh,_A=c(()=>{"use strict";Fh=a(ge(),1),I0=a(C(),1),Hh=(0,I0.jsx)(Fh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,I0.jsx)(Fh.Path,{d:"M7 10H8.5M10 10H17M7 14H8.5M10 14H17M6 19.25H18C18.6904 19.25 19.25 18.6904 19.25 18V6C19.25 5.30964 18.6904 4.75 18 4.75H6C5.30964 4.75 4.75 5.30964 4.75 6V18C4.75 18.6904 5.30964 19.25 6 19.25Z"})})});var Bh,P0,Ua,EA=c(()=>{"use strict";Bh=a(ge(),1),P0=a(C(),1),Ua=(0,P0.jsx)(Bh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,P0.jsx)(Bh.Path,{d:"M5 19L9.28769 14.7123M18.25 11C18.25 13.8995 15.8995 16.25 13 16.25C10.1005 16.25 7.75 13.8995 7.75 11C7.75 8.10051 10.1005 5.75 13 5.75C15.8995 5.75 18.25 8.10051 18.25 11Z"})})});var zh,T0,$i,kA=c(()=>{"use strict";zh=a(ge(),1),T0=a(C(),1),$i=(0,T0.jsx)(zh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T0.jsx)(zh.Path,{d:"M5 8H19M19 16H5M10.75 8C10.75 8.82843 10.0784 9.5 9.25 9.5C8.42157 9.5 7.75 8.82843 7.75 8C7.75 7.17157 8.42157 6.5 9.25 6.5C10.0784 6.5 10.75 7.17157 10.75 8ZM16.25 16C16.25 16.8284 15.5784 17.5 14.75 17.5C13.9216 17.5 13.25 16.8284 13.25 16C13.25 15.1716 13.9216 14.5 14.75 14.5C15.5784 14.5 16.25 15.1716 16.25 16Z"})})});var Uh,A0,Cl,IA=c(()=>{"use strict";Uh=a(ge(),1),A0=a(C(),1),Cl=(0,A0.jsx)(Uh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A0.jsx)(Uh.Path,{d:"M18 6.75V10.5C18 14.4187 15.4956 17.7524 12 18.9879C8.50442 17.7524 6 14.4187 6 10.5V6.75L12 4L18 6.75Z"})})});var jh,M0,Wh,PA=c(()=>{"use strict";jh=a(ge(),1),M0=a(C(),1),Wh=(0,M0.jsx)(jh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,M0.jsx)(jh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z"})})});var Gh,N0,D0,TA=c(()=>{"use strict";Gh=a(ge(),1),N0=a(C(),1),D0=(0,N0.jsx)(Gh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,N0.jsx)(Gh.Path,{d:"M12 5.71576L13.6106 8.97924C13.7563 9.27438 14.0379 9.47895 14.3636 9.52628L17.965 10.0496L15.359 12.5899C15.1233 12.8196 15.0157 13.1506 15.0714 13.475L15.6866 17.0619L12.4653 15.3684C12.174 15.2152 11.826 15.2152 11.5347 15.3684L8.31341 17.0619L8.92861 13.475C8.98425 13.1506 8.8767 12.8196 8.64102 12.5899L6.03497 10.0496L9.63644 9.52628C9.96215 9.47895 10.2437 9.27438 10.3894 8.97924L12 5.71576Z",fill:"currentColor"})})});var $h,O0,ja,AA=c(()=>{"use strict";$h=a(ge(),1),O0=a(C(),1),ja=(0,O0.jsx)($h.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,O0.jsx)($h.Path,{d:"M4.75 10.25V19.25H10.25M4.75 10.25H3.75V9L4.75 4.75H8.5M4.75 10.25H8M19.25 10.25V19.25H13.75M19.25 10.25H20.25V9L19.25 4.75H15.5M19.25 10.25H16M13.75 19.25V13.7H10.25V19.25M13.75 19.25H10.25M12 4.75V10.25M12 4.75H15.5M12 4.75H8.5M12 10.25H16M12 10.25H8M16 10.25V9L15.5 4.75M8 10.25V9L8.5 4.75"})})});var ru,iu,Wa,MA=c(()=>{"use strict";ru=a(ge(),1),iu=a(C(),1),Wa=(0,iu.jsxs)(ru.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,iu.jsx)(ru.Path,{d:"M12 4.75C7.99594 4.75 4.75 7.99593 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25L12 4.75Z",fill:"currentColor",stroke:"none"}),(0,iu.jsx)(ru.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"})]})});var qh,L0,su,NA=c(()=>{"use strict";qh=a(ge(),1),L0=a(C(),1),su=(0,L0.jsx)(qh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,L0.jsx)(qh.Path,{d:"M19.25 12V6C19.25 5.30964 18.6904 4.75 18 4.75H12M19.25 12V18C19.25 18.6904 18.6904 19.25 18 19.25H12M19.25 12H4.75M4.75 12V18C4.75 18.6904 5.30964 19.25 6 19.25H12M4.75 12V6C4.75 5.30964 5.30964 4.75 6 4.75H12M12 4.75V19.25"})})});var au,cu,V0,DA=c(()=>{"use strict";au=a(ge(),1),cu=a(C(),1),V0=(0,cu.jsxs)(au.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,cu.jsx)(au.Path,{d:"M19.25 12.5429V4.85C19.25 4.79477 19.20523 4.75 19.15 4.75H11.4571C11.3245 4.75 11.1973 4.80268 11.1036 4.89645L3.8536 12.1464C3.6583 12.3417 3.6583 12.6583 3.8536 12.8536L11.1464 20.1464C11.3417 20.3417 11.6583 20.3417 11.8536 20.1464L19.10355 12.8964C19.19732 12.8027 19.25 12.6755 19.25 12.5429Z"}),(0,cu.jsx)(au.Path,{d:"M16.25 8.75a1 1 0 1 1-2 0 1 1 0 0 1 2 0Z",fill:"currentColor",stroke:"none"})]})});var lu,du,Yh,OA=c(()=>{"use strict";lu=a(ge(),1),du=a(C(),1),Yh=(0,du.jsxs)(lu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,du.jsx)(lu.Path,{d:"M12 19.25C16.0041 19.25 19.25 16.0041 19.25 12C19.25 7.99594 16.0041 4.75 12 4.75C7.99594 4.75 4.75 7.99594 4.75 12C4.75 16.0041 7.99594 19.25 12 19.25Z",strokeLinejoin:"round"}),(0,du.jsx)(lu.Path,{d:"M15 15L11.75 12.25V8"})]})});var Kh,F0,Ms,LA=c(()=>{"use strict";Kh=a(ge(),1),F0=a(C(),1),Ms=(0,F0.jsx)(Kh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,F0.jsx)(Kh.Path,{d:"M14.5 13.25C16.5711 13.25 18.25 11.5711 18.25 9.5C18.25 9.03597 18.1657 8.59162 18.0116 8.18143C17.9867 8.11497 17.9017 8.09828 17.8515 8.14848L15.7071 10.2929C15.3166 10.6834 14.6834 10.6834 14.2929 10.2929L13.7071 9.70711C13.3166 9.31658 13.3166 8.68342 13.7071 8.29289L15.8515 6.14848C15.9017 6.09828 15.885 6.01334 15.8186 5.98838C15.4084 5.83428 14.964 5.75 14.5 5.75C12.4289 5.75 10.75 7.42893 10.75 9.5C10.75 10.0166 10.8545 10.5088 11.0434 10.9566L5.70711 16.2929C5.31658 16.6834 5.31658 17.3166 5.70711 17.7071L6.2929 18.2929C6.68342 18.6834 7.31658 18.6834 7.70711 18.2929L13.0434 12.9566C13.4912 13.1455 13.9834 13.25 14.5 13.25Z"})})});var pu,uu,H0,VA=c(()=>{"use strict";pu=a(ge(),1),uu=a(C(),1),H0=(0,uu.jsxs)(pu.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,uu.jsx)(pu.Path,{d:"M4.5 17.5V17.2027L5.62821 13.9324M5.62821 13.9324L8.19231 6.5H8.80769L11.3718 13.9324L12.5 17.2027V17.5M11.3718 13.9324H5.62821"}),(0,uu.jsx)(pu.Path,{d:"M19.5 13.8097V11.0001M19.5 13.8097C19.5 15.4844 18.1304 16.9603 16.5576 16.9603C14.9848 16.9603 14.5586 15.9414 14.4922 15.4844C14.4258 15.0273 14.4545 14.2521 15.1207 13.6609C15.7868 13.0696 16.6425 12.9616 17.4007 12.8201C18.1589 12.6786 19.5 12.2501 19.5 11.0001M19.5 13.8097V17.5M19.5 11.0001C19.5 9.75009 18.4545 9.25 17.3189 9.25C15.3174 9.25 14.5 11.0001 14.5 11.0001"})]})});var Xh,B0,z0,FA=c(()=>{"use strict";Xh=a(ge(),1),B0=a(C(),1),z0=(0,B0.jsx)(Xh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,B0.jsx)(Xh.Path,{d:"M4.75 15V19.25H12M12 19.25V4.5M12 19.25H19.25V15M17.5 10L12 4.5L6.5 10"})})});var Rl,Sl,_l,HA=c(()=>{"use strict";Rl=a(ge(),1),Sl=a(C(),1),_l=(0,Sl.jsxs)(Rl.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:[(0,Sl.jsx)(Rl.Path,{d:"M8.5 14C9 12 12.5 7.5 17 5.5"}),(0,Sl.jsx)(Rl.Path,{d:"M8 14C7.66667 11.1667 9 5 17 3C17.1667 4.66667 17.2 8.6 16 11C14.8 13.4 10.1667 14 8 14ZM8 14L7 16",strokeLinecap:"round"}),(0,Sl.jsx)(Rl.Path,{d:"M5 19.25H12"})]})});var Zh,U0,mu,BA=c(()=>{"use strict";Zh=a(ge(),1),U0=a(C(),1),mu=(0,U0.jsx)(Zh.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",fill:"currentColor",children:(0,U0.jsx)(Zh.Path,{d:"M 22 12 C 22 6.49 17.51 2 12 2 C 6.48 2 2 6.49 2 12 C 2 17.52 6.48 22 12 22 C 17.51 22 22 17.52 22 12 M 9.78 17.37 L 6.37 8.22 C 6.92 8.2 7.54 8.14 7.54 8.14 C 8.04 8.08 7.98 7.01 7.48 7.03 C 7.48 7.03 6.03 7.14 5.11 7.14 C 4.93 7.14 4.74 7.14 4.53 7.13 C 6.12 4.69 8.87 3.11 12 3.11 C 14.33 3.11 16.45 3.98 18.05 5.45 C 17.37 5.34 16.4 5.84 16.4 7.03 C 16.4 7.77 16.85 8.39 17.3 9.13 C 17.65 9.74 17.85 10.49 17.85 11.59 C 17.85 13.08 16.45 16.59 16.45 16.59 L 13.42 8.22 C 13.96 8.2 14.24 8.05 14.24 8.05 C 14.74 8 14.68 6.8 14.18 6.83 C 14.18 6.83 12.74 6.95 11.8 6.95 C 10.93 6.95 9.47 6.83 9.47 6.83 C 8.97 6.8 8.91 8.03 9.41 8.05 L 10.33 8.13 L 11.59 11.54 L 9.78 17.37 M 19.41 12 C 19.65 11.36 20.15 10.13 19.84 7.75 C 20.54 9.04 20.89 10.46 20.89 12 C 20.89 15.29 19.16 18.24 16.49 19.78 C 17.46 17.19 18.43 14.58 19.41 12 M 8.1 20.09 C 5.12 18.65 3.11 15.53 3.11 12 C 3.11 10.7 3.34 9.52 3.83 8.41 C 5.25 12.3 6.67 16.2 8.1 20.09 M 12.13 13.46 L 14.71 20.44 C 13.85 20.73 12.95 20.89 12 20.89 C 11.21 20.89 10.43 20.78 9.71 20.56 C 10.52 18.18 11.33 15.82 12.13 13.46 L 12.13 13.46"})})});var zA=c(()=>{"use strict";C2();R2();S2();_2();E2();k2();I2();P2();T2();A2();M2();N2();D2();O2();L2();V2();F2();H2();B2();z2();U2();j2();W2();G2();$2();q2();Y2();K2();X2();Z2();Q2();J2();eA();tA();oA();nA();rA();iA();sA();aA();cA();lA();dA();pA();uA();mA();fA();gA();hA();bA();xA();yA();vA();wA();CA();RA();SA();_A();EA();kA();IA();PA();TA();AA();MA();NA();DA();OA();LA();VA();FA();HA();BA()});var lt=c(()=>{"use strict";zA()});var Xe=Ct(($xe,UA)=>{"use strict";UA.exports=window.wp.i18n});var Ga=c(()=>{"use strict";Nt()});var jA=c(()=>{"use strict"});var Xxe,Zxe,WA=c(()=>{"use strict";Gt();Xxe=je.startingStyle,Zxe=je.endingStyle});var GA=c(()=>{"use strict";jA();WA()});function W0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&ZK(document)),e.__wpStyleRuntime}function XK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${j0}]`))if(o.getAttribute(j0)===t)return!0;return!1}function $A(e,t,o){if(!e.head)return;let n=W0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(XK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(j0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function ZK(e){let t=W0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)$A(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function QK(e,t){let o=W0();o.styles.set(e,t);for(let n of o.documents.keys())$A(n,e,t)}var j0,In,Ns=c(()=>{"use strict";j0="data-wp-hash";typeof process>"u",QK("37477070fb","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.ccc29f9575c4c758__box-sizing{box-sizing:border-box;*,:after,:before{box-sizing:inherit}}}}");In={"box-sizing":"ccc29f9575c4c758__box-sizing"}});function $0(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eX(document)),e.__wpStyleRuntime}function JK(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${G0}]`))if(o.getAttribute(G0)===t)return!0;return!1}function qA(e,t,o){if(!e.head)return;let n=$0(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JK(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(G0,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eX(e){let t=$0();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)qA(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tX(e,t){let o=$0();o.styles.set(e,t);for(let n of o.documents.keys())qA(n,e,t)}var G0,gn,Ds=c(()=>{"use strict";G0="data-wp-hash";typeof process>"u",tX("71071f7e56",'._3a25942ed1264d55__button{box-sizing:var(--_gcd-button-box-sizing,border-box);font-family:var(--_gcd-button-font-family,inherit);font-size:var(--_gcd-button-font-size,inherit);font-weight:var(--_gcd-button-font-weight,inherit)}._19f7efe583261016__input{box-sizing:var(--_gcd-input-box-sizing,border-box);font-family:var(--_gcd-input-font-family,inherit);font-size:var(--_gcd-input-font-size,inherit);font-weight:var(--_gcd-input-font-weight,inherit);margin:var(--_gcd-input-margin,0);&::placeholder{color:var(--_gcd-input-placeholder-color,var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e))}&:is(textarea,[type=text],[type=password],[type=color],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){background-color:var(--_gcd-input-background-color,transparent);border:var(--_gcd-input-border,none);border-radius:var(--_gcd-input-border-radius,0);box-shadow:var(--_gcd-input-box-shadow,0 0 0 transparent);color:var(--_gcd-input-color,var(--wpds-color-foreground-interactive-neutral,#1e1e1e));&:focus{border-color:var(--_gcd-input-border-color-focus,var(--wp-admin-theme-color));box-shadow:var(--_gcd-input-box-shadow-focus,none);outline:var(--_gcd-input-outline-focus,none)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);border-color:var(--_gcd-input-border-color-disabled,transparent);box-shadow:var(--_gcd-input-box-shadow-disabled,none);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}&:is(textarea,[type=text],[type=password],[type=date],[type=datetime],[type=datetime-local],[type=email],[type=month],[type=number],[type=search],[type=tel],[type=time],[type=url],[type=week]){line-height:var(--_gcd-input-line-height,inherit);min-height:var(--_gcd-input-min-height,auto);padding:var(--_gcd-input-padding,0)}&:is(input):not([type]){&[readonly]{background-color:var(--_gcd-input-background-color,transparent)}&:disabled{background:var(--_gcd-input-background-disabled,transparent);color:var(--_gcd-input-color-disabled,var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b))}}}._9977682e6c13bbd7__textarea{box-sizing:var(--_gcd-textarea-box-sizing,border-box);overflow:var(--_gcd-textarea-overflow,auto);resize:var(--_gcd-textarea-resize,block)}@property --_gcd-div-outline{syntax:"*";inherits:false}@property --_gcd-a-outline{syntax:"*";inherits:false}._965abb1cb04930af__div{outline:var(--_gcd-div-outline,0 solid transparent)}p._9569dfdc7a90ce3c__p{font-size:var(--_gcd-p-font-size,13px);line-height:var(--_gcd-p-line-height,1.5);margin:var(--_gcd-p-margin,0)}:is(h1,h2,h3,h4,h5,h6)._8bb2f81d3bc8f2df__heading{color:var(--_gcd-heading-color,var(--wpds-color-foreground-content-neutral,#1e1e1e));font-size:var(--_gcd-heading-font-size,inherit);font-weight:var(--_gcd-heading-font-weight,var(--wpds-typography-font-weight-emphasis,600));margin:var(--_gcd-heading-margin,0)}._3693832dad9b2695__a,._3693832dad9b2695__a:is(:hover,:focus,:active){border-radius:var(--_gcd-a-border-radius,0);box-shadow:var(--_gcd-a-box-shadow,none);color:var(--_gcd-a-color,inherit);outline:var(--_gcd-a-outline,0 solid transparent);transition:var(--_gcd-a-transition,none)}._1d1a39170c47f00f__ol{list-style:var(--_gcd-ol-list-style,none);margin:var(--_gcd-ol-margin,0);padding-block:var(--_gcd-ol-padding-block,0);padding-inline:var(--_gcd-ol-padding-inline,0)}._8123f9c0ccf4f342__ul{list-style:var(--_gcd-ul-list-style,none);margin:var(--_gcd-ul-margin,0);padding-block:var(--_gcd-ul-padding-block,0);padding-inline:var(--_gcd-ul-padding-inline,0)}.abefa23a2bbcd406__li{margin:var(--_gcd-li-margin,0)}[role=treeitem] span._25d7fa87ee25b851__span[aria-hidden]{display:var(--_gcd-span-display,inline);font-family:var(--_gcd-span-font-family,inherit);font-size:var(--_gcd-span-font-size,inherit);line-height:var(--_gcd-span-line-height,1);pointer-events:var(--_gcd-span-pointer-events,auto);position:var(--_gcd-span-position,static)}');gn={button:"_3a25942ed1264d55__button",input:"_19f7efe583261016__input",textarea:"_9977682e6c13bbd7__textarea",div:"_965abb1cb04930af__div",p:"_9569dfdc7a90ce3c__p",heading:"_8bb2f81d3bc8f2df__heading",a:"_3693832dad9b2695__a",ol:"_1d1a39170c47f00f__ol",ul:"_8123f9c0ccf4f342__ul",li:"abefa23a2bbcd406__li",span:"_25d7fa87ee25b851__span"}});function qi({controlled:e,default:t,name:o,state:n="value"}){let{current:r}=$a.useRef(e!==void 0),[i,s]=$a.useState(()=>t),l=r&&e!==void 0?e:i,d=$a.useCallback(p=>{r||s(p)},[]);return[l,d]}var $a,Qh=c(()=>{"use strict";"use client";$a=a(I(),1)});function YA(){return Jh.useContext(q0)}var Jh,q0,Y0=c(()=>{"use strict";"use client";Jh=a(I(),1),q0=Jh.createContext({register:()=>{},unregister:()=>{},subscribeMapChange:()=>()=>{},nextIndexRef:{current:0}})});function Os(e){let{children:t,elementsRef:o,labelsRef:n,onMapChange:r}=e,i=W(r),[,s]=Yi.useState(0),l=nt(nX).current,d=nt(oX).current,p=Yi.useRef(0),u=Yi.useRef(!0),m=Yi.useRef(null),g=Yi.useRef(null),h=W(()=>{u.current||(u.current=!0,s(R=>R+1))}),b=W((R,_)=>{d.set(R,_),h()}),y=W(R=>{d.delete(R),h()}),f=W(R=>{let _=new Map;return o.current.length=0,n&&(n.current.length=0),R.forEach(E=>{_.set(E.element,{...E.registration.metadata??{},index:E.index}),o.current[E.index]=E.element,n&&(n.current[E.index]=E.registration.label!==void 0?E.registration.label:E.registration.textRef?.current?.textContent??E.element.textContent)}),p.current=o.current.length,_});function v(R){if(g.current?.disconnect(),g.current=null,typeof MutationObserver!="function"||R.length<2)return;let _=new MutationObserver(P=>{if(!sX(P))return;let M=null;for(let T of R)if(T.isConnected){if(M&&XA(M,T)>0){_.disconnect(),h();return}M=T}});g.current=_;let E=new Set;for(let P=1;P<R.length;P+=1){let M=iX(R[P-1],R[P]);M&&E.add(M)}E.forEach(P=>_.observe(P,{childList:!0}))}let x=W(()=>{let[R,_]=rX(d),E=f(R),P=m.current,M=!P||P.length!==R.length||R.some((T,D)=>{let L=P[D];return T.index!==L.index||T.element!==L.element||T.registration.index!==L.registration.index||T.registration.metadata!==L.registration.metadata});v(_),m.current=R,u.current=!1,M&&(l.forEach(T=>T(E)),i(E))});U(()=>(!u.current&&m.current&&f(m.current),()=>{o.current=[],n&&(n.current=[])}),[o,n,f]),U(()=>{u.current&&x()}),U(()=>()=>{g.current?.disconnect(),u.current=!0},[]);let S=W(R=>(l.add(R),()=>{l.delete(R)})),w=Yi.useMemo(()=>({register:b,unregister:y,subscribeMapChange:S,nextIndexRef:p}),[b,y,S,p]);return(0,KA.jsx)(q0.Provider,{value:w,children:t})}function oX(){return new Map}function nX(){return new Set}function rX(e){let t=new Set,o=[],n=[];e.forEach((i,s)=>{if(!s.isConnected)return;let l=i.index,d={index:l??-1,element:s,registration:i};l===null?n.push(d):l>=0&&(t.add(l),o.push(d))});let r=0;return n.sort((i,s)=>XA(i.element,s.element)),n.forEach(i=>{for(;t.has(r);)r+=1;i.index=r,o.push(i),r+=1}),t.size>0&&o.sort((i,s)=>i.index-s.index),[o,n.map(i=>i.element)]}function iX(e,t){let o=e.parentElement;for(;o&&!o.contains(t);)o=o.parentElement;return o}function sX(e){for(let t of e)for(let o=0;o<t.removedNodes.length;o+=1)if(t.removedNodes[o].isConnected)return!0;return!1}function XA(e,t){return e.nextElementSibling===t?-1:t.nextElementSibling===e?1:e.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_FOLLOWING?-1:1}var Yi,KA,fu=c(()=>{"use strict";"use client";Yi=a(I(),1);Ho();Ke();Ae();Y0();KA=a(C(),1)});function El(e={}){let{guess:t,label:o,metadata:n,textRef:r,index:i}=e,{register:s,unregister:l,subscribeMapChange:d,nextIndexRef:p}=YA(),u=qa.useRef(-1),[m,g]=qa.useState(i==null&&t?()=>{if(u.current===-1){let f=p.current;p.current+=1,u.current=f}return u.current}:-1),h=i??m,b=qa.useRef(null),y=qa.useCallback(f=>{let v=b.current;v&&l(v),b.current=f,f&&s(f,{metadata:n??null,index:i??null,label:o,textRef:r})},[i,s,l,n,o,r]);return U(()=>{if(i==null)return d(f=>{let v=b.current?f.get(b.current)?.index:null;v!=null&&g(v)})},[i,d]),{ref:y,index:h}}var qa,eb=c(()=>{"use strict";"use client";qa=a(I(),1);Ae();Y0()});var uye,mye,ZA=c(()=>{"use strict";Gt();uye=je.startingStyle,mye=je.endingStyle});var QA=c(()=>{"use strict"});var JA=c(()=>{"use strict"});var eM=c(()=>{"use strict"});var tM=c(()=>{"use strict"});var oM=c(()=>{"use strict"});var nM=c(()=>{"use strict"});var rM=c(()=>{"use strict"});var gye,hye,iM=c(()=>{"use strict";Gt();gye=je.startingStyle,hye=je.endingStyle});var sM=c(()=>{"use strict";tM();oM();JA();nM();rM();eM();iM()});var aM=c(()=>{"use strict"});var yye,cM=c(()=>{"use strict";be();yye=$e.popupOpen});var lM=c(()=>{"use strict";aM();p1();Ng();Rg();Sg();cM();m1()});function tb(e){let t=dM.useRef(!0);t.current&&(t.current=!1,e())}var dM,K0=c(()=>{"use strict";"use client";dM=a(I(),1)});function pM(e,t,o,n,r,i,s,l,d,p=2){let u=m5(o.current,{event:e,orientation:n,loopFocus:r,rtl:i,cols:p,disabledIndices:s,minIndex:l,maxIndex:d,prevIndex:t>d?l:t,stopEvent:!0});return Un(o.current,u)?void 0:u}var uM=c(()=>{"use strict";Ea()});function Ls(e){return e==null?G.none:e.type.startsWith("key")?G.keyboard:e.type.startsWith("mouse")||e.type.startsWith("pointer")?G.pointer:G.none}var gu=c(()=>{"use strict";ct()});function Ze(){let e=ar.useContext(X0);if(!e)throw new Error(Te(22));return e}function Vs(){let e=ar.useContext(Z0);if(!e)throw new Error(Te(23));return e}function cr(){let e=ar.useContext(Q0);if(!e)throw new Error(Te(24));return e}function Fs(){return ar.useContext(eC)}function mM(){return ar.useContext(J0)}var ar,X0,Z0,Q0,J0,eC,zt=c(()=>{"use strict";"use client";Ht();ar=a(I(),1),X0=ar.createContext(void 0),Z0=ar.createContext(void 0),Q0=ar.createContext(void 0),J0=ar.createContext(!1),eC=ar.createContext("")});function fM(e,t,o=Object.is){let{length:n}=e;if(n!==t.length)return!1;for(let r=0;r<n;r+=1)if(!o(e[r],t[r]))return!1;return!0}var gM=c(()=>{"use strict"});function Mo(e,t,o){return e==null||t==null?Object.is(e,t):o(e,t)}function ob(e,t,o){return Array.isArray(e)&&Array.isArray(t)?!fM(e,t,(n,r)=>Mo(n,r,o)):e!==t}function hu(e,t,o){return e?e.some(n=>n===void 0?!1:Mo(t,n,o)):!1}function Ar(e,t,o){return e?e.findIndex(n=>n===void 0?!1:Mo(n,t,o)):-1}function xX(e,t){if(t!==Ya)return n=>hu(e,n,t);let o=new Set(e);return o.delete(void 0),n=>o.has(n)&&(n!==0||e.some(r=>Object.is(n,r)))}function Ka(e,t,o,n){let r=n&&Array.isArray(t)?e.findIndex(xX(t,o)):Ar(e,t,o);return r===-1?null:r}function nb(e,t,o,n,r,i){return hu(n,t,r)?i!=null&&e>i&&hu(n,o[i],r)?i:e:e===i?Ka(o,n,r,!0):i}function rb(e,t,o){return e.filter(n=>!Mo(t,n,o))}var Ya,ai=c(()=>{"use strict";gM();Ya=(e,t)=>Object.is(e,t)});function ib(e){if(e==null)return"";if(typeof e=="string")return e;try{return JSON.stringify(e)}catch{return String(e)}}var hM=c(()=>{"use strict"});function yX(e){return typeof e=="object"&&e!=null&&Array.isArray(e.items)}function sb(e){return yX(e?.[0])}function Xa(e){return sb(e)?e.flatMap(t=>t.items):e}function ab(e){if(!Array.isArray(e))return e!=null&&"null"in e;let t=e;if(sb(t)){for(let o of t)for(let n of o.items)if(n&&n.value==null&&n.label!=null)return!0;return!1}for(let o of t)if(o&&o.value==null&&o.label!=null)return!0;return!1}function $o(e,t){if(t&&e!=null)return t(e)??"";if(e&&typeof e=="object"){if("label"in e&&e.label!=null)return String(e.label);if("value"in e)return String(e.value)}return ib(e)}function Pn(e,t){return t&&e!=null?t(e)??"":e&&typeof e=="object"&&"value"in e&&"label"in e?ib(e.value):ib(e)}function bu(e,t,o){function n(){return $o(e,o)}if(o&&e!=null)return o(e);if(e&&typeof e=="object"&&"label"in e&&e.label!=null)return e.label;if(t&&!Array.isArray(t))return(Object.hasOwn(t,e)?t[e]:void 0)??n();if(Array.isArray(t)){let i=Xa(t);if(e==null||typeof e!="object"){let s=i.find(l=>l.value===e);return s&&s.label!=null?s.label:n()}if("value"in e){let s=i.find(l=>l&&l.value===e.value);if(s&&s.label!=null)return s.label}}return n()}function cb(e,t,o){return e.reduce((n,r,i)=>(i>0&&n.push(", "),n.push((0,xM.jsx)(bM.Fragment,{children:bu(r,t,o)},i)),n),[])}var bM,xM,Mr=c(()=>{"use strict";"use client";bM=a(I(),1);hM();xM=a(C(),1)});var yM,vM=c(()=>{"use strict";ai();Mr();yM={id:e=>e.id,labelId:e=>e.labelId,items:e=>e.items,selectedValue:e=>e.selectedValue,hasSelectionChips:e=>{let t=e.selectedValue;return Array.isArray(t)&&t.length>0},hasSelectedValue:e=>{let{selectedValue:t,selectionMode:o}=e;return t==null?!1:o==="multiple"&&Array.isArray(t)?t.length>0:!0},hasNullItemLabel:(e,t)=>t?ab(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMounted:e=>e.forceMounted,inline:e=>e.inline,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.selectedValue;return Array.isArray(n)?n.some(r=>Mo(t,r,o)):Mo(t,n,o)},transitionStatus:e=>e.transitionStatus,popupProps:e=>e.popupProps,listProps:e=>e.listProps,inputProps:e=>e.inputProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupId:e=>e.popupId,triggerElement:e=>e.triggerElement,inputElement:e=>e.inputElement,inputGroupElement:e=>e.inputGroupElement,popupSide:e=>e.popupSide,openMethod:e=>e.openMethod,inputInsidePopup:e=>e.inputInsidePopup,inputOwnsFormValue:e=>e.inputOwnsFormValue,selectionMode:e=>e.selectionMode,name:e=>e.name,form:e=>e.form,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,grid:e=>e.grid,virtualized:e=>e.virtualized,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,modal:e=>e.modal,autoHighlight:e=>e.autoHighlight}});var wM,CM,tC=c(()=>{"use strict";wM="data-valid",CM="data-invalid"});var Za,oC,SM,Jt,hn=c(()=>{"use strict";tC();Za={badInput:!1,customError:!1,patternMismatch:!1,rangeOverflow:!1,rangeUnderflow:!1,stepMismatch:!1,tooLong:!1,tooShort:!1,typeMismatch:!1,valid:null,valueMissing:!1},oC={valid:null,touched:!1,dirty:!1,filled:!1,focused:!1},SM={disabled:!1,...oC},Jt={valid(e){return e===null?null:e?{[wM]:""}:{[CM]:""}}}});function it(e=!0){let t=lb.useContext(xu);if(t.setValidityData===Oe&&!e)throw new Error(Te(28));return t}var lb,nC,xu,go=c(()=>{"use strict";"use client";Ht();lb=a(I(),1);Nt();Ga();hn();nC={invalid:void 0,name:void 0,validityData:{state:Za,errors:[],error:"",value:"",initialValue:null},setValidityData:Oe,disabled:void 0,setTouched:Oe,setDirty:Oe,setFilled:Oe,setFocused:Oe,focusOwnerRef:{current:void 0},validationMode:"onSubmit",shouldValidateOnChange:()=>!1,state:SM,registerFieldControl:Oe,validation:{getValidationProps:(e,t=Ue)=>t,inputRef:{current:null},registeredInputs:new Map,registerInput:Oe,getInputControl:()=>null,commit:async()=>{},change:Oe}},xu=lb.createContext(nC)});function Hs(e,t,o,n,r=!0,i){let{registerFieldControl:s}=it(),l=nt(()=>Symbol());U(()=>{let d=l.current;if(!r){s(d,void 0);return}s(d,{controlRef:e,getValue:n,id:t,name:i,value:o})},[e,r,n,t,i,s,l,o]),U(()=>{let d=l.current;return()=>{s(d,void 0)}},[s,l])}var yu=c(()=>{"use strict";"use client";Ae();Ho();go()});function on(){return db.useContext(vX)}var db,vX,Ki=c(()=>{"use strict";"use client";db=a(I(),1);Ga();vX=db.createContext({elementRef:{current:null},formRef:{current:{fields:new Map}},errors:{},clearErrors:Oe,validationMode:"onSubmit",submitCountRef:{current:0}})});function $t(){return pb.useContext(rC)}var pb,rC,Wn=c(()=>{"use strict";"use client";pb=a(I(),1);Ga();rC=pb.createContext({controlId:void 0,registerControlId:Oe,resetControlId:Oe,labelId:void 0,setLabelId:Oe,messageIds:[],setMessageIds:Oe,getDescriptionProps:e=>e})});function ci(e={}){let{id:t,enabled:o=!0}=e,{controlId:n,registerControlId:r,resetControlId:i}=$t(),s=Dt(),l=nt(()=>Symbol()),d=iC.useRef(!1),p=iC.useRef(!1),u=W(()=>{!d.current||r===Oe||(d.current=!1,r(l.current,void 0))});return U(()=>{if(!o||r===Oe){u();return}let m;if(t!==void 0)p.current=!0,m=t;else if(p.current)m=s;else{i();return}if(m===void 0){u();return}d.current=!0,r(l.current,m)},[t,o,r,i,s,l,u]),U(()=>u,[u]),(o?n:void 0)??t??s}var iC,kl=c(()=>{"use strict";"use client";iC=a(I(),1);Ae();Ke();Ho();Ga();Rn();Wn()});function ub(e){return e==null?void 0:`${e}-popup`}function mb(e,t){return(o,n)=>o==null?!1:e.contains(o,n,t)}function _M(e,t,o){return(n,r)=>{if(n==null)return!1;if(!r)return!0;let i=t?.selected??t,s=o!=null?$o(o,i):"";return s&&e.contains(s,r)&&s.length===r.length?!0:e.contains(n,r,t)}}var vu=c(()=>{"use strict";Mr()});function sC(e){return Array.isArray(e)?e.map(t=>sC(t)).join(","):e==null?"":String(e)}var EM=c(()=>{"use strict"});function aC(e={}){let{locale:t,...o}=e,n={usage:"search",sensitivity:"base",ignorePunctuation:!0,...o},r=`${sC(t)}|${JSON.stringify(n)}`,i=kM.get(r);if(i)return i;let s=new Intl.Collator(t,n),l={contains(d,p,u){if(!p)return!0;let m=$o(d,u);for(let g=0;g<=m.length-p.length;g+=1)if(s.compare(m.slice(g,g+p.length),p)===0)return!0;return!1},startsWith(d,p,u){if(!p)return!0;let m=$o(d,u);return s.compare(m.slice(0,p.length),p)===0},endsWith(d,p,u){if(!p)return!0;let m=$o(d,u),g=p.length;return m.length>=g&&s.compare(m.slice(m.length-g),p)===0}};return kM.set(r,l),l}var kM,IM=c(()=>{"use strict";EM();Mr();kM=new Map});function PM(e={}){let{multiple:t=!1,value:o,...n}=e,r=aC(n),i=fb.useCallback((s,l,d)=>t?mb(r,d)(s,l):_M(r,d,o)(s,l),[r,o,t]);return fb.useMemo(()=>({...r,contains:i}),[i,r])}var fb,Il,wu=c(()=>{"use strict";"use client";fb=a(I(),1);vu();IM();Il=aC});function TM(e,t=!1){let{overflowY:o}=ro(e);return o!=="auto"&&o!=="scroll"?!1:t?e.clientHeight>0:e.scrollHeight>e.clientHeight}var AM=c(()=>{"use strict";Rt()});var cC,gb,MM=c(()=>{"use strict";cC=Symbol("none"),gb={value:cC,index:-1}});function nn(){return hb.useContext(lC)?.direction??"ltr"}var hb,lC,Xi=c(()=>{"use strict";"use client";hb=a(I(),1),lC=hb.createContext(void 0)});function Cu(e,t,o){let n=e.get(t);if(n!==void 0||o===Ya)return n;for(let[r,i]of e)if(Mo(r,t,o))return i}var dC=c(()=>{"use strict";ai()});function bb(e){let{id:t,onOpenChangeComplete:o,defaultSelectedValue:n=null,selectedValue:r,onSelectedValueChange:i,defaultInputValue:s,inputValue:l,open:d,defaultOpen:p=!1,selectionMode:u,onItemHighlighted:m,name:g,form:h,disabled:b=!1,readOnly:y=!1,required:f=!1,inputRef:v,grid:x=!1,items:S,filteredItems:w,filter:R,filterQuery:_,openOnInputClick:E=!0,autoHighlight:P=!1,keepHighlight:M=!1,highlightItemOnHover:T=!0,loopFocus:D=!0,itemToStringLabel:L,itemToStringValue:k,isItemEqualToValue:A=Ya,virtualized:O=!1,inline:V=!1,fillInputOnItemPress:Q=!0,modal:z=!1,limit:F=-1,autoComplete:B="list",formAutoComplete:X,locale:q,submitOnItemClick:oe=!1}=e,{clearErrors:H}=on(),{setDirty:Y,validityData:te,setFilled:J,name:ye,disabled:se,setTouched:Ce,setFocused:_e,validationMode:me,validation:ve}=it(),ce=nn(),xe=ci({id:t}),de=Il({locale:q}),pe=Array.isArray(S)?null:S;if(pe&&typeof pe.label!="function")throw new Error(Te(100));let Ie=pe?pe.data:S,le=pe?.value,Me=le?void 0:Ie,$=He.useMemo(()=>{if(!w||!le)return;let ie=Xa(w),ue=ie.map(le),Ye;return{values:ue,findItem(vt,Yt){if(!Ye){Ye=new Map;for(let vo=0;vo<ue.length;vo+=1)Ye.has(ue[vo])||Ye.set(ue[vo],ie[vo])}return Cu(Ye,vt,Yt)}}},[w,le]),fe=He.useMemo(()=>pe?ie=>pe.label(ie,A,ue=>{let Ye=$?.findItem(ue,A);return Ye!=null?pe.itemLabel(Ye):$o(ue,L)}):L,[pe,L,$,A]),Fe=He.useMemo(()=>pe?Object.assign(ie=>pe.itemLabel(ie),{selected:ie=>$o(ie,fe)}):L,[pe,fe,L]);function Ge(ie){return $o(ie,fe)}let[j,Z]=He.useState(!1),[Re,re]=He.useState(null),he=He.useRef(Re),dt=He.useRef([]),bt=He.useRef([]),ot=He.useRef(null),at=He.useRef(null),sn=He.useRef(null),Gr=He.useRef(null),tr=He.useRef(null),Ko=He.useRef(!1),wn=He.useRef(null),an=He.useRef(null),cn=He.useRef(null),Pt=He.useRef(gb),Vt=He.useRef(null),ao=He.useRef([]),Ln=He.useRef(null),Zt=se||b,ze=ye??g,xt=u==="multiple",Tt=u==="single",qt=l!==void 0||s!==void 0,At=Ie!==void 0,co=w!==void 0,Qt;P==="always"?Qt="always":Qt=P?"input-change":!1;let[we,Ft]=qi({controlled:r,default:xt?n??wo:n,name:"Combobox",state:"selectedValue"}),lo=He.useMemo(()=>R===null?()=>!0:R!==void 0?R:mb(de,Fe),[R,de,Fe]),Cn=nt(()=>qt?s??"":Tt?Ge(we):"").current,[wt,$r]=qi({controlled:l,default:Cn,name:"Combobox",state:"inputValue"}),[yt,fa]=qi({controlled:d,default:p,name:"Combobox",state:"open"}),Lc=sb(Ie),ln=!yt&&Re!==null?Re:String(wt).trim(),ga=Tt?Ge(we):"",pk=Tt&&!j&&ln!==""&&ga.length===ln.length&&de.contains(ga,ln),Vc=pk?"":_??ln,uk=At&&co&&pk&&(!pe||pe.hasValue(we,A)),Vm=He.useMemo(()=>Ie?Xa(Ie):wo,[Ie]),Md=He.useMemo(()=>{if(w&&!uk)return w;if(!Ie)return wo;if(Lc){let ue=Ie,Ye=[],vt=0;for(let Yt of ue){if(F>-1&&vt>=F)break;let vo=F>-1?F-vt:1/0,Wt=Vc===""?Yt.items.slice(0,vo):[];if(Vc!=="")for(let po of Yt.items){if(Wt.length>=vo)break;lo(po,Vc,Fe)&&Wt.push(po)}if(Wt.length>0){let po={...Yt,items:Wt};Ye.push(po),vt+=Wt.length}}return Ye}if(Vc==="")return F>-1?Vm.slice(0,F):Vm;let ie=[];for(let ue of Vm){if(F>-1&&ie.length>=F)break;lo(ue,Vc,Fe)&&ie.push(ue)}return ie},[w,uk,Ie,Lc,Vc,F,lo,Fe,Vm]),dn=He.useMemo(()=>{if($&&Md===w)return $.values;let ie=Xa(Md);return le?ie.map(ue=>le(ue)):ie},[Md,w,$,le]),ke=nt(()=>{let ie=null;return V&&yt&&At&&u!=="none"&&(ie=Ka(dn,we,A,xt)),new kn({id:xe,labelId:void 0,selectedValue:we,open:yt,items:Me,selectionMode:u,name:ze,form:h,disabled:Zt,readOnly:y,required:f,grid:x,virtualized:O,openOnInputClick:E,itemToStringLabel:fe,isItemEqualToValue:A,modal:z,autoHighlight:Qt,submitOnItemClick:oe,hasInputValue:qt,mounted:!1,forceMounted:!1,transitionStatus:"idle",inline:V,activeIndex:null,selectedIndex:ie,popupProps:{},listProps:{},inputProps:{},triggerProps:{},itemRoot:{props:Ue,id:xe,selectionMode:u,disabled:Zt,readOnly:y,isItemEqualToValue:A},positionerElement:null,listElement:null,popupId:void 0,triggerElement:null,inputElement:null,inputGroupElement:null,popupSide:null,openMethod:null,inputInsidePopup:!0,inputOwnsFormValue:u==="none"},{onOpenChangeComplete:Oe,setOpen:Oe,setInputValue:Oe,setSelectedValue:Oe,setIndices:Oe,handleSelection:Oe,forceMount:Oe,requestSubmit:Oe,listRef:dt,labelsRef:bt,popupRef:ot,emptyRef:tr,inputRef:at,startDismissRef:sn,endDismissRef:Gr,chipsContainerRef:wn,clearRef:an,valuesRef:ao,pointerDownItemRef:Ln,selectionEventRef:cn},yM)}).current,Fc=u==="none"?wt:we,JG=He.useMemo(()=>u==="none"?Fc:Array.isArray(we)?we.map(ie=>Pn(ie,k)):Pn(we,k),[Fc,k,u,we]),e$=W(m),t$=W(o),mk=ke.useState("activeIndex"),o$=ke.useState("selectedIndex"),Fm=ke.useState("positionerElement"),fk=ke.useState("listElement"),Nd=ke.useState("triggerElement"),Hm=ke.useState("inputElement"),n$=ke.useState("inputGroupElement"),Vo=ke.useState("inline"),Rr=ke.useState("inputInsidePopup"),r$=ke.useState("inputOwnsFormValue"),gk=Tt&&!Rr&&wt===ga,i$=ht(Nd),{openMethod:s$,triggerProps:hk}=Ag(yt),a$=W(()=>JG);Hs(Rr?i$:at,xe,Fc,a$,!Zt,g);let bk=W(()=>{Ie?bt.current=dn.map(Ge):ke.set("forceMounted",!0)}),Hc=W((ie,ue,Ye,vt)=>{if(ue===-1){if(Pt.current===gb)return;Pt.current=gb}else Pt.current={value:ie,index:ue};e$(ie,PI(Ye,vt,{index:ue}))}),Ti=W(ie=>{let ue={};ie.activeIndex!==void 0&&(ue.activeIndex=ie.activeIndex),ie.selectedIndex!==void 0&&(ue.selectedIndex=ie.selectedIndex),ke.update(ue);let Ye=ie.activeIndex;if(Ye===void 0)return;let vt=ie.type||G.none;Ye===null?Hc(void 0,-1,vt,ie.event):Hc(ao.current[Ye],Ye,vt,ie.event)}),qr=W((ie,ue)=>{if(e.onInputValueChange?.(ie,ue),!ue.isCanceled){if(Ko.current=ue.reason===G.inputClear,ue.reason===G.inputChange){yt&&Re!==null&&re(null);let Ye=ue.event,vt=Ye.inputType;if(Ye.type==="compositionend"||vt!=null&&vt!==""&&vt!=="insertReplacementText"){let vo=ie.trim()!=="";vo&&Z(!0),Vt.current={hasQuery:vo};let Wt=ke.state.listElement;if(!ke.state.virtualized&&Wt){let po=ot.current;for(let Vn of _r(Wt.firstElementChild??Wt)){if(!We(Vn)||(po?!ae(po,Vn):Vn.getAttribute("role")==="dialog"))break;if(TM(Vn)){Vn.scrollTop=0;break}}}vo&&Qt&&ke.state.activeIndex==null&&(yt||Vo)&&ke.set("activeIndex",0)}}else ue.reason===G.inputClear&&ie===""&&ke.state.inputInsidePopup&&(Vt.current={hasQuery:!1,selection:!0});$r(ie)}}),xk=W(ie=>{let ue=!ie&&Rr&&!Vo&&wt!==""&&(String(wt).trim()===Re||wt===ga);!ie&&(ue||wt===""||gk)&&Z(!1),re(null),ue&&qr("",ne(G.inputClear))}),[c$,yk]=He.useState(!1),ha=W((ie,ue)=>{if(yt===ie)return;ue.reason===G.escapeKey&&At&&dn.length===0&&!tr.current&&ue.allowPropagation();let Ye=ue,vt=cp(Ye);if(e.onOpenChange?.(ie,Ye),Vt.current?.hasQuery&&ue.reason===G.inputChange===ue.isCanceled&&(Vt.current=null),!ue.isCanceled&&(ie&&Re!==null&&xk(ue.reason===G.inputChange),!ie&&j&&(Tt?(Vo||re(ln),ln===""&&Z(!1)):xt&&(Vo||re(ln),Rr&&Ti({activeIndex:null}),(!Rr||Vo)&&qr("",ne(G.inputClear,ue.event,void 0,{isItemPress:ue.reason===G.itemPress})))),ie||yk(vt()),fa(ie),!ie&&Rr&&(ue.reason===G.focusOut||ue.reason===G.outsidePress)&&(Ce(!0),_e(!1),me==="onBlur"))){let Yt=u==="none"?wt:we;ve.commit(Yt)}}),Bm=W((ie,ue)=>{if(i?.(ie,ue),ue.isCanceled)return;Ft(ie),(u==="none"&&ot.current&&Q||Tt&&!ke.state.inputInsidePopup)&&qr(Ge(ie),ne(ue.reason,ue.event))}),l$=W((ie,ue)=>{let Ye=qe(ie),vt=cn.current??ie;cn.current=null;let Yt=ne(G.itemPress,vt),vo=Zo(Ye,"a")?.getAttribute("href");if(vo){vo.startsWith("#")&&ha(!1,Yt);return}if(xt){let Wt=Array.isArray(we)?we:[],po=hu(Wt,ue,A),Vn=po?rb(Wt,ue,A):[...Wt,ue];if(Bm(Vn,Yt),Yt.isCanceled||!(at.current?at.current.value.trim()!=="":!1))return;if(ke.state.inputInsidePopup){qr("",ne(G.inputClear,Yt.event,void 0,{isItemPress:!0}));let zc=Vt.current;zc&&!po&&(zc.toggledValue=ue)}else ha(!1,Yt)}else{if(Bm(ue,Yt),Yt.isCanceled)return;ha(!1,Yt)}}),d$=W(()=>{let ie=ve.inputRef.current?.form??ke.state.inputElement?.form;ie&&typeof ie.requestSubmit=="function"&&ie.requestSubmit()}),p$=W(()=>{if(t$?.(!1),Z(!1),re(null),Ti(u==="none"?{activeIndex:null,selectedIndex:null}:{activeIndex:null}),xt&&at.current&&at.current.value!==""&&!Ko.current&&qr("",ne(G.inputClear)),Tt)if(ke.state.inputInsidePopup)at.current&&at.current.value!==""&&qr("",ne(G.inputClear));else{let ie=Ge(we);if(at.current&&at.current.value!==ie){let ue=ie===""?G.inputClear:G.none;qr(ie,ne(ue))}}}),zm=He.useMemo(()=>Vo&&Fm?{current:Zo(Fm,'[role="dialog"]')}:ot,[Vo,Fm]),{mounted:u$,transitionStatus:vk,forceUnmount:wk}=ol({open:yt,ref:zm,preventUnmountOnClose:c$,setPreventUnmountOnClose:yk,onUnmount:p$});He.useImperativeHandle(e.actionsRef,()=>({unmount:wk,close:()=>ha(!1,ne(G.imperativeAction))}),[wk,ha]),U(function(){let ue=he.current!==null&&Re===null;if(he.current=Re,yt&&(!ue||!At)||(yt||(Ln.current=null),u==="none"))return;let Ye=At?dn:ao.current;Ti({selectedIndex:Ka(Ye,we,A,xt)})},[yt,Re,we,u,xt,At,dn,A,Ti]),U(()=>{Ie&&(ao.current=dn,dt.current.length=dn.length)},[Ie,dn]),U(()=>{!yt&&Vt.current?.hasQuery&&(Vt.current=null)},[yt]),U(()=>{if(!yt&&Vo&&zm.current){Vt.current=null;return}let ie=At||co?dn:ao.current,ue=Vt.current;if(ue){let Wt=yt||Vo||ke.state.positionerElement?.hidden===!1;if(ue.hasQuery){let po=at.current;!Qt||String(wt).trim()===""||Vo&&Qt!=="always"&&(!po||so(po.ownerDocument)!==po)?Vt.current=null:Wt&&(ie[0]!==void 0||!At&&!co)&&(ke.set("activeIndex",0),Vt.current=null)}else if(String(wt).trim()===""&&(Vt.current=null,Wt)){let po=ue.selection;Qt==="always"&&!po&&ke.state.selectionMode==="none"&&ke.set("activeIndex",0),queueMicrotask(()=>{if(!ke.state.open&&(!ke.state.inline||zm.current)||at.current&&at.current.value.trim()!=="")return;let Vn=ke.state.selectedValue,Dd=ke.state.selectionMode==="multiple";if(Dd&&Array.isArray(Vn)?Vn.length>0:ke.state.selectionMode!=="none"&&Vn!=null){let Nk=At||co?dn:ao.current,Dk=Ar(Nk,ue.toggledValue,ke.state.isItemEqualToValue);ke.set("activeIndex",Dk!==-1?Dk:Ka(Nk,Vn,ke.state.isItemEqualToValue,Dd))}else po?ke.set("activeIndex",null):Qt==="always"&&ke.set("activeIndex",0)})}}if(!yt&&!Vo)return;let Ye=ke.state.activeIndex;if(Ye==null){if(Qt==="always"&&ie.length>0){ke.set("activeIndex",0);return}Hc(void 0,-1,G.none);return}if(Ye>=ie.length){Hc(void 0,-1,G.none),ke.set("activeIndex",null);return}let vt=ie[Ye],Yt=Pt.current.value,vo=Yt!==cC&&Mo(vt,Yt,ke.state.isItemEqualToValue);(Pt.current.index!==Ye||!vo)&&Hc(vt,Ye,G.none)},[mk,Qt,Hc,co,At,dn,Vo,yt,zm,ke,wt]),U(()=>{if(u==="none"){J(String(wt)!=="");return}J(xt?Array.isArray(we)&&we.length>0:we!=null)},[J,u,wt,we,xt]),He.useEffect(()=>{At&&Qt&&dn.length===0&&Ti({activeIndex:null})},[At,Qt,dn.length,Ti]);function m$(){yt&&ln!==""&&ln!==String(Cn)&&!gk&&Z(!0)}function f$(){yt&&Re!==null&&xk(!1)}let Ck=!1;function Rk(){!Ck&&wt!==ga&&(Ck=!0,qr(ga,ne(G.none)))}function g$(){u!=="none"&&(H(ze),Y(ob(we,te.initialValue,A)),ve.change(we),Tt&&!qt&&!Rr&&Rk())}function Sk(){Tt&&!qt&&!Rr&&!j&&Rk()}function h$(){u==="none"&&(H(ze),Y(wt!==te.initialValue),ve.change(wt))}fn(ln,m$),fn(yt,f$),fn(we,g$),fn(ga,Sk),fn(Ie,Sk),fn(wt,h$);let Um=mp({open:Vo?!0:yt,onOpenChange:ha,elements:{reference:Rr?Nd:Hm,floating:Fm}}),_k=x?"grid":"listbox",jm=yt||Vo,Ek=jm?"true":"false",Wm=He.useMemo(()=>{let ie=Hm?.tagName==="INPUT",ue=Hm==null||ie,Ye=ue||jm,vt=ue?{autoComplete:"off",spellCheck:"false",autoCorrect:"off",autoCapitalize:"none"}:{};return Ye&&(vt.role="combobox",vt["aria-expanded"]=Ek,vt["aria-haspopup"]=_k,vt["aria-controls"]=jm?fk?.id:void 0,vt["aria-autocomplete"]=y?"none":B),{reference:vt,floating:{role:"presentation"}}},[Hm,jm,Ek,_k,fk?.id,B,y]),kk=Bi(Um,{enabled:!Zt&&E,event:"mousedown-only",toggle:!1,touchOpenDelay:Rr?0:100,reason:G.inputPress}),Gm=zi(Um,{enabled:!Zt&&!Vo,outsidePressEvent:{mouse:"sloppy",touch:"intentional"},bubbles:Vo?!0:void 0,outsidePress(ie){let ue=qe(ie);return!ae(Nd,ue)&&!ae(an.current,ue)&&!ae(wn.current,ue)&&!ae(n$,ue)}}),Bc=fp(Um,{enabled:!Zt,id:xe,listRef:dt,activeIndex:mk,selectedIndex:o$,virtual:!0,loopFocus:D,allowEscape:D&&!Qt,focusItemOnOpen:j||u==="none"&&!Qt?!1:"auto",focusItemOnHover:T,resetOnPointerLeave:!M,orientation:x?"horizontal":void 0,rtl:ce==="rtl",disabledIndices:wo,grid:x?pM:void 0,onNavigate(ie,ue){!ue&&!yt&&!(Vo&&ie===null)||vk==="ending"||Ti({activeIndex:ie,type:Ls(ue),event:ue?.nativeEvent})}}),Ik=He.useMemo(()=>Je(Bc.reference,{onKeyDown(ie){x&&ke.state.activeIndex==null&&(ie.key==="ArrowLeft"||ie.key==="ArrowRight")&&ie.preventBaseUIHandler()}},Gm.reference,kk.reference,Wm.reference),[Bc.reference,Gm.reference,kk.reference,Wm.reference,x,ke]),Pk=He.useMemo(()=>Je(Es,Gm.floating),[Gm.floating]),Tk=He.useMemo(()=>Je(Bc.floating,Wm.floating),[Bc.floating,Wm.floating]),Ak=He.useMemo(()=>{let ie=Bc.item;return{props:ie?{...ie,onFocus:void 0}:Ue,id:xe,selectionMode:u,disabled:Zt,readOnly:y,isItemEqualToValue:A}},[Bc.item,xe,u,Zt,y,A]);ke.useContextCallback("setOpen",ha),ke.useContextCallback("setInputValue",qr),ke.useContextCallback("setSelectedValue",Bm),ke.useContextCallback("setIndices",Ti),ke.useContextCallback("handleSelection",l$),ke.useContextCallback("forceMount",bk),ke.useContextCallback("requestSubmit",d$),ke.useContextCallback("onOpenChangeComplete",o),tb(()=>{ke.update({inline:V,popupProps:Pk,listProps:Tk,inputProps:Ik,triggerProps:hk,itemRoot:Ak})});let Mk={id:xe,selectedValue:we,open:yt,mounted:u$,transitionStatus:vk,items:Me,inline:V,popupProps:Pk,listProps:Tk,inputProps:Ik,triggerProps:hk,itemRoot:Ak,openMethod:s$,selectionMode:u,name:ze,form:h,disabled:Zt,readOnly:y,required:f,grid:x,virtualized:O,openOnInputClick:E,itemToStringLabel:fe,modal:z,autoHighlight:Qt,isItemEqualToValue:A,submitOnItemClick:oe,hasInputValue:qt};U(()=>{ke.update({...Mk,inputOwnsFormValue:u==="none"&&(V||!ke.state.inputInsidePopup)})},[ke,...Object.values(Mk)]);let b$=Xo(v,ve.inputRef),x$=He.useMemo(()=>({query:ln,hasItems:At,filteredItems:Md,flatFilteredValues:dn}),[ln,At,Md,dn]),y$=He.useMemo(()=>Array.isArray(Fc)?"":Pn(Fc,k),[Fc,k]),v$=xt&&Array.isArray(we)&&we.length>0,Rv=xt||u==="none"&&r$?void 0:ze,w$=He.useMemo(()=>!xt||!Array.isArray(we)||!ze?null:we.map(ie=>{let ue=Pn(ie,k);return(0,li.jsx)("input",{type:"hidden",form:h,name:ze,value:ue,disabled:Zt},ue)}),[xt,we,h,ze,k,Zt]),C$=(0,li.jsxs)(He.Fragment,{children:[e.children,(0,li.jsx)("input",{...ve.getValidationProps(Zt,{onFocus(){if(Rr){Nd?.focus();return}(at.current||Nd)?.focus()},onChange(ie){if(ie.nativeEvent.defaultPrevented||Zt||y)return;let ue=ie.currentTarget.value,Ye=ue.toLowerCase(),vt=ne(G.none,ie.nativeEvent),Yt=()=>ao.current.findIndex(Wt=>Pn(Wt,k).toLowerCase()===Ye||Ge(Wt).toLowerCase()===Ye);function vo(){if(xt)return;if(u==="none"){qr(ue,vt);return}let Wt=Yt();Wt===-1&&(Wt=ao.current.findIndex((Vn,Dd)=>{let zc=bt.current[Dd];return zc!=null&&zc.toLowerCase()===Ye}));let po=Wt===-1?void 0:ao.current[Wt];po!=null&&Bm?.(po,vt)}Tt&&(bk(),Ie&&Yt()===-1&&ke.set("forceMounted",!0)),queueMicrotask(vo)}}),id:xe&&Rv==null?`${xe}-hidden-input`:void 0,form:h,name:Rv,autoComplete:X,disabled:Zt,required:f&&!v$,readOnly:y,value:y$,ref:b$,style:Rv?Kc:Yc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),w$]});return(0,li.jsx)(X0.Provider,{value:ke,children:(0,li.jsx)(Z0.Provider,{value:Um,children:(0,li.jsx)(J0.Provider,{value:At,children:(0,li.jsx)(Q0.Provider,{value:x$,children:(0,li.jsx)(eC.Provider,{value:wt,children:C$})})})})})}var He,li,pC=c(()=>{"use strict";"use client";Ht();He=a(I(),1);Qh();Ae();K0();Ke();hs();Li();Qd();Ho();Da();Nt();Rt();Go();uM();en();gt();ct();gu();zt();vM();jf();go();yu();Ki();kl();vu();wu();Lf();Mg();AM();ul();Ga();jn();Ai();Mr();ai();MM();Xi();dC();li=a(C(),1)});function DM(e){let{openOnInputClick:t=!1,value:o,defaultValue:n,onValueChange:r,mode:i="list",itemToStringValue:s,...l}=e,d=(i==="inline"||i==="both")&&!e.readOnly,p=i==="inline"||i==="none",u=o!==void 0,[m,g]=Ru.useState(n??""),[h,b]=Ru.useState("");Ru.useEffect(()=>{(u||!d)&&b("")},[o,u,d]);let y;d&&h!==""?y=h:u?y=o??"":y=m;let f=Il({locale:l.locale}),v=String((u?o:m)??"").trim(),x=p||l.filter===null?null:l.filter??f.contains;function S(R,_){b(""),u||g(R),r?.(R,_)}function w(R,_){e.onItemHighlighted?.(R,_),_.reason!==G.pointer&&b(d&&R!=null?$o(R,s):"")}return(0,NM.jsx)(bb,{...l,itemToStringLabel:s,openOnInputClick:t,selectionMode:"none",fillInputOnItemPress:!0,filter:x,filterQuery:i==="both"?v:void 0,autoComplete:i,inputValue:y,defaultInputValue:n,onInputValueChange:S,onItemHighlighted:w})}var Ru,NM,OM=c(()=>{"use strict";"use client";Ru=a(I(),1);pC();wu();Mr();ct();NM=a(C(),1)});function FM(e){let{children:t}=e,o=Fs(),n=null;return typeof t=="function"?n=t(String(o)):t!=null?n=t:n=o,(0,VM.jsx)(LM.Fragment,{children:n})}var LM,VM,HM=c(()=>{"use strict";"use client";LM=a(I(),1);zt();VM=a(C(),1)});var mwe,fwe,BM,zM,xb=c(()=>{"use strict";be();mwe=$e.popupOpen,fwe=$e.pressed,BM="data-popup-side",zM="data-list-empty"});var Pl,yb=c(()=>{"use strict";be();hn();xb();Pl={...Zm,...Jt,popupSide:e=>e?{[BM]:e}:null,listEmpty:e=>e?{[zM]:""}:null}});function Bs(e,t,o){let{setFocused:n,focusOwnerRef:r}=it(),i=W(s=>{(s?!e:r.current===i)&&(r.current=s&&i,o?.(s),n(s))});return U(()=>{let s=t.current;return s?.getRootNode()?.activeElement===s&&i(!0),()=>i(!1)},[e,t,i]),i}var Su=c(()=>{"use strict";"use client";Ae();Ke();go()});function wb(e,t){let o=wX(t);return e.clientX>=o.left-vb&&e.clientX<=o.right+vb&&e.clientY>=o.top-vb&&e.clientY<=o.bottom+vb}function wX(e){let t=e.getBoundingClientRect(),o=et(e);if(rt.env.jsdom)return t;let n=o.getComputedStyle(e,"::before"),r=o.getComputedStyle(e,"::after");if(!(n.content!=="none"||r.content!=="none"))return t;let s=parseFloat(n.width)||0,l=parseFloat(n.height)||0,d=parseFloat(r.width)||0,p=parseFloat(r.height)||0,u=Math.max(t.width,s,d),m=Math.max(t.height,l,p),g=u-t.width,h=m-t.height;return{left:t.left-g/2,right:t.right+g/2,top:t.top-h/2,bottom:t.bottom+h/2}}var vb,mC=c(()=>{"use strict";mo();Sn();vb=5});function Cb(e){return e==null?void 0:`${e}-label`}function Rb(e,t){return e??t}var _u=c(()=>{"use strict";"use client"});function Tl(e){let t=e.useState("mounted"),o=e.useState("popupSide"),n=e.useState("positionerElement");return t&&n?o:null}function di(){return cr().filteredItems.length===0}function Sb(e){return e==="rtl"?["ArrowRight","ArrowLeft"]:["ArrowLeft","ArrowRight"]}function UM(e,t){let o=e>=t-1?t-2:e;return o>=0?o:void 0}function _b(e,t,o){let n=e.context.listRef.current[t];n&&(e.context.selectionEventRef.current=o,n.click(),e.context.selectionEventRef.current=null)}var zs=c(()=>{"use strict";"use client";zt()});var Eu,Eb,fC=c(()=>{"use strict";"use client";Eu=a(I(),1);Ke();Po();mo();Ee();Mi();zt();yb();go();Su();Wn();en();mC();gt();ct();Go();kl();_u();vu();zs();Eb=Eu.forwardRef(function(t,o){let{render:n,className:r,nativeButton:i=!0,disabled:s=!1,id:l,style:d,...p}=t,{state:u,disabled:m,setTouched:g,validationMode:h,validation:b}=it(),{labelId:y}=$t(),f=Ze(),v=f.useState("selectionMode"),x=f.useState("disabled"),S=f.useState("readOnly"),w=f.useState("required"),R=f.useState("positionerElement"),_=f.useState("listElement"),E=f.useState("popupId"),P=f.useState("triggerProps"),M=f.useState("inputInsidePopup"),T=f.useState("id"),D=f.useState("labelId"),L=f.useState("open"),k=f.useState("selectedValue"),A=f.useState("activeIndex"),O=f.useState("selectedIndex"),V=f.useState("hasSelectedValue"),Q=Vs(),z=Fs(),F=pt(),B=m||x||s,X=di(),q=Tl(f),oe=Eu.useRef(null),H=Bs(B,oe);ci({id:M?l:void 0});let Y=M?l??T:l,te=Rb(y,D),J;L&&M?J=E??ub(T):L&&(J=_?.id);let ye=Eu.useRef("");function se(pe){ye.current=pe.pointerType}let{reference:Ce}=gp(Q,{enabled:!L&&!S&&!x&&v==="single",listRef:f.context.labelsRef,activeIndex:A,selectedIndex:O,onMatch(pe){let Ie=f.context.valuesRef.current[pe];Ie!==void 0&&f.context.setSelectedValue(Ie,ne(G.none))}}),{reference:_e}=Bi(Q,{enabled:!x,event:"mousedown"}),{buttonRef:me,getButtonProps:ve}=io({native:i,disabled:B}),ce={...u,readOnly:S,open:L,disabled:B,popupSide:q,listEmpty:X,placeholder:v==="none"?!1:!V},xe=W(pe=>{f.set("triggerElement",pe)});return ee("button",t,{ref:[o,me,oe,xe],state:ce,props:[P,_e,Ce,{id:Y,tabIndex:M?0:-1,role:M?"combobox":void 0,"aria-expanded":L,"aria-haspopup":M?"dialog":"listbox","aria-controls":J,"aria-required":M&&w||void 0,"aria-readonly":M&&S||void 0,"aria-labelledby":te,onPointerDown:se,onPointerEnter:se,onFocus(){H(!0),!B&&F.start(0,f.context.forceMount)},onBlur(pe){if(!ae(R,pe.relatedTarget)&&(g(!0),H(!1),h==="onBlur")){let Ie=v==="none"?z:k;b.commit(Ie)}},onMouseDown(pe){if(B||(M||Q.set("domReferenceElement",pe.currentTarget),f.context.forceMount(),ye.current!=="touch"&&(f.context.inputRef.current?.focus(),M||pe.preventDefault()),L))return;let Ie=Pe(pe.currentTarget);function le(Me){let $=f.state.triggerElement;if(!$)return;let fe=qe(Me),Fe=f.state.positionerElement,Ge=f.state.listElement;ae($,fe)||ae(Fe,fe)||ae(Ge,fe)||wb(Me,$)||f.context.setOpen(!1,ne(G.cancelOpen,Me))}M&&Ie.addEventListener("mouseup",le,{once:!0})},onKeyDown(pe){(pe.key==="ArrowDown"||pe.key==="ArrowUp")&&(ut(pe),f.context.setOpen(!0,ne(G.listNavigation,pe.nativeEvent)),f.context.inputRef.current?.focus())}},b.getValidationProps(B,p),ve],stateAttributesMapping:Pl})})});var jM,WM=c(()=>{"use strict";"use client";fC();jM=Eb});function Ib(){return kb.useContext(gC)}var kb,gC,Pb=c(()=>{"use strict";"use client";kb=a(I(),1),gC=kb.createContext(void 0)});function Us(e){let t=Tb.useContext(hC);if(t===void 0&&!e)throw new Error(Te(21));return t}var Tb,hC,Al=c(()=>{"use strict";"use client";Ht();Tb=a(I(),1),hC=Tb.createContext(void 0)});var GM,$M,Ab,bC=c(()=>{"use strict";"use client";GM=a(I(),1);hs();Qd();Mi();gt();ct();zt();$M=a(C(),1),Ab=GM.forwardRef(function(t,o){let n=Ze(),{buttonRef:r,getButtonProps:i}=io({native:!1}),s=Xo(o,r);function l(p){n.context.setOpen(!1,ne(G.closePress,p.nativeEvent,p.currentTarget))}let d=i({onClick:l});return(0,$M.jsx)("span",{ref:s,...d,"aria-label":"Dismiss",tabIndex:void 0,style:Kc})})});var Zi,ku,Mb,xC=c(()=>{"use strict";"use client";Zi=a(I(),1);Ke();Ae();Sn();Rn();Ee();zt();yb();go();Su();hn();Wn();Pb();en();Al();gt();ct();gu();Xi();bC();zs();ku=a(C(),1),Mb=Zi.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,id:s,style:l,...d}=t,{state:p,disabled:u,setTouched:m,validationMode:g,validation:h}=it(),{labelId:b}=$t(),y=Ib(),v=!!Us(!0),x=Ze(),S=Fs(),w=nn(),R=x.useState("required"),_=x.useState("disabled"),E=x.useState("readOnly"),P=x.useState("name"),M=x.useState("form"),T=x.useState("selectionMode"),D=x.useState("autoHighlight"),L=x.useState("inputProps"),k=x.useState("triggerProps"),A=x.useState("open"),O=x.useState("mounted"),V=x.useState("selectedValue"),Q=x.useState("id"),z=x.useState("inline"),F=x.useState("modal"),B=!!D,X=Tl(x),q=u||_||i,oe=di(),H=Bs(q,x.context.inputRef),Y=v||z,te=!Y||F,J=Dt(s??(Y?void 0:Q)),ye=v?oC:p,[se,Ce]=Zi.useState(null),_e=Zi.useRef(!1),me=Zi.useRef(null);U(()=>{A||(me.current=null)},[A]);let ve=T==="none"&&!v,ce=W($=>{let fe=v||x.state.inline;fe&&!x.state.hasInputValue&&x.context.setInputValue("",ne(G.none)),x.update({inputElement:$,inputInsidePopup:fe,inputOwnsFormValue:ve})}),xe=v?d:h.getValidationProps(q,d);function de($){x.context.setIndices({activeIndex:null,selectedIndex:null,type:Ls($),event:$})}let pe={...ye,open:A,disabled:q,readOnly:E,popupSide:X,listEmpty:oe};function Ie($){if(!y)return;let fe,Fe=y.chipsRef.current.length,[Ge]=Sb(w);return $.key===Ge&&($.currentTarget.selectionStart??0)===0&&V.length>0&&($.preventDefault(),fe=Fe>0?Fe-1:void 0),fe}let le=ee("input",t,{state:pe,ref:[o,x.context.inputRef,ce],props:[L,k,{value:se??S,"aria-readonly":E||void 0,"aria-required":R||void 0,"aria-labelledby":b,disabled:q,readOnly:E,required:T==="none"?R:void 0,form:M,...ve&&P&&{name:P},id:J,onFocus(){if(H(!0),!z)return;let $=me.current;me.current=null,!($==null||!Object.hasOwn(x.context.valuesRef.current,$))&&x.context.setIndices({activeIndex:$})},onBlur(){m(!0),H(!1);let $=x.state.activeIndex;if(z&&$!==null&&D!=="always"&&(me.current=$,x.context.setIndices({activeIndex:null})),g==="onBlur"){let fe=T==="none"?S:V;h.commit(fe)}},onCompositionStart($){rt.os.android||(_e.current=!0,Ce($.currentTarget.value))},onCompositionEnd($){_e.current=!1;let fe=$.currentTarget.value;Ce(null),x.context.setInputValue(fe,ne(G.inputChange,$.nativeEvent))},onChange($){let fe=$.nativeEvent,Fe=fe.inputType,Ge=!Fe||Fe==="insertReplacementText",j=_e.current||!Ge;function Z(dt){E||q||!dt||!j||(x.context.setOpen(!0,ne(G.inputChange,fe)),B||de(fe))}if(_e.current){let dt=$.currentTarget.value;Ce(dt),dt===""&&!x.state.openOnInputClick&&!x.state.inputInsidePopup&&x.context.setOpen(!1,ne(G.inputClear,fe));let bt=dt.trim(),ot=B&&bt!=="";Z(bt),A&&x.state.activeIndex!==null&&!ot&&de(fe);return}let Re=ne(G.inputChange,fe);if(x.context.setInputValue($.currentTarget.value,Re),Re.isCanceled)return;let re=$.currentTarget.value==="",he=ne(G.inputClear,fe);re&&!x.state.inputInsidePopup&&(T==="single"&&x.context.setSelectedValue(null,he),x.state.openOnInputClick||x.context.setOpen(!1,he)),Z($.currentTarget.value.trim()),A&&x.state.activeIndex!==null&&!B&&de(fe)},onKeyDown($){if($.ctrlKey||$.shiftKey||$.altKey||$.metaKey)return;if(q||E){E&&$.key==="Enter"&&A&&x.state.activeIndex!==null&&ut($);return}let fe=$.currentTarget,Fe=fe.scrollWidth-fe.clientWidth,Ge=w==="rtl";if($.key==="Home"){ut($);let Z=rt.engine.gecko&&Ge?fe.value.length:0;fe.setSelectionRange(Z,Z),fe.scrollLeft=0;return}if($.key==="End"){ut($);let Z=rt.engine.gecko&&Ge?0:fe.value.length;fe.setSelectionRange(Z,Z),fe.scrollLeft=Ge?-Fe:Fe;return}if(!O&&$.key==="Escape"){let Z=T==="multiple"&&Array.isArray(V)?V.length===0:V===null,Re=ne(G.escapeKey,$.nativeEvent),re=T==="multiple"?[]:null;x.context.setInputValue("",Re),x.context.setSelectedValue(re,Re),!Z&&!x.state.inline&&!Re.isPropagationAllowed&&$.stopPropagation();return}if(y&&$.key==="Backspace"&&fe.value===""&&Array.isArray(V)&&V.length>0){let Z=y.chipsRef.current.length,Re=Z>0?Z-1:V.length-1,re=V.filter((he,dt)=>dt!==Re);de($.nativeEvent),x.context.setSelectedValue(re,ne(G.none,$.nativeEvent));return}let j=Ie($);if(j!==void 0&&y?.chipsRef.current[j]?.focus(),$.which!==229&&$.key==="Enter"&&A){let Z=x.state.activeIndex,Re=$.nativeEvent;if(Z===null){if(z)return;x.context.setOpen(!1,ne(G.none,Re));return}ut($),_b(x,Z,Re)}}},xe],stateAttributesMapping:Pl}),Me=v?(0,ku.jsx)(xu.Provider,{value:nC,children:le}):le;return(0,ku.jsxs)(Zi.Fragment,{children:[A&&te&&(0,ku.jsx)(Ab,{ref:x.context.startDismissRef}),Me]})})});function Nb(e,t,o,n){if(e.baseUIHandlerPrevented)return;let r=qe(e.nativeEvent),i=Le(r)?r:null;i!==e.currentTarget&&(n?.(i)||Kd(i))||(e.preventDefault(),!o&&(t.context.inputRef.current?.focus(),t.state.openOnInputClick&&t.context.setOpen(!0,ne(G.inputPress,e.nativeEvent))))}var yC=c(()=>{"use strict";Rt();gt();ct();To()});var qM,Db,vC=c(()=>{"use strict";"use client";qM=a(I(),1);Ke();Ee();go();zt();yb();yC();zs();To();Db=qM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,{state:l}=it(),d=Ze(),p=d.useState("open"),u=d.useState("disabled"),m=d.useState("readOnly"),g=d.useState("hasSelectedValue"),h=d.useState("selectionMode"),b=Tl(d),y=u,f=di(),x={...l,open:p,disabled:y,readOnly:m,popupSide:b,listEmpty:f,placeholder:h==="none"?!1:!g},S=W(w=>{d.set("inputGroupElement",w)});return ee("div",t,{ref:[o,S],props:[{role:"group",onMouseDown(w){Nb(w,d,y,R=>ae(d.context.chipsContainerRef.current,R))}},s],state:x,stateAttributesMapping:Pl})})});var YM,KM=c(()=>{"use strict";"use client";vC();YM=Db});var XM,Ob,wC=c(()=>{"use strict";"use client";XM=a(I(),1);Ee();Ob=XM.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t;return ee("span",t,{ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s]})})});var ZM,CX,Lb,CC=c(()=>{"use strict";"use client";ZM=a(I(),1);zt();Ee();Mi();go();Ma();Gt();ni();gt();ct();gu();be();CX={...uo,...xs},Lb=ZM.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,nativeButton:s=!0,keepMounted:l=!1,style:d,...p}=t,{disabled:u}=it(),m=Ze(),g=m.useState("selectionMode"),h=m.useState("disabled"),b=m.useState("readOnly"),y=m.useState("open"),f=m.useState("selectedValue"),v=m.useState("hasSelectionChips"),x=Fs(),S=!1;g==="none"?S=x!=="":g==="single"?S=f!=null:S=v;let w=u||h||i,{buttonRef:R,getButtonProps:_}=io({native:s,disabled:w}),{mounted:E,transitionStatus:P,setMounted:M}=sr(S),T={disabled:w,visible:S,open:y,transitionStatus:P};Ao({open:S,ref:m.context.clearRef,onComplete(){S||M(!1)}});let D=ee("button",t,{state:T,ref:[o,R,m.context.clearRef],props:[{tabIndex:-1,children:"x",onMouseDown(k){k.preventDefault()},onClick(k){if(w||b)return;let A=Ls(k);m.context.setInputValue("",ne(G.clearPress,k.nativeEvent)),g!=="none"?(m.context.setSelectedValue(Array.isArray(f)?[]:null,ne(G.clearPress,k.nativeEvent)),m.context.setIndices({activeIndex:null,selectedIndex:null,type:A,event:k.nativeEvent})):m.context.setIndices({activeIndex:null,type:A,event:k.nativeEvent}),m.context.inputRef.current?.focus()}},p,_],stateAttributesMapping:CX});return l||E?D:null})});function e4(){return Ml.useContext(JM)}function t4(e){let{children:t,items:o}=e,n=Ml.useMemo(()=>({items:o}),[o]);return(0,QM.jsx)(JM.Provider,{value:n,children:t})}var Ml,QM,JM,RC=c(()=>{"use strict";"use client";Ml=a(I(),1),QM=a(C(),1),JM=Ml.createContext(null)});function Nl(e){let{children:t}=e,{filteredItems:o}=cr(),n=e4(),r=n?n.items:o;return(0,n4.jsx)(o4.Fragment,{children:r.map(t)})}var o4,n4,Vb=c(()=>{"use strict";"use client";o4=a(I(),1);zt();RC();n4=a(C(),1)});var Fb,SC,Hb,_C=c(()=>{"use strict";"use client";Fb=a(I(),1);Ke();Ee();zt();Al();Vb();fu();en();zs();SC=a(C(),1),Hb=Fb.forwardRef(function(t,o){var n;let{render:r,className:i,style:s,children:l,...d}=t,p=Ze(),u=Vs(),m=!!Us(!0),{filteredItems:g,hasItems:h}=cr(),b=p.useState("selectionMode"),y=p.useState("grid"),f=p.useState("readOnly"),v=p.useState("listProps"),x=p.useState("virtualized"),S=p.useState("forceMounted"),w=b==="multiple",R=g.length===0,_=W(k=>{p.set("positionerElement",k)}),E=W(k=>{p.set("listElement",k)}),P=Fb.useMemo(()=>typeof l=="function"?n||(n=(0,SC.jsx)(Nl,{children:l})):l,[l]),M={empty:R},T=u.useState("floatingId"),D=ee("div",t,{state:M,ref:[o,E,m?null:_],props:[v,{children:P,tabIndex:-1,id:T,role:y?"grid":"listbox","aria-multiselectable":w?"true":void 0,"aria-readonly":!y&&f?!0:void 0,onKeyDown(k){if(!(p.state.disabled||p.state.readOnly)&&k.key==="Enter"){let A=p.state.activeIndex;if(A==null)return;ut(k),_b(p,A,k.nativeEvent)}}},d]});if(x)return D;let L=h&&!S?void 0:p.context.labelsRef;return(0,SC.jsx)(Os,{elementsRef:p.context.listRef,labelsRef:L,children:D})})});function _X(e){let t=e.ownerDocument.createTreeWalker(e,NodeFilter.SHOW_TEXT),o=null;for(;t.nextNode();){let n=t.currentNode;n.nodeValue!==""&&(o=n)}return o}function zb(e=!0){let t=pt(),o=Bb.useRef(null);return Bb.useEffect(()=>{if(!e||rt.os.ios)return;let n=o.current;if(n==null)return;let r=_X(n);if(r==null)return;let i=r.data,s=`${i}${RX}`;return r.nodeValue=s,t.start(SX,()=>{r.nodeValue===s&&(r.nodeValue=i)}),()=>{t.clear(),r.nodeValue===s&&(r.nodeValue=i)}},[e,o,t]),o}var Bb,RX,SX,EC=c(()=>{"use strict";"use client";Bb=a(I(),1);Sn();Po();RX="\u2060",SX=200});var r4,Ub,kC=c(()=>{"use strict";"use client";r4=a(I(),1);Ee();EC();Ub=r4.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=zb();return ee("div",t,{ref:[o,d],props:[{children:s,role:"status","aria-live":"polite","aria-atomic":!0},l]})})});function i4(){let e=jb.useContext(IC);if(e===void 0)throw new Error(Te(20));return e}var jb,IC,PC=c(()=>{"use strict";"use client";Ht();jb=a(I(),1),IC=jb.createContext(void 0)});var s4,TC,Wb,AC=c(()=>{"use strict";"use client";s4=a(I(),1);Go();zt();PC();TC=a(C(),1),Wb=s4.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t,i=Ze(),s=i.useState("mounted"),l=i.useState("forceMounted");return s||n||l?(0,TC.jsx)(IC.Provider,{value:n,children:(0,TC.jsx)(Pa,{ref:o,...r})}):null})});var a4,EX,Gb,MC=c(()=>{"use strict";"use client";a4=a(I(),1);zt();be();Gt();Ee();EX={...Bo,...uo},Gb=a4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ze(),d=l.useState("open"),p=l.useState("mounted"),u=l.useState("transitionStatus");return ee("div",t,{state:{open:d,transitionStatus:u},ref:o,stateAttributesMapping:EX,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s]})})});function c4(e){let{nodeId:t,externalTree:o,rootContext:n}=e,r=n.useState("referenceElement"),i=n.useState("floatingElement"),s=n.useState("domReferenceElement"),l=n.useState("open"),d=n.useState("floatingId"),[p,u]=lr.useState(null),m=lr.useRef(null),g=ir(o),h=lr.useMemo(()=>({reference:r,floating:i,domReference:s}),[r,i,s]),b=lT({...e,elements:{...h,...p&&{reference:p}}}),y=lr.useCallback(S=>{let w=Le(S)?{getBoundingClientRect:()=>S.getBoundingClientRect(),getClientRects:()=>S.getClientRects(),contextElement:S}:S;u(w),b.refs.setReference(w)},[b.refs]),f=lr.useMemo(()=>({...b.refs,setPositionReference:y,domReference:m}),[b.refs,y]),v=lr.useMemo(()=>({...b.elements,domReference:s}),[b.elements,s]),x=lr.useMemo(()=>({...b,dataRef:n.context.dataRef,open:l,onOpenChange:n.setOpen,events:n.context.events,floatingId:d,refs:f,elements:v,nodeId:t,rootStore:n}),[b,f,v,t,n,l,d]);return U(()=>{s&&(m.current=s)},[s]),U(()=>{n.context.dataRef.current.floatingContext=x;let S=g?.nodesRef.current.find(w=>w.id===t);S&&(S.context=x)}),lr.useMemo(()=>({...b,context:x,refs:f,elements:v,rootStore:n}),[b,f,v,x,n])}var lr,l4=c(()=>{"use strict";"use client";lr=a(I(),1);Ae();Zw();Rt();Hi()});var kX,d4,p4=c(()=>{"use strict";ti();kX=e=>({name:"arrow",options:e,async fn(t){let{x:o,y:n,placement:r,rects:i,platform:s,elements:l,middlewareData:d}=t,{element:p,padding:u=0}=ei(e,t)||{};if(p==null)return{};let m=wf(u),g={x:o,y:n},h=tp(r),b=ep(h),y=await s.getDimensions(p),f=h==="y",v=f?"top":"left",x=f?"bottom":"right",S=f?"clientHeight":"clientWidth",w=i.reference[b]+i.reference[h]-g[h]-i.floating[b],R=g[h]-i.reference[h],_=l.floating[S]||i.floating[b],E=w/2-R/2,P=_/2-y[b]/2-1,M=Math.min(m[v],P),T=Math.min(m[x],P),D=M,L=_-y[b]-T,k=_/2-y[b]/2+E,A=yf(D,k,L),O=!d.arrow&&zn(r)!=null&&k!==A&&i.reference[b]/2-(k<D?M:T)-y[b]/2<0,V=O?k<D?k-D:k-L:0;return{[h]:g[h]+V,data:{[h]:A,centerOffset:k-A-V,...O&&{alignmentOffset:V}},reset:O}}}),d4=(e,t)=>{let{name:o,fn:n}=kX(e);return{name:o,fn:n,options:[e,t]}}});var u4,m4=c(()=>{"use strict";u4={name:"hide",async fn(e){let{width:t,height:o,x:n,y:r}=e.rects.reference,i=t===0&&o===0&&n===0&&r===0,s=await e.platform.detectOverflow(e,{elementContext:"reference"});return{data:{referenceHidden:s.top-o>=0||s.right-t>=0||s.bottom-o>=0||s.left-t>=0||i}}}}});var Dl,NC=c(()=>{"use strict";Dl={sideX:"left",sideY:"top"}});var $b,qb,f4,g4,h4,b4,x4,DC=c(()=>{"use strict";$b="--available-width",qb="--available-height",f4="--anchor-width",g4="--anchor-height",h4="--transform-origin",b4="--positioner-width",x4="--positioner-height"});function S4(e,t,o){let n=e==="inline-start"||e==="inline-end";return{top:"top",right:n?o?"inline-start":"inline-end":"right",bottom:"bottom",left:n?o?"inline-end":"inline-start":"left"}[t]}function C4(e,t,o){let{rects:n,placement:r}=e;return{side:S4(t,zo(r),o),align:zn(r)||"center",anchor:{width:n.reference.width,height:n.reference.height},positioner:{width:n.floating.width,height:n.floating.height}}}function Ol(e){return IX(e,c4)}function IX(e,t){let{anchor:o,positionMethod:n="absolute",side:r="bottom",sideOffset:i=0,align:s="center",alignOffset:l=0,collisionBoundary:d,collisionPadding:p=5,sticky:u=!1,arrowPadding:m=5,disableAnchorTracking:g=!1,inline:h,keepMounted:b=!1,floatingRootContext:y,mounted:f,collisionAvoidance:v,shift:x,nodeId:S,adaptiveOrigin:w,lazyFlip:R=!1,externalTree:_}=e,E=v.side||"flip",P=v.align||"flip",M=v.fallbackAxisSide||"end",T=x?.crossAxis??!1,D=x?.rootBoundary,L=typeof o=="function"?o:void 0,k=W(L),A=L?k:o,O=ht(o),V=ht(f),z=nn()==="rtl",[F,B]=Gn.useState(null);!f&&F!==null&&B(null);let X=R==="placement",q=F?zo(F):null,oe=F&&X?zn(F)||"center":null,H=q||{top:"top",right:"right",bottom:"bottom",left:"left","inline-end":z?"left":"right","inline-start":z?"right":"left"}[r],Y=oe||s,te=Y==="center"?H:`${H}-${Y}`,J=p;typeof J=="number"?J={top:J,right:J,bottom:J,left:J}:J&&(J={top:J.top||0,right:J.right||0,bottom:J.bottom||0,left:J.left||0});let ye=1,se=r==="bottom"?ye:0,Ce=r==="top"?ye:0,_e=r==="right"?ye:0,me=r==="left"?ye:0,ve={boundary:d==="clipping-ancestors"?"clippingAncestors":d,padding:J},ce=Gn.useRef(null),xe=ht(i),de=ht(l),pe=typeof i!="function"?i:0,Ie=typeof l!="function"?l:0,le=[];h&&le.push(h),le.push($w(ze=>{let xt=C4(ze,r,z),Tt=typeof xe.current=="function"?xe.current(xt):xe.current,qt=typeof de.current=="function"?de.current(xt):de.current;return{mainAxis:Tt,crossAxis:qt,alignmentAxis:qt}},[pe,Ie,z,r]));let Me=P==="none"&&E!=="shift",$=!Me&&(u||T||E==="shift"),fe=E==="none"?null:Kw({...ve,padding:{top:J.top+ye+se,right:J.right+ye+me,bottom:J.bottom+ye+Ce,left:J.left+ye+_e},mainAxis:!T&&E==="flip",crossAxis:P==="flip"?"alignment":!1,fallbackAxisSideDirection:M}),Fe=Me?null:qw({...ve,rootBoundary:D,mainAxis:P!=="none",crossAxis:$,limiter:u||T?void 0:Yw(ze=>{if(!ce.current)return{};let{width:xt,height:Tt}=ce.current.getBoundingClientRect(),qt=_n(zo(ze.placement)),At=qt==="y"?xt:Tt,co=qt==="y"?J.left+J.right:J.top+J.bottom;return{offset:At/2+co/2}})},[ve,u,T,D,J,P]);E==="shift"||P==="shift"||Y==="center"?le.push(Fe,fe):le.push(fe,Fe),le.push(Xw({...ve,apply({elements:{floating:ze},availableWidth:xt,availableHeight:Tt,rects:qt}){if(!V.current)return;let At=ze.style;At.setProperty(v4,`${xt}px`),At.setProperty(w4,`${Tt}px`);let co=et(ze).devicePixelRatio||1,{x:Qt,y:we,width:Ft,height:lo}=qt.reference,Cn=(Math.round((Qt+Ft)*co)-Math.round(Qt*co))/co,wt=(Math.round((we+lo)*co)-Math.round(we*co))/co;At.setProperty(f4,`${Cn}px`),At.setProperty(g4,`${wt}px`)}}),d4(ze=>({element:ce.current||Pe(ze.elements.floating).createElement("div"),padding:ce.current?m:0}),[m]),{name:"transformOrigin",fn(ze){let{elements:{floating:xt},middlewareData:Tt,placement:qt,platform:At,rects:co,y:Qt}=ze,we=zo(qt),Ft=zn(qt),lo=_n(we)==="y",Cn=ce.current,wt=typeof i=="function"?i(C4(ze,r,z)):i,$r;if(!Cn&&Ft&&Math.abs(lo?Tt.shift?.x||0:Tt.shift?.y||0)<=1)$r=Ft==="start"===(lo&&At.isRTL?.(xt)===!0)?"100%":"0%";else{let fa=lo?Tt.arrow?.x||0:Tt.arrow?.y||0,Lc=lo?Cn?.clientWidth||0:Cn?.clientHeight||0;$r=`${fa+Lc/2}px`}let yt=we==="top"||we==="left"?`calc(100% + ${wt}px)`:`${-wt}px`;return $&&lo&&Math.abs(Tt.shift?.y||0)>wt&&(yt=`${co.reference.y+co.reference.height/2-Qt}px`),xt.style.setProperty(h4,lo?`${$r} ${yt}`:`${yt} ${$r}`),{}}},u4,w),U(()=>{!f&&y&&y.update({referenceElement:null,floatingElement:null,domReferenceElement:null,positionReference:null})},[f,y]);let Ge=Gn.useMemo(()=>({ancestorScroll:!g,elementResize:!g&&typeof ResizeObserver<"u",layoutShift:!g&&typeof IntersectionObserver<"u"}),[g]),{refs:j,elements:Z,x:Re,y:re,middlewareData:he,update:dt,placement:bt,context:ot,isPositioned:at,floatingStyles:sn}=t({rootContext:y,open:b?f:void 0,placement:te,middleware:le,strategy:n,whileElementsMounted:b?void 0:(...ze)=>bp(...ze,Ge),nodeId:S,externalTree:_}),{sideX:Gr,sideY:tr}=he.adaptiveOrigin||Dl,Ko=at?n:"fixed",wn=Gn.useMemo(()=>{let ze;return at?w?ze={position:Ko,[Gr]:Re,[tr]:re}:ze={...sn,position:Ko}:ze={position:Ko,top:0,left:0},ze[v4]="100vw",ze[w4]="100vh",at||(ze.opacity=0),ze},[w,Ko,Gr,Re,tr,re,sn,at]),an=Gn.useRef(null);U(()=>{if(!f)return;let ze=O.current,xt=typeof ze=="function"?ze():ze,qt=(R4(xt)?xt.current:xt)||null||null;qt!==an.current&&(j.setPositionReference(qt),an.current=qt)},[f,j,A,O]),Gn.useEffect(()=>{if(!f)return;let ze=O.current;typeof ze!="function"&&R4(ze)&&ze.current!==an.current&&(j.setPositionReference(ze.current),an.current=ze.current)},[f,j,A,O]),Gn.useEffect(()=>{if(b&&f&&Z.reference&&Z.floating)return bp(Z.reference,Z.floating,dt,Ge)},[b,f,Z,dt,Ge]);let cn=zo(bt),Pt=S4(r,cn,z),Vt=zn(bt)||"center",ao=!!he.hide?.referenceHidden;U(()=>{R&&f&&at&&(cn!==H||X&&Vt!==Y)&&B(bt)},[R,X,f,at,bt,cn,Vt,H,Y]);let Ln=Gn.useMemo(()=>({position:"absolute",top:he.arrow?.y,left:he.arrow?.x}),[he.arrow]),Zt=he.arrow?.centerOffset!==0;return Gn.useMemo(()=>({positionerStyles:wn,arrowStyles:Ln,arrowRef:ce,arrowUncentered:Zt,side:Pt,align:Vt,physicalSide:cn,anchorHidden:ao,refs:j,context:ot,isPositioned:at,update:dt}),[wn,Ln,ce,Zt,Pt,Vt,cn,ao,j,ot,at,dt])}function R4(e){return e!=null&&"current"in e}var Gn,v4,w4,Yb=c(()=>{"use strict";"use client";Gn=a(I(),1);ti();mo();Ae();Li();Ke();Go();l4();Xi();p4();m4();NC();DC();v4=$b,w4=qb});function js(e){return e==="starting"?I5:Ue}var Iu=c(()=>{"use strict";Nt();Rs()});function Ll(e,t,{styles:o,transitionStatus:n,props:r,refs:i,hidden:s,inert:l=!1}){let d={...o};return l&&(d.pointerEvents="none"),ee("div",e,{state:t,ref:i,props:[{role:"presentation",hidden:s,style:d},js(n),r],stateAttributesMapping:Bo})}var Kb=c(()=>{"use strict";"use client";be();Ee();Iu()});function Xb(e,t,o,n){let[r,i]=_4.useState(!1);U(()=>{if(!e||!t||o==null){i(!1);return}let s=Pe(o).documentElement.clientWidth,l=o.offsetWidth;i(s>0&&l>0&&l>=s-PX)},[e,t,o]),Ig(e&&(!t||r),n)}var _4,PX,OC=c(()=>{"use strict";"use client";_4=a(I(),1);mo();s1();Ae();PX=20});var E4,Zb,Qb,LC=c(()=>{"use strict";"use client";E4=a(I(),1);Ae();Ke();yp();zt();Al();zs();Yb();PC();Rs();Eg();Kb();OC();Zb=a(C(),1),Qb=E4.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:u,collisionBoundary:m="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:y=!1,collisionAvoidance:f=Tf,style:v,...x}=t,S=Ze(),w=Vs(),R=i4(),_=S.useState("modal"),E=S.useState("open"),P=S.useState("mounted"),M=S.useState("openMethod"),T=S.useState("positionerElement"),D=S.useState("triggerElement"),L=S.useState("inputElement"),k=S.useState("inputGroupElement"),A=S.useState("inputInsidePopup"),O=S.useState("transitionStatus"),V=di(),z=Ol({anchor:i??(A?D:k??L),floatingRootContext:w,positionMethod:s,mounted:P,side:l,sideOffset:p,align:d,alignOffset:u,arrowPadding:h,collisionBoundary:m,collisionPadding:g,sticky:b,disableAnchorTracking:y,keepMounted:R,collisionAvoidance:f,lazyFlip:!0});Xb(E&&_,M==="touch",T,D);let F={open:E,side:z.side,align:z.align,anchorHidden:z.anchorHidden,empty:V};U(()=>{S.set("popupSide",z.side)},[S,z.side]);let B=W(q=>{S.set("positionerElement",q)}),X=Ll(t,F,{styles:z.positionerStyles,transitionStatus:O,props:x,refs:[o,B],hidden:!P,inert:!E});return(0,Zb.jsxs)(hC.Provider,{value:z,children:[P&&_&&(0,Zb.jsx)(dl,{inert:Is(!E),cutout:k??L??D}),X]})})});var Jb,Pu,TX,ex,VC=c(()=>{"use strict";"use client";Jb=a(I(),1);Ae();Go();Ee();zt();be();Al();ni();Gt();en();Iu();bC();vu();zs();Pu=a(C(),1),TX={...Bo,...uo},ex=Jb.forwardRef(function(t,o){let{render:n,className:r,style:i,initialFocus:s,finalFocus:l,...d}=t,p=Ze(),u=Us(),m=Vs(),g=p.useState("mounted"),h=p.useState("open"),b=p.useState("openMethod"),y=p.useState("popupProps"),f=p.useState("transitionStatus"),v=p.useState("inputInsidePopup"),x=p.useState("inputElement"),S=p.useState("modal"),w=p.useState("id"),R=di(),_=d.id??(v?ub(w):void 0);U(()=>(p.set("popupId",p.context.popupRef.current?.id||_),()=>{p.set("popupId",void 0)}),[p,_]),Ao({open:h,ref:p.context.popupRef,onComplete(){h&&p.context.onOpenChangeComplete(!0)}});let E={open:h,side:u.side,align:u.align,anchorHidden:u.anchorHidden,transitionStatus:f,empty:R},P=ee("div",t,{state:E,ref:[o,p.context.popupRef],props:[y,{id:_,role:v?"dialog":"presentation",onFocus(k){let A=qe(k.nativeEvent);b!=="touch"&&(ae(p.state.listElement,A)||A===k.currentTarget)&&p.context.inputRef.current?.focus()}},js(f),d],stateAttributesMapping:TX}),T=s===void 0?v?k=>k==="touch"?p.context.popupRef.current:x:!1:s,D;l!=null?D=l:D=v?void 0:!1;let L=!v||S;return(0,Pu.jsx)(Aa,{context:m,disabled:!g,modal:L,openInteractionType:b,initialFocus:T,returnFocus:D,getInsideElements:()=>[p.context.startDismissRef.current,p.context.endDismissRef.current],children:(0,Pu.jsxs)(Jb.Fragment,{children:[P,L&&(0,Pu.jsx)(Ab,{ref:p.context.endDismissRef})]})})})});var k4,tx,FC=c(()=>{"use strict";"use client";k4=a(I(),1);Al();zt();Ee();be();tx=k4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ze(),{arrowRef:d,side:p,align:u,arrowUncentered:m,arrowStyles:g}=Us(),b={open:l.useState("open"),side:p,align:u,uncentered:m};return ee("div",t,{ref:[d,o],stateAttributesMapping:Bo,state:b,props:{style:g,"aria-hidden":!0,...s}})})});function I4(){let e=ox.useContext(HC);if(e===void 0)throw new Error(Te(18));return e}var ox,HC,BC=c(()=>{"use strict";"use client";Ht();ox=a(I(),1),HC=ox.createContext(void 0)});var Vl,zC,nx,UC=c(()=>{"use strict";"use client";Vl=a(I(),1);Ee();BC();RC();zt();zC=a(C(),1),nx=Vl.forwardRef(function(t,o){let{render:n,className:r,style:i,items:s,...l}=t,p=Ze().useState("grid"),[u,m]=Vl.useState(),g=Vl.useMemo(()=>({labelId:u,setLabelId:m,items:s}),[u,m,s]),h=ee("div",t,{ref:o,props:[{role:p?"rowgroup":"group","aria-labelledby":u},l]}),b=(0,zC.jsx)(HC.Provider,{value:g,children:h});return s?(0,zC.jsx)(t4,{items:s,children:b}):b})});var P4,rx,jC=c(()=>{"use strict";"use client";P4=a(I(),1);Ae();Rn();BC();Ee();rx=P4.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=I4(),p=Dt(s);return U(()=>(d(p),()=>{d(m=>m===p?void 0:m)}),[p,d]),ee("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});function T4(){let e=ix.useContext(WC);if(!e)throw new Error(Te(19));return e}var ix,WC,GC=c(()=>{"use strict";"use client";Ht();ix=a(I(),1),WC=ix.createContext(void 0)});function A4(){return sx.useContext($C)}var sx,$C,qC=c(()=>{"use strict";"use client";sx=a(I(),1),$C=sx.createContext(!1)});function N4(e){let{componentProps:t,forwardedRef:o,virtualized:n,indexFromFilter:r}=e,{render:i,className:s,style:l,value:d=null,index:p,disabled:u=!1,nativeButton:m=!1,...g}=t,h=Qi.useRef(null),b=El({guess:!0,index:p,textRef:h}),y=Ze(),f=A4(),v=mM(),{props:x,id:S,selectionMode:w,disabled:R,readOnly:_,isItemEqualToValue:E}=y.useState("itemRoot"),P=R||u,M=w!=="none",T=p??r??b.index,D=T!==-1,L=y.useState("isActive",T),k=y.useState("isSelected",d),A=Qi.useRef(null),O=S!=null&&D?`${S}-${T}`:void 0,V=k&&M;U(()=>{if(!(D&&(n||p!=null)))return;let Y=y.context.listRef.current;return Y[T]=A.current,()=>{delete Y[T]}},[D,n,T,p,y]),U(()=>{if(!D||v)return;let H=y.context.valuesRef.current;return H[T]=d,()=>{delete H[T]}},[D,v,T,d,y]),U(()=>{if(!D||v)return;let H=y.state.selectedValue,Y=y.state.selectedIndex;y.state.selectionMode==="multiple"&&Array.isArray(H)?Y=nb(T,d,y.context.valuesRef.current,H,E,Y):Mo(d,H,E)&&(Y=T),y.set("selectedIndex",Y)},[D,v,y,T,d,E]);let{getButtonProps:Q,buttonRef:z}=io({disabled:P,focusableWhenDisabled:!0,native:m,composite:!0}),F={disabled:P,selected:V,highlighted:L};function B(H){function Y(){y.context.handleSelection(H,d)}y.state.submitOnItemClick?(M4.flushSync(Y),y.context.requestSubmit()):Y()}let X={id:O,role:f?"gridcell":"option","aria-selected":M?V:void 0,tabIndex:void 0,onPointerDownCapture(H){H.isPrimary&&(y.context.pointerDownItemRef.current=H.currentTarget),H.preventDefault()},onMouseDown(H){H.preventDefault()},onClick(H){P||_||B(H.nativeEvent)},onMouseUp(H){let Y=y.context.pointerDownItemRef.current===H.currentTarget;y.context.pointerDownItemRef.current=null,!(P||_||H.button!==0||Y||!L)&&B(H.nativeEvent)}},q=ee("div",t,{ref:[z,o,b.ref,A],state:F,props:[x,X,g,Q]}),oe=Qi.useMemo(()=>({selected:V,textRef:h}),[V,h]);return(0,Tu.jsx)(WC.Provider,{value:oe,children:q})}function AX(e){let{componentProps:t,forwardedRef:o}=e,r=Ze().useState("isItemEqualToValue"),{flatFilteredValues:i}=cr(),s=t.value??null,l=Ar(i,s,r);return(0,Tu.jsx)(N4,{componentProps:t,forwardedRef:o,virtualized:!0,indexFromFilter:l})}var Qi,M4,Tu,ax,YC=c(()=>{"use strict";"use client";Qi=a(I(),1),M4=a(or(),1);Ae();zt();eb();Ee();GC();Mi();qC();ai();Tu=a(C(),1);ax=Qi.memo(Qi.forwardRef(function(t,o){let r=Ze().useState("virtualized");return r&&t.index==null?(0,Tu.jsx)(AX,{componentProps:t,forwardedRef:o}):(0,Tu.jsx)(N4,{componentProps:t,forwardedRef:o,virtualized:r,indexFromFilter:void 0})}))});var D4,O4=c(()=>{"use strict";"use client";YC();D4=ax});var L4,V4,cx,KC=c(()=>{"use strict";"use client";L4=a(I(),1);Ee();qC();V4=a(C(),1),cx=L4.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ee("div",t,{ref:o,props:[{role:"row"},s]});return(0,V4.jsx)($C.Provider,{value:!0,children:l})})});var F4,lx,XC=c(()=>{"use strict";"use client";F4=a(I(),1);Ee();zt();EC();lx=F4.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,{filteredItems:d}=cr(),p=Ze(),u=zb(),m=d.length===0?s:null;return ee("div",t,{ref:[o,p.context.emptyRef,u],props:[{children:m,role:"status","aria-live":"polite","aria-atomic":!0},l]})})});var H4,Fl,dx=c(()=>{"use strict";"use client";H4=a(I(),1);Ee();Fl=H4.forwardRef(function(t,o){let{className:n,render:r,orientation:i="horizontal",style:s,...l}=t;return ee("div",t,{state:{orientation:i},ref:o,props:[{role:"presentation"},l]})})});var B4,z4=c(()=>{"use strict";"use client";dx();B4=Fl});function px(){return cr().filteredItems}var ZC=c(()=>{"use strict";zt()});var eo={};Mt(eo,{Arrow:()=>tx,Backdrop:()=>Gb,Clear:()=>Lb,Collection:()=>Nl,Empty:()=>lx,Group:()=>nx,GroupLabel:()=>rx,Icon:()=>Ob,Input:()=>Mb,InputGroup:()=>YM,Item:()=>D4,List:()=>Hb,Popup:()=>ex,Portal:()=>Wb,Positioner:()=>Qb,Root:()=>DM,Row:()=>cx,Separator:()=>B4,Status:()=>Ub,Trigger:()=>jM,Value:()=>FM,useFilter:()=>Il,useFilteredItems:()=>px});var U4=c(()=>{"use strict";OM();HM();WM();xC();KM();wC();CC();_C();kC();AC();MC();LC();VC();FC();UC();jC();O4();KC();Vb();XC();z4();wu();ZC()});var QRe,JRe,j4=c(()=>{"use strict";be();QRe=$e.popupOpen,JRe=$e.pressed});var W4=c(()=>{"use strict"});var tSe,oSe,nSe,QC=c(()=>{"use strict";be();tSe=$e.popupOpen,oSe=N.startingStyle,nSe=N.endingStyle});var G4=c(()=>{"use strict";QC()});var sSe,aSe,cSe,lSe,JC=c(()=>{"use strict";be();sSe=N.open,aSe=N.closed,cSe=N.startingStyle,lSe=N.endingStyle});var eR=c(()=>{"use strict"});var pSe,uSe,mSe,fSe,gSe,tR=c(()=>{"use strict";be();pSe=N.open,uSe=N.closed,mSe=N.anchorHidden,fSe=N.side,gSe=N.align});var bSe,xSe,ySe,vSe,wSe,CSe,RSe,oR=c(()=>{"use strict";be();bSe=N.open,xSe=N.closed,ySe=N.startingStyle,vSe=N.endingStyle,wSe=N.side,CSe=N.align,RSe=N.anchorHidden});var _Se,ESe,kSe,ISe,nR=c(()=>{"use strict";be();_Se=N.open,ESe=N.closed,kSe=N.side,ISe=N.align});var Z4=c(()=>{"use strict"});var Q4=c(()=>{"use strict"});var Ws=c(()=>{"use strict"});var Nr=c(()=>{"use strict";U4();j4();xb();W4();G4();JC();eR();tR();oR();nR();Q4();Ws()});var J4,rR,eN=c(()=>{"use strict";"use client";J4=a(I(),1);sf();Ee();rR=J4.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,focusableWhenDisabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{getButtonProps:u,buttonRef:m}=io({disabled:i,focusableWhenDisabled:s,native:l});return ee("button",t,{state:{disabled:i},ref:[o,m],props:[p,u]})})});var tN=c(()=>{"use strict"});var iR=c(()=>{"use strict";eN();tN()});var oN=c(()=>{"use strict"});function mx(){return ux.useContext(sR)}var ux,sR,fx=c(()=>{"use strict";"use client";ux=a(I(),1),sR=ux.createContext({disabled:!1})});var nN=c(()=>{"use strict"});var VSe,FSe,rN=c(()=>{"use strict";Gt();VSe=je.startingStyle,FSe=je.endingStyle});var iN=c(()=>{"use strict";nN();oN();rN()});function Ja(e,t){return{...e,state:{...e.state,valid:!t&&e.state.valid}}}var gx=c(()=>{"use strict"});function lR(e,t){return e.matches(":disabled")?!1:!t||e.form===t?!0:e.form===null&&!e.hasAttribute("form")}function sN(e,t){let o=null;for(let n of e.keys())if(lR(n,t)){if(!n.validity.valid)return n;o??=n}return o}function aN(e){return{...Za,valid:!e,customError:e}}function cR(e){return e&&e.validationMessage?[e.validationMessage]:[]}function cN(e){let{elementRef:t,formRef:o}=on(),{setValidityData:n,validate:r,validityData:i,validationDebounceTime:s,invalid:l,markedDirtyRef:d,state:p,shouldValidateOnChange:u,validationMode:m,registeredFieldIdRef:g}=e,{controlId:h,getDescriptionProps:b}=$t(),y=pt(),f=Ji.useRef(null),v=nt(()=>new Map).current,x=Ji.useRef(0),S=Ji.useRef(null),w=Ji.useCallback((M,T)=>(v.set(M,T),()=>{v.delete(M)}),[v]),R=W(()=>{let M=sN(v,t.current);return M&&v.get(M)?.controlRef.current||null}),_=W(async(M,T=!1)=>{x.current+=1;let D=x.current;function L(H,Y=l){let te=g.current??h;if(te==null)return;let J=o.current.fields.get(te);if(!J)return;let ye=Ja(H,Y);o.current.fields.set(te,{...J,validityData:ye})}function k(H,Y){let te=H.valid===!1?Y:[];return{value:M,state:H,error:te[0]??"",errors:te,initialValue:i.initialValue}}function A(H,Y){let te=H.validity.customError?H.validationMessage:"",J=Y.replace(/\r\n?/g,`
`);H.setCustomValidity(J),S.current=[H,J,te]}function O(){let H=S.current;S.current=null,H&&(!H[0].willValidate||H[0].validationMessage===H[1])&&H[0].setCustomValidity(H[2])}function V(H,Y,te){let J=k(H,Y);L(J,te),n(J)}function Q(H){let Y=aR.reduce((J,ye)=>(J[ye]=H.validity[ye],J),{}),te=!1;for(let J of aR)if(J!=="valid"){if(J==="valueMissing"&&Y[J])te=!0;else if(Y[J])return Y}return te&&!d.current&&(Y.valid=!0,Y.valueMissing=!1),Y}function z(){return v.size>0?sN(v,t.current):f.current}let F=z();function B(){return F=z(),F?.willValidate?Q(F):aN(!1)}if(T){if(p.valid!==!1||!F)return;if(!F.validity.valueMissing){O();let H=z(),Y=H?.validity.customError?cR(H):[];V(aN(Y.length>0),Y,!1);return}for(let H of aR)if(H!=="valid"&&H!=="valueMissing"&&H!=="customError"&&F.validity[H])return}y.clear(),O();let X=B(),q=cR(F),oe=u();if(q.length===0||oe){let H=Array.from(o.current.fields.values()).reduce((J,ye)=>(ye.name&&(J[ye.name]=ye.getValue()),J),{}),Y=r(M,H),te;if(typeof Y=="object"&&Y!==null&&"then"in Y){if(X.valid===!1?V(X,q):(m==="onSubmit"||!i.state.customError)&&(X.valid=null,V(X,q)),te=await Y,D!==x.current)return;X=B()}else te=Y;q=te?[].concat(te).filter(Boolean):[],q.length>0?(X.valid=!1,X.customError=!0,F?.willValidate&&A(F,q.join(`
`))):q=cR(F)}V(X,q)}),E=W((M,T=!1)=>{if(y.clear(),x.current+=1,T)return;let D=u();D&&M!==""&&s?y.start(s,()=>{_(M)}):_(M,!D)}),P=Ji.useCallback((M,T={})=>Je(b(T),p.valid===!1&&!p.disabled&&!M?{"aria-invalid":!0}:Ue),[b,p.disabled,p.valid]);return Ji.useMemo(()=>({getValidationProps:P,inputRef:f,registeredInputs:v,registerInput:w,getInputControl:R,commit:_,change:E}),[P,v,w,R,_,E])}var Ji,aR,dR=c(()=>{"use strict";"use client";Ji=a(I(),1);Nt();Po();Ke();Ho();Wn();Ai();hn();Ki();gx();aR=Object.keys(Za)});var lN=c(()=>{"use strict"});var dN=c(()=>{"use strict";lN()});var pN=c(()=>{"use strict"});var uN=c(()=>{"use strict"});var JSe,e_e,mN=c(()=>{"use strict";Gt();JSe=je.startingStyle,e_e=je.endingStyle});var fN=c(()=>{"use strict";uN();mN();QA();pN();ZA()});function hN(e){let{multiple:t=!1,defaultValue:o,value:n,onValueChange:r,autoComplete:i,...s}=e;return(0,gN.jsx)(bb,{...s,selectionMode:t?"multiple":"single",selectedValue:n,defaultSelectedValue:o,onSelectedValueChange:r,formAutoComplete:i})}var o_e,gN,bN=c(()=>{"use strict";"use client";o_e=a(I(),1);pC();gN=a(C(),1)});function xN(e,t){let o=Dt(e);return U(()=>(t(o),()=>{t(n=>n===o?void 0:n)}),[o,t]),o}var yN=c(()=>{"use strict";"use client";Ae();Rn()});function Hl(e={}){let{id:t,fallbackControlId:o,native:n=!1,setLabelId:r,focusControl:i}=e,{controlId:s,setLabelId:l}=$t(),d=W(h=>{l(h),r?.(h)}),p=xN(t,d),u=s??o;function m(h){if(i){i(h,u);return}if(!u)return;let b=$X(h.currentTarget,u);We(b)&&qX(b)}function g(h){let b=qe(h.nativeEvent);Zo(b,"button,input,select,textarea")||(!h.defaultPrevented&&h.detail>1&&h.preventDefault(),!n&&m(h))}return n?{id:p,htmlFor:u,onMouseDown:g}:{id:p,onClick:g,onPointerDown(h){h.preventDefault()}}}function $X(e,t){let o=e.getRootNode();for(;Fn(o);){let n=o.getElementById(t);if(n)return n;o=o.host.getRootNode()}return Pe(e).getElementById(t)}function qX(e){e.focus({focusVisible:!0})}var hx=c(()=>{"use strict";"use client";Rt();mo();Ke();en();yN();Wn()});var pR,vN,wN=c(()=>{"use strict";"use client";pR=a(I(),1);Ee();go();hn();hx();_u();zt();vN=pR.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=it(),p=Ze(),u=p.useState("inputInsidePopup"),m=p.useState("triggerElement"),g=p.useState("inputElement"),h=p.useState("id"),b=Cb(h),y=m?.id??(u?h:void 0),f=Hl({id:b,fallbackControlId:y,setLabelId(v){let x=typeof v=="function"?v(p.state.labelId):v;p.set("labelId",x)}});return ee("div",t,{ref:o,state:d.state,props:[f,s],stateAttributesMapping:Jt})})});function SN(e){let{children:t,placeholder:o}=e,n=Ze(),r=n.useState("itemToStringLabel"),i=n.useState("selectedValue"),s=n.useState("items"),l=n.useState("selectionMode")==="multiple",d=n.useState("hasSelectedValue"),p=!d&&o!=null&&t==null,u=n.useState("hasNullItemLabel",p),m=null;return typeof t=="function"?m=t(i):t!=null?m=t:!d&&o!=null&&!u?m=o:l&&Array.isArray(i)?m=cb(i,s,r):m=bu(i,s,r),(0,RN.jsx)(CN.Fragment,{children:m})}var CN,RN,_N=c(()=>{"use strict";"use client";CN=a(I(),1);zt();Mr();RN=a(C(),1)});var Bl,bx,uR=c(()=>{"use strict";"use client";Bl=a(I(),1);Ma();ni();Ee();Gt();bx=Bl.memo(Bl.forwardRef(function(t,o){let{render:n,className:r,style:i,keepMounted:s,selected:l,...d}=t,p=Bl.useRef(null),{transitionStatus:u,setMounted:m}=sr(l),h=ee("span",t,{ref:[o,p],state:{selected:l,transitionStatus:u},props:[{"aria-hidden":!0,children:"\u2714\uFE0F"},d],stateAttributesMapping:uo});return Ao({batch:!0,enabled:!l,open:l,ref:p,onComplete(){l||m(!1)}}),h}))});var EN,kN,IN,PN=c(()=>{"use strict";"use client";EN=a(I(),1);GC();uR();kN=a(C(),1),IN=EN.forwardRef(function(t,o){let{selected:n}=T4();return t.keepMounted||n?(0,kN.jsx)(bx,{...t,selected:n,ref:o}):null})});var zl,mR,TN,AN=c(()=>{"use strict";"use client";zl=a(I(),1);Nt();Ee();Pb();fu();zt();yC();mR=a(C(),1),TN=zl.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ze(),d=l.useState("hasSelectionChips"),p=zl.useRef([]),u=ee("div",t,{ref:[o,l.context.chipsContainerRef],props:[d?{role:"toolbar"}:Ue,{onMouseDown(g){Nb(g,l,l.state.disabled)}},s]}),m=zl.useMemo(()=>({chipsRef:p}),[]);return(0,mR.jsx)(gC.Provider,{value:m,children:(0,mR.jsx)(Os,{elementsRef:p,children:u})})})});function MN(){let e=xx.useContext(fR);if(!e)throw new Error(Te(17));return e}var xx,fR,gR=c(()=>{"use strict";"use client";Ht();xx=a(I(),1),fR=xx.createContext(void 0)});var yx,hR,NN,DN,ON=c(()=>{"use strict";"use client";yx=a(I(),1),hR=a(or(),1);Ee();Pb();zt();eb();gR();en();gt();ct();Xi();zs();NN=a(C(),1),DN=yx.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ze(),{chipsRef:d}=Ib(),p=nn(),u=l.useState("disabled"),m=l.useState("readOnly"),g=l.useState("selectedValue"),{ref:h,index:b}=El();function y(S){let w=b,[R,_]=Sb(p);return S.key===R?(S.preventDefault(),b>0?w=b-1:w=void 0):S.key===_?(S.preventDefault(),b<d.current.length-1?w=b+1:w=void 0):S.key==="Backspace"||S.key==="Delete"?(w=UM(b,g.length),ut(S),hR.flushSync(()=>{l.context.setIndices({activeIndex:null,selectedIndex:null,type:G.keyboard,event:S.nativeEvent}),l.context.setSelectedValue(g.filter((E,P)=>P!==b),ne(G.none,S.nativeEvent))})):S.key==="Enter"||S.key===" "?(ut(S),w=void 0):S.key==="ArrowDown"||S.key==="ArrowUp"?(ut(S),hR.flushSync(()=>{l.context.setOpen(!0,ne(G.listNavigation,S.nativeEvent))}),w=void 0):S.key.length===1&&!S.ctrlKey&&!S.metaKey&&!S.altKey&&(w=void 0),w}let v=ee("div",t,{ref:[o,h],state:{disabled:u},props:[{tabIndex:-1,"aria-disabled":u||void 0,"aria-readonly":m||void 0,onKeyDown(S){if(u||m)return;let w=y(S);w===void 0?l.context.inputRef.current?.focus():d.current[w]?.focus()}},s]}),x=yx.useMemo(()=>({index:b}),[b]);return(0,NN.jsx)(fR.Provider,{value:x,children:v})})});var LN,VN,FN=c(()=>{"use strict";"use client";LN=a(I(),1);Ee();zt();gR();Mi();en();gt();ct();gu();ai();VN=LN.forwardRef(function(t,o){let{render:n,className:r,disabled:i=!1,nativeButton:s=!0,style:l,...d}=t,p=Ze(),{index:u}=MN(),m=p.useState("disabled"),g=p.useState("readOnly"),h=p.useState("selectedValue"),b=p.useState("isItemEqualToValue"),y=m||i,{buttonRef:f,getButtonProps:v}=io({native:s,disabled:y||g,focusableWhenDisabled:!0}),x={disabled:y};function S(_,E){let P=p.state.activeIndex;if(P==null)return;let M=Ar(p.context.valuesRef.current,_,b);M!==-1&&P===M&&p.context.setIndices({activeIndex:null,type:Ls(E),event:E})}function w(_){let E=ne(G.chipRemovePress,_.nativeEvent),P=h[u];return S(P,_.nativeEvent),p.context.setSelectedValue(h.filter((M,T)=>T!==u),E),p.context.inputRef.current?.focus(),E}return ee("button",t,{ref:[o,f],state:x,props:[{tabIndex:-1,onMouseDown(_){_.preventDefault()},onClick(_){w(_).isPropagationAllowed||_.stopPropagation()},onKeyDown(_){(_.key==="Enter"||_.key===" ")&&(w(_).isPropagationAllowed||ut(_))}},d,v]})})});var HN,BN=c(()=>{"use strict";"use client";dx();HN=Fl});function zN(e,t){let{getValue:o,getLabel:n}=t,r=null;function i(){if(r===null){let l=new Map,d=e?Xa(e):wo;for(let p of d){if(p==null)continue;let u=o(p);l.has(u)||l.set(u,p)}r=l}return r}function s(l){return l==null?l:o(l)}return{data:e,value:s,hasValue(l,d){return Cu(i(),l,d)!==void 0},itemLabel:n,label(l,d,p){let u=Cu(i(),l,d);return u!==void 0?n(u):$o(l,p)}}}var UN=c(()=>{"use strict";Nt();Mr();dC()});var St={};Mt(St,{Arrow:()=>tx,Backdrop:()=>Gb,Chip:()=>DN,ChipRemove:()=>VN,Chips:()=>TN,Clear:()=>Lb,Collection:()=>Nl,Empty:()=>lx,Group:()=>nx,GroupLabel:()=>rx,Icon:()=>Ob,Input:()=>Mb,InputGroup:()=>Db,Item:()=>ax,ItemIndicator:()=>IN,Label:()=>vN,List:()=>Hb,Popup:()=>ex,Portal:()=>Wb,Positioner:()=>Qb,Root:()=>hN,Row:()=>cx,Separator:()=>HN,Status:()=>Ub,Trigger:()=>Eb,Value:()=>SN,createItems:()=>zN,useFilter:()=>PM,useFilteredItems:()=>px});var jN=c(()=>{"use strict";bN();wN();_N();xC();vC();fC();_C();kC();AC();MC();LC();VC();FC();wC();UC();jC();YC();PN();AN();ON();FN();KC();Vb();XC();CC();BN();wu();ZC();UN()});var WN=c(()=>{"use strict"});var GEe,$Ee,GN=c(()=>{"use strict";be();GEe=$e.popupOpen,$Ee=$e.pressed});var YEe,KEe,$N=c(()=>{"use strict";Gt();YEe=je.startingStyle,KEe=je.endingStyle});var Tn=c(()=>{"use strict";jN();xb();WN();GN();JC();eR();tR();oR();nR();Z4();$N();QC();Ws()});var bR=c(()=>{"use strict"});function YN(e){let t=vx.useContext(ZX);if(t===void 0&&!e)throw new Error(Te(69));return t}var vx,ZX,KN=c(()=>{"use strict";"use client";Ht();vx=a(I(),1),ZX=vx.createContext(void 0)});function wx(e){let[t,o]=XN.useState({current:e,previous:null});return Object.is(e,t.current)||o({current:e,previous:t.current}),t.previous}var XN,xR=c(()=>{"use strict";"use client";XN=a(I(),1)});function yR(e){let t=ro(e),o=parseFloat(t.width)||0,n=parseFloat(t.height)||0,r=We(e),i=r?e.offsetWidth:o,s=r?e.offsetHeight:n;return(Cs(o)!==i||Cs(n)!==s)&&(o=i,n=s),{width:o,height:n}}var ZN=c(()=>{"use strict";ti();Rt()});var Au,Mu,vR=c(()=>{"use strict";Au="--popup-width",Mu="--popup-height"});function eD(e){let{popupElement:t,positionerElement:o,content:n,mounted:r,onMeasureLayout:i,onMeasureLayoutComplete:s,side:l,direction:d}=e,p=tl(t,!0),u=mn(),m=Sx.useRef(null),g=W(i),h=W(s),b=Sx.useMemo(()=>QX(l,d),[l,d]);U(()=>{if(!r){m.current=null;return}if(!t||!o)return;let y=JN(t,b);wR(t,"auto");let f=Rx(t,"position","static"),v=Rx(t,"transform","none"),x=Rx(t,"scale","1"),S=JN(o,{[$b]:"max-content",[qb]:"max-content"});function w(){f(),v(),S(),x()}if(g?.(),m.current===null){Cx(o,"max-content");let P=yR(t);return m.current=P,Cx(o,P),w(),h?.(null,P),y}Cx(o,"max-content");let R=m.current,_=yR(t);m.current=_,wR(t,R),w(),h?.(R,_),Cx(o,_);let E=new AbortController;return u.request(()=>{wR(t,_),p(()=>{t.style.setProperty(Au,"auto"),t.style.setProperty(Mu,"auto")},E.signal)}),()=>{E.abort(),u.cancel(),y()}},[n,t,o,p,u,r,g,h,b])}function QX(e,t){let o=e==="top",n=e==="left"||e===(t==="rtl"?"inline-end":"inline-start");return!o&&!n?Ue:{position:"absolute",[o?"bottom":"top"]:"0",[n?"right":"left"]:"0"}}function Rx(e,t,o){let n=e.style.getPropertyValue(t);return e.style.setProperty(t,o),()=>{e.style.setProperty(t,n)}}function JN(e,t){let o=[];for(let[n,r]of Object.entries(t))o.push(Rx(e,n,r));return o.length?()=>{o.forEach(n=>n())}:Oe}function wR(e,t){let o=t==="auto"?"auto":`${t.width}px`,n=t==="auto"?"auto":`${t.height}px`;e.style.setProperty(Au,o),e.style.setProperty(Mu,n)}function Cx(e,t){let o=t==="max-content"?"max-content":`${t.width}px`,n=t==="max-content"?"max-content":`${t.height}px`;e.style.setProperty(b4,o),e.style.setProperty(x4,n)}var Sx,tD=c(()=>{"use strict";"use client";Sx=a(I(),1);Qr();Ae();Ke();Nt();Of();ZN();vR();DC()});var oD,nD,_x,rD=c(()=>{"use strict";"use client";oD=a(I(),1);Xi();nD=a(C(),1),_x=function(t){let{direction:o="ltr"}=t,n=oD.useMemo(()=>({direction:o}),[o]);return(0,nD.jsx)(lC.Provider,{value:n,children:t.children})}});var iD=c(()=>{"use strict";rD();Xi()});var Ex=c(()=>{"use strict";iD()});var sD,aD=c(()=>{"use strict";mo();ti();NC();sD={name:"adaptiveOrigin",async fn(e){let{x:t,y:o,rects:{floating:n},elements:{floating:r},platform:i,strategy:s,placement:l}=e,d=et(r),p=d.getComputedStyle(r);if(!(p.transitionDuration!=="0s"&&p.transitionDuration!==""))return{x:t,y:o,data:Dl};let m=await i.getOffsetParent?.(r),g={width:0,height:0};if(s==="fixed"&&d?.visualViewport)g={width:d.visualViewport.width,height:d.visualViewport.height};else if(m===d){let x=Pe(r);g={width:x.documentElement.clientWidth,height:x.documentElement.clientHeight}}else await i.isElement?.(m)&&(g=await i.getDimensions(m));let h=zo(l),b=t,y=o;h==="left"&&(b=g.width-(t+n.width)),h==="top"&&(y=g.height-(o+n.height));let f=h==="left"?"right":Dl.sideX,v=h==="top"?"bottom":Dl.sideY;return{x:b,y,data:{sideX:f,sideY:v}}}}});var cD,lD=c(()=>{"use strict";cD="data-activation-direction"});function mD(e){let{store:t,side:o,children:n}=e,r=nn(),i=t.useState("activeTriggerElement"),s=t.useState("activeTriggerId"),l=t.useState("open"),d=t.useState("payload"),p=t.useState("mounted"),u=t.useState("popupElement"),m=t.useState("positionerElement"),g=wx(l?i:null),h=oZ(s,d),b=qo.useRef(null),[y,f]=qo.useState(null),[v,x]=qo.useState(null),S=qo.useRef(null),w=qo.useRef(null),R=tl(S,!0),_=mn(),E=qo.useRef(null),[P,M]=qo.useState(null),[T,D]=qo.useState(!1);U(()=>(t.set("adaptiveOrigin",sD),()=>{t.set("adaptiveOrigin",void 0)}),[t]);let L=W(()=>{S.current?.style.setProperty("animation","none"),S.current?.style.setProperty("transition","none"),w.current?.style.setProperty("display","none")}),k=W(F=>{S.current?.style.removeProperty("animation"),S.current?.style.removeProperty("transition"),w.current?.style.removeProperty("display"),F&&M(F)}),A=W(()=>{E.current?.abort();let F=new AbortController;E.current=F,R(()=>{f(null),M(null),b.current=null},F.signal)}),O=qo.useRef(null);U(()=>{(!l||!p)&&(O.current=null)},[l,p]),U(()=>{if(l&&i&&g&&i!==g&&O.current!==i&&b.current){f(b.current),D(!0);let F=tZ(g,i);x(F),O.current=i}},[l,i,g]),U(()=>{y!=null&&(E.current?.abort(),D(!0),_.request(()=>{pD.flushSync(()=>{D(!1)}),A()}))},[h,y,A,_]),U(()=>{let F=S.current;if(!F)return;let B=Pe(F).createElement("div");for(let X of Array.from(F.childNodes))B.appendChild(X.cloneNode(!0));b.current=B});let V=y!=null,Q;V?Q=(0,Ul.jsxs)(qo.Fragment,{children:[(0,Ul.jsx)("div",{"data-previous":!0,inert:Is(!0),ref:w,style:{...P?{[Au]:`${P.width}px`,[Mu]:`${P.height}px`}:null,position:"absolute"},"data-ending-style":T?void 0:""},"previous"),(0,Ul.jsx)("div",{"data-current":!0,ref:S,"data-starting-style":T?"":void 0,children:n},h)]}):Q=(0,Ul.jsx)("div",{"data-current":!0,ref:S,children:n},h),U(()=>{let F=w.current;!F||!y||F.replaceChildren(...Array.from(y.childNodes))},[y]),eD({popupElement:u,positionerElement:m,mounted:p,content:d,onMeasureLayout:L,onMeasureLayoutComplete:k,side:o,direction:r});let z={activationDirection:eZ(v),transitioning:V};return{children:Q,state:z}}function eZ(e){if(e)return`${dD(e.horizontal,5,"right","left")} ${dD(e.vertical,5,"down","up")}`}function dD(e,t,o,n){return e>t?o:e<-t?n:""}function tZ(e,t){let o=e.getBoundingClientRect(),n=t.getBoundingClientRect(),r={x:o.left+o.width/2,y:o.top+o.height/2},i={x:n.left+n.width/2,y:n.top+n.height/2};return{horizontal:i.x-r.x,vertical:i.y-r.y}}function oZ(e,t){let[o,n]=qo.useState(0),r=qo.useRef(e),i=qo.useRef(t),s=qo.useRef(!1);return U(()=>{let l=r.current,d=i.current,p=e!==l,u=t!==d;p?(n(m=>m+1),s.current=!u):s.current&&u&&(n(m=>m+1),s.current=!1),r.current=e,i.current=t},[e,t]),`${e??"current"}-${o}`}var qo,pD,Ul,uD,fD=c(()=>{"use strict";"use client";qo=a(I(),1),pD=a(or(),1);yp();Qr();xR();Ae();Ke();mo();Of();tD();Ex();aD();vR();lD();Ul=a(C(),1),uD={activationDirection:e=>e?{[cD]:e}:null}});function kx(e){return e==null||e.hasAttribute("disabled")||e.getAttribute("aria-disabled")==="true"}var CR=c(()=>{"use strict"});var gD=c(()=>{"use strict"});var Dke,Oke,Lke,Vke,RR=c(()=>{"use strict";be();Dke=N.open,Oke=N.closed,Lke=N.side,Vke=N.align});var Hke,Bke,zke,Uke,SR=c(()=>{"use strict";be();Hke=N.open,Bke=N.closed,zke=N.startingStyle,Uke=N.endingStyle});var Wke,Gke,_R=c(()=>{"use strict";Gt();Wke=je.startingStyle,Gke=je.endingStyle});var ER=c(()=>{"use strict"});var kR=c(()=>{"use strict"});var qke,Yke,Kke,Xke,Zke,Qke,IR=c(()=>{"use strict";be();qke=N.open,Yke=N.closed,Kke=N.startingStyle,Xke=N.endingStyle,Zke=N.side,Qke=N.align});var PR=c(()=>{"use strict"});var eIe,tIe,oIe,nIe,rIe,TR=c(()=>{"use strict";be();eIe=N.open,tIe=N.closed,oIe=N.anchorHidden,nIe=N.side,rIe=N.align});var AR=c(()=>{"use strict"});var sIe,aIe,MR=c(()=>{"use strict";Gt();sIe=je.startingStyle,aIe=je.endingStyle});var lIe,dIe,ED=c(()=>{"use strict";be();lIe=$e.popupOpen,dIe=$e.pressed});var kD=c(()=>{"use strict"});var ID=c(()=>{"use strict"});var uIe,NR=c(()=>{"use strict";be();uIe=$e.popupOpen});var TD=c(()=>{"use strict"});var AD=c(()=>{"use strict"});var MD=c(()=>{"use strict";gD();RR();SR();bR();_R();ER();kR();IR();PR();TR();AR();MR();ED();kD();ID();Ws();NR();TD();AD()});var ND=c(()=>{"use strict"});var gIe,hIe,DD=c(()=>{"use strict";be();gIe=$e.popupOpen,hIe=$e.pressed});var OD=c(()=>{"use strict";ND();DD();SR();PR();TR();IR();RR();ER();bR();_R();kR();AR();MR();NR();Ws()});function LD(){return Ix.useContext(pZ)??uZ}var Ix,pZ,uZ,VD=c(()=>{"use strict";"use client";Ix=a(I(),1),pZ=Ix.createContext(void 0),uZ={disableStyleElements:!1}});var FD=c(()=>{"use strict"});var HD=c(()=>{"use strict"});var BD=c(()=>{"use strict"});var wIe,CIe,RIe,SIe,zD=c(()=>{"use strict";be();wIe=N.open,CIe=N.closed,RIe=N.startingStyle,SIe=N.endingStyle});function ec(e,t=Number.MIN_SAFE_INTEGER,o=Number.MAX_SAFE_INTEGER){return Math.max(t,Math.min(e,o))}var DR=c(()=>{"use strict"});var kIe,IIe,UD=c(()=>{"use strict";be();kIe=N.open,IIe=N.closed});var jD=c(()=>{"use strict"});var WD=c(()=>{"use strict"});var TIe,AIe,MIe,NIe,GD=c(()=>{"use strict";be();TIe=N.open,AIe=N.closed,MIe=N.startingStyle,NIe=N.endingStyle});var OIe,LIe,VIe,FIe,$D=c(()=>{"use strict";be();OIe=N.open,LIe=N.closed,VIe=N.startingStyle,FIe=N.endingStyle});var qD=c(()=>{"use strict";WD();BD();GD();HD();zD();UD();jD();$D();f1();Ng()});function Tx(e=!1){let t=Px.useContext(wZ);if(!t&&!e)throw new Error(Te(86));return t}var Px,wZ,OR=c(()=>{"use strict";"use client";Ht();Px=a(I(),1),wZ=Px.createContext(void 0)});var Gs,YD,Ax,KD=c(()=>{"use strict";"use client";Gs=a(I(),1);Ke();Ho();Rn();Wn();YD=a(C(),1),Ax=function(t){let o=Dt(),[n,r]=Gs.useState(o),[i,s]=Gs.useState(),[l,d]=Gs.useState([]),p=n===void 0?o:n,u=nt(()=>new Map),{messageIds:m}=$t(),g=W((f,v)=>{let x=u.current;v===void 0?x.delete(f):x.set(f,v),r(S=>{if(x.size===0)return S;let w;for(let R of x.values()){if(R===S)return S;w===void 0&&(w=R)}return w})}),h=W(()=>{u.current.size===0&&r(o)}),b=Gs.useCallback(f=>{let v=f["aria-describedby"]?f["aria-describedby"].split(" "):[];return v.push(...m,...l),{...f,"aria-describedby":Array.from(new Set(v)).join(" ")||void 0}},[m,l]),y=Gs.useMemo(()=>({controlId:p,registerControlId:g,resetControlId:h,labelId:i,setLabelId:s,messageIds:l,setMessageIds:d,getDescriptionProps:b}),[p,g,h,i,s,l,d,b]);return(0,YD.jsx)(rC.Provider,{value:y,children:t.children})}});var LR=c(()=>{"use strict";KD()});function XD(e){let{change:t,commit:o,invalid:n,markedDirtyRef:r,name:i,setRegisteredFieldName:s,registeredFieldIdRef:l,setValidityData:d,validityData:p}=e,{formRef:u}=on(),m=Mx.useRef(null),g=Mx.useRef(null),h=Mx.useRef(!1),b=W(()=>{let R=g.current;if(R)return R.getValue?R.getValue():R.value});function y(R){return R.value===void 0?b():R.value}let f=W(()=>{let R=g.current;if(r.current=!0,!R){o(p.value);return}o(y(R))});function v(){let R=g.current;!R||!R.id||u.current.fields.set(R.id,{getValue:b,name:i??R.name,controlRef:R.controlRef,validityData:Ja(p,n),validate:f})}function x(R=g.current?.id){R&&u.current.fields.delete(R)}function S(R){if(h.current)return;h.current=!0;let _=y(R);d(E=>E.initialValue===_?E:{...E,initialValue:_})}U(()=>{let R=g.current;!R||!R.id||(s(i?void 0:R.name),u.current.fields.set(R.id,{getValue:b,name:i??R.name,controlRef:R.controlRef,validityData:Ja(p,n),validate:f}))},[u,b,n,i,s,f,p]),U(()=>{let R=u.current.fields;return()=>{let _=g.current?.id;_&&R.delete(_)}},[u]);let w=W((R,_)=>{if(!_){m.current===R&&(m.current=null,t(void 0,!0),x(),g.current=null,s(void 0),l.current=void 0);return}let E=g.current?.id,P=m.current;P&&P!==R&&t(void 0,!0),m.current=R,g.current=_,i||s(_.name),l.current=_.id,E&&E!==_.id&&x(E),S(_),v()});return[f,w]}var Mx,ZD=c(()=>{"use strict";"use client";Mx=a(I(),1);Ae();Ke();gx();Ki()});var Co,Nx,CZ,QD,JD=c(()=>{"use strict";"use client";Co=a(I(),1);Ae();Ke();go();hn();OR();Ki();LR();Ee();dR();ZD();Nx=a(C(),1),CZ=Co.forwardRef(function(t,o){let{errors:n,validationMode:r,submitCountRef:i}=on(),{render:s,className:l,validate:d,validationDebounceTime:p=0,validationMode:u=r,name:m,disabled:g=!1,invalid:h,dirty:b,touched:y,actionsRef:f,style:v,...x}=t,S=Tx(!0)?.disabled,w=W(d||(()=>null)),R=S||g,[_,E]=Co.useState(!1),[P,M]=Co.useState(!1),[T,D]=Co.useState(!1),[L,k]=Co.useState(!1),A=Co.useRef(void 0),O=b??P,V=y??_,Q=Co.useRef(O),z=Co.useRef(void 0),[F,B]=Co.useState(),X=m??F;U(()=>{b!==void 0&&(Q.current=b)},[b]);let q=W(pe=>{b===void 0&&(pe&&(Q.current=!0),M(pe))}),oe=W(pe=>{y===void 0&&E(pe)}),H=W(()=>u==="onChange"||u==="onSubmit"&&i.current>0),Y=X&&Object.hasOwn(n,X)?n[X]:null,te=!!(Array.isArray(Y)?Y.length:Y),J=h===!0||te,[ye,se]=Co.useState({state:Za,error:"",errors:[],value:null,initialValue:null}),Ce=!J&&(R?null:ye.state.valid),_e=Co.useMemo(()=>({disabled:R,touched:V,dirty:O,valid:Ce,filled:T,focused:L}),[R,V,O,Ce,T,L]),me=cN({setValidityData:se,validate:w,validityData:ye,validationDebounceTime:p,invalid:J,markedDirtyRef:Q,state:_e,shouldValidateOnChange:H,validationMode:u,registeredFieldIdRef:z}),[ve,ce]=XD({change:me.change,commit:me.commit,invalid:J,markedDirtyRef:Q,name:m,setRegisteredFieldName:B,registeredFieldIdRef:z,setValidityData:se,validityData:ye});Co.useImperativeHandle(f,()=>({validate:ve}),[ve]);let xe=Co.useMemo(()=>({invalid:J,name:X,validityData:ye,setValidityData:se,disabled:R,setTouched:oe,setDirty:q,setFilled:D,setFocused:k,focusOwnerRef:A,validationMode:u,shouldValidateOnChange:H,state:_e,registerFieldControl:ce,validation:me}),[J,X,ye,R,oe,q,D,k,u,H,_e,ce,me]),de=ee("div",t,{ref:o,state:_e,props:x,stateAttributesMapping:Jt});return(0,Nx.jsx)(xu.Provider,{value:xe,children:de})}),QD=Co.forwardRef(function(t,o){return(0,Nx.jsx)(Ax,{children:(0,Nx.jsx)(CZ,{...t,ref:o})})})});var Nu,eO,tO=c(()=>{"use strict";"use client";Nu=a(I(),1);go();hn();Ee();Wn();hx();fx();eO=Nu.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,nativeLabel:l=!0,...d}=t,p=it(!1),u=mx(),{labelId:m}=$t(),g={...p.state,disabled:p.disabled||u.disabled},h=Nu.useRef(null),b=Hl({id:m??s,native:l});return ee("label",t,{ref:[o,h],state:g,props:[b,d],stateAttributesMapping:Jt})})});var tc,VR,RZ,oO,nO=c(()=>{"use strict";"use client";tc=a(I(),1);Ae();go();Wn();hn();Ki();Ee();Rn();ni();Gt();Ma();VR=a(C(),1),RZ={...Jt,...uo},oO=tc.forwardRef(function(t,o){let{render:n,id:r,className:i,match:s,style:l,...d}=t,p=Dt(r),{validityData:u,state:m,name:g}=it(!1),{setMessageIds:h}=$t(),{errors:b}=on(),y=g&&Object.hasOwn(b,g)?b[g]:null,f=!!(Array.isArray(y)?y.length:y),v=typeof s=="string",x=!1;s===!0?x=!0:m.disabled?x=!1:v?x=!!u.state[s]:x=f||u.state.valid===!1;let{mounted:S,transitionStatus:w,setMounted:R}=sr(x);U(()=>{if(!(!x||!p))return h(V=>V.concat(p)),()=>{h(V=>V.filter(Q=>Q!==p))}},[x,p,h]);let _=tc.useRef(null),[E,P]=tc.useState(null),[M,T]=tc.useState(null),D=u.error;!v&&f?D=y:u.errors.length>1&&(D=u.errors);let L=D;Array.isArray(D)&&(L=D.length>1?(0,VR.jsx)("ul",{children:D.map(V=>(0,VR.jsx)("li",{children:V},V))}):D[0]);let k=Array.isArray(D)?JSON.stringify(D):D;x&&k!==M&&(T(k),P(L)),Ao({open:x,ref:_,onComplete(){x||R(!1)}});let A={...m,transitionStatus:w},O=ee("div",t,{ref:[o,_],state:A,props:[{id:p,children:x?L:E},d],stateAttributesMapping:RZ,enabled:S});return S?O:null})});var rO,iO,sO=c(()=>{"use strict";"use client";rO=a(I(),1);Ae();go();Wn();hn();Rn();Ee();fx();iO=rO.forwardRef(function(t,o){let{render:n,id:r,className:i,style:s,...l}=t,d=Dt(r),p=it(!1),u=mx(),{setMessageIds:m}=$t(),g={...p.state,disabled:p.disabled||u.disabled};return U(()=>{if(d)return m(b=>b.concat(d)),()=>{m(b=>b.filter(y=>y!==d))}},[d,m]),ee("p",t,{ref:o,state:g,props:[{id:d},l],stateAttributesMapping:Jt})})});var Dx,aO,cO=c(()=>{"use strict";"use client";Dx=a(I(),1);Ae();Ke();Po();go();Su();yu();Ki();Wn();kl();hn();Ee();ul();gt();ct();aO=Dx.forwardRef(function(t,o){let{render:n,className:r,id:i,name:s,value:l,disabled:d=!1,onValueChange:p,defaultValue:u,autoFocus:m=!1,style:g,...h}=t,{state:b,name:y,disabled:f,setTouched:v,setDirty:x,validityData:S,setFilled:w,validationMode:R,validation:_}=it(),{clearErrors:E,elementRef:P,submitCountRef:M}=on(),T=f||d,D=y??s,L={...b,disabled:T},{labelId:k}=$t(),A=ci({id:i}),O=l!==void 0,V=l==null?void 0:String(l),Q=W(()=>_.inputRef.current?.value);Hs(_.inputRef,A,V,Q,!T,s),U(()=>{let q=V??_.inputRef.current?.value;q!==void 0&&w(q!=="")},[V,u,_.inputRef,w]),fn(V,()=>{V!==void 0&&(E(D),x(V!==(S.initialValue??"")),_.change(V))});let z=Dx.useRef(null),F=Bs(T,z),B=pt();return ee("input",t,{ref:[o,z],state:L,props:[{id:A,disabled:T,name:D,ref:_.inputRef,"aria-labelledby":k,autoFocus:m,...O?{value:l}:{defaultValue:u},onChange(q){let oe=q.currentTarget.value,H=ne(G.none,q.nativeEvent);p?.(oe,H),!O&&(x(oe!==(S.initialValue??"")),w(oe!==""),!q.nativeEvent.defaultPrevented&&!H.isCanceled&&(E(D),_.change(oe)))},onFocus(){F(!0)},onBlur(q){if(v(!0),F(!1),R==="onBlur"){let oe=q.currentTarget.value;_.commit(oe),O&&queueMicrotask(()=>{let H=_.inputRef.current?.value;H!==void 0&&H!==oe&&H!==(S.initialValue??"")&&_.commit(H)})}},onKeyDown(q){if(q.currentTarget.tagName==="INPUT"&&q.key==="Enter"){v(!0);let oe=q.currentTarget.value,H=q.currentTarget.form;if(H&&H===P.current&&!q.defaultPrevented){let Y=q.currentTarget,te=M.current;B.start(0,()=>{M.current===te&&_.commit(Y.value)})}else _.commit(oe)}}},h,q=>_.getValidationProps(T,q)],stateAttributesMapping:Jt})})});var Du,lO,dO,pO=c(()=>{"use strict";"use client";Du=a(I(),1);go();gx();Ma();lO=a(C(),1),dO=function(t){let{children:o}=t,{validityData:n,invalid:r}=it(!1),i=Du.useMemo(()=>Ja(n,r),[n,r]),s=i.state.valid===!1,{transitionStatus:l}=sr(s),d=Du.useMemo(()=>({...i,validity:i.state,transitionStatus:l}),[i,l]);return(0,lO.jsx)(Du.Fragment,{children:o(d)})}});var Ox,FR,uO,mO=c(()=>{"use strict";"use client";Ox=a(I(),1);go();hn();Ee();fx();LR();FR=a(C(),1),uO=Ox.forwardRef(function(t,o){let{render:n,className:r,style:i,disabled:s=!1,...l}=t,{state:d,disabled:p}=it(!1),u=p||s,m={...d,disabled:u},g=Ox.useMemo(()=>({disabled:u}),[u]),h=ee("div",t,{ref:o,state:m,props:l,stateAttributesMapping:Jt});return(0,FR.jsx)(Ax,{children:(0,FR.jsx)(sR.Provider,{value:g,children:h})})})});var It={};Mt(It,{Control:()=>aO,Description:()=>iO,Error:()=>oO,Item:()=>uO,Label:()=>eO,Root:()=>QD,Validity:()=>dO});var fO=c(()=>{"use strict";JD();tO();nO();sO();cO();pO();mO()});var gO=c(()=>{"use strict"});var hO=c(()=>{"use strict"});var hPe,bPe,bO=c(()=>{"use strict";Gt();hPe=je.startingStyle,bPe=je.endingStyle});var xO=c(()=>{"use strict"});var yO=c(()=>{"use strict"});var bn=c(()=>{"use strict";fO();gO();hO();bO();xO();tC();yO()});var vO=c(()=>{"use strict"});var wO=c(()=>{"use strict"});var CO=c(()=>{"use strict";vO();wO()});var RO=c(()=>{"use strict"});var SO,_O,HR,EO=c(()=>{"use strict";"use client";SO=a(I(),1);bn();_O=a(C(),1),HR=SO.forwardRef(function(t,o){return(0,_O.jsx)(It.Control,{ref:o,...t})})});var kO=c(()=>{"use strict"});var BR=c(()=>{"use strict";EO();kO()});var zR,IO=c(()=>{"use strict";zR="data-composite-item-active"});function PO(e){let{loopFocus:t=!0,orientation:o="both",grid:n,onLoop:r,direction:i,highlightedIndex:s,onHighlightedIndexChange:l,rootRef:d,enableHomeAndEndKeys:p=!1,stopEventPropagation:u,disabledIndices:m,modifierKeys:g=wo}=e,[h,b]=oc.useState(0),y=n!=null,f=oc.useRef(null),v=Xo(f,d),x=oc.useRef([]),S=oc.useRef(!1),w=oc.useRef(null),R=s??h,_=W((D,L=!1)=>{if(w.current=x.current[D]??null,(l??b)(D),L){let k=x.current[D];t1(f.current,k,i,o)}}),E=W(D=>{if(D.size===0)return;if(S.current){let O=x.current,V=O.indexOf(w.current);if(V===-1){let Q=O[R];!Q||Pr(O,R,m)?_(MZ(O,m)):w.current=Q}else V!==R&&_(V);return}S.current=!0;let L=Array.from(D.keys()),k=L.find(O=>O?.hasAttribute(zR))??null,A=k?D.get(k)?.index??-1:-1;if(A!==-1)_(A);else if(Pr(L,R,m)){let O=Uo(L,{disabledIndices:m});Un(L,O)||_(O)}t1(f.current,k,i,o)});U(()=>{if(m==null||s!=null||!S.current)return;let D=x.current;if(Pr(D,R,m)){let L=Uo(D,{disabledIndices:m});Un(D,L)||_(L)}},[m,s,R,x,_]);let P=W((D,L,k)=>r?r(D,L,k,x):k),M=W(D=>{let L=D.key===wg||D.key===Cg;if(!ll.has(D.key)||!p&&L||NZ(D,g)||!f.current)return;let A=i==="rtl",O=A?yg:vg,V=A?vg:yg,Q=o==="vertical"?xg:O,z=o==="vertical"?bg:V,F=qe(D.nativeEvent);if(F!=null&&e1(F)&&!kx(F)){let Y=F.selectionStart,te=F.selectionEnd,J=F.value;if(Y==null||D.shiftKey||Y!==te||D.key!==z&&Y<J.length||D.key!==Q&&Y>0)return}let B=R,X=Sa(x,m),q=Zc(x,m);n!=null&&(B=n({disabledIndices:m,elementsRef:x,event:D,highlightedIndex:R,loopFocus:t,maxIndex:q,minIndex:X,onLoop:P,orientation:o,rtl:A}));let oe=o!=="vertical"&&D.key===O||o!=="horizontal"&&D.key===xg,H=o!=="vertical"&&D.key===V||o!=="horizontal"&&D.key===bg;p&&(D.key===wg?B=X:D.key===Cg&&(B=q)),B===R&&(oe||H)&&(t&&B===q&&oe?(B=X,r&&(B=r(D,R,B,x))):t&&B===X&&H?(B=q,r&&(B=r(D,R,B,x))):B=Uo(x.current,{startingIndex:B,decrement:H,disabledIndices:m})),B!==R&&!Un(x.current,B)&&(u&&D.stopPropagation(),(y||L||oe||H)&&D.preventDefault(),_(B,!0),queueMicrotask(()=>{x.current[B]?.focus()}))});return{props:{ref:v,onFocus(D){let L=f.current,k=qe(D.nativeEvent);!L||k==null||!e1(k)||k.setSelectionRange(0,k.value.length)},onKeyDown:M},highlightedIndex:R,onHighlightedIndexChange:_,elementsRef:x,onMapChange:E,relayKeyboardEvent:M}}function MZ(e,t){let o=-1;for(let n=0;n<e.length;n+=1){let r=e[n];if(!(!r||Pr(e,n,t))){if(r.hasAttribute(zR))return n;o===-1&&(o=n)}}return Math.max(o,0)}function NZ(e,t){for(let o of pT)if(!t.includes(o)&&e.getModifierState(o))return!0;return!1}var oc,TO=c(()=>{"use strict";"use client";oc=a(I(),1);CR();Ke();hs();Ae();Nt();xp();IO();en()});function MO(e){let{render:t,className:o,style:n,refs:r=wo,props:i=wo,state:s=Ue,stateAttributesMapping:l,highlightedIndex:d,onHighlightedIndexChange:p,orientation:u,grid:m,loopFocus:g,onLoop:h,enableHomeAndEndKeys:b,onMapChange:y,stopEventPropagation:f=!0,rootRef:v,disabledIndices:x,modifierKeys:S,highlightItemOnHover:w=!1,tag:R="div",..._}=e,E=nn(),{props:P,highlightedIndex:M,onHighlightedIndexChange:T,elementsRef:D,onMapChange:L,relayKeyboardEvent:k}=PO({grid:m,loopFocus:g,onLoop:h,orientation:u,highlightedIndex:d,onHighlightedIndexChange:p,rootRef:v,stopEventPropagation:f,enableHomeAndEndKeys:b,direction:E,disabledIndices:x,modifierKeys:S}),A=ee(R,e,{state:s,ref:r,props:[P,...i,_],stateAttributesMapping:l}),O=AO.useMemo(()=>({highlightedIndex:M,onHighlightedIndexChange:T,highlightItemOnHover:w,relayKeyboardEvent:k}),[M,T,w,k]);return(0,UR.jsx)(Hv.Provider,{value:O,children:(0,UR.jsx)(Os,{elementsRef:D,onMapChange:V=>{y?.(V),L(V)},children:A})})}var AO,UR,NO=c(()=>{"use strict";"use client";AO=a(I(),1);Nt();fu();TO();Bv();Ee();Xi();UR=a(C(),1)});var DO=c(()=>{"use strict"});var OO=c(()=>{"use strict";DO()});var LO=c(()=>{"use strict"});var VO=c(()=>{"use strict";LO()});var FO=c(()=>{"use strict"});var HO=c(()=>{"use strict"});var GPe,$Pe,qPe,YPe,BO=c(()=>{"use strict";be();GPe=N.open,$Pe=N.closed,qPe=N.startingStyle,YPe=N.endingStyle});var zO=c(()=>{"use strict"});var XPe,ZPe,UO=c(()=>{"use strict";be();XPe=$e.popupOpen,ZPe=$e.pressed});var JPe,eTe,tTe,oTe,nTe,jO=c(()=>{"use strict";be();JPe=N.open,eTe=N.closed,tTe=N.anchorHidden,oTe=N.side,nTe=N.align});var iTe,sTe,aTe,cTe,WO=c(()=>{"use strict";be();iTe=N.open,sTe=N.closed,aTe=N.startingStyle,cTe=N.endingStyle});var dTe,pTe,uTe,mTe,fTe,gTe,hTe,GO=c(()=>{"use strict";be();dTe=N.open,pTe=N.closed,uTe=N.startingStyle,mTe=N.endingStyle,fTe=N.anchorHidden,gTe=N.side,hTe=N.align});var xTe,yTe,vTe,wTe,$O=c(()=>{"use strict";be();xTe=N.open,yTe=N.closed,vTe=N.side,wTe=N.align});var qO=c(()=>{"use strict"});var RTe,YO=c(()=>{"use strict";be();RTe=$e.popupOpen});var KO=c(()=>{"use strict";zO();BO();UO();FO();jO();WO();HO();GO();$O();qO();YO()});var XO=c(()=>{"use strict"});var ZO=c(()=>{"use strict"});var QO=c(()=>{"use strict"});var JO=c(()=>{"use strict"});var eL=c(()=>{"use strict"});var tL=c(()=>{"use strict"});var oL=c(()=>{"use strict"});var nL=c(()=>{"use strict"});var rL=c(()=>{"use strict";XO();ZO();QO();JO();eL();tL();oL();nL()});var iL=c(()=>{"use strict"});var sL=c(()=>{"use strict"});var aL=c(()=>{"use strict"});var cL=c(()=>{"use strict";iL();sL();aL();Ws()});var lL=c(()=>{"use strict"});var ITe,PTe,dL=c(()=>{"use strict";be();ITe=$e.popupOpen,PTe=$e.pressed});var pL=c(()=>{"use strict"});var ATe,MTe,NTe,DTe,OTe,uL=c(()=>{"use strict";be();ATe=N.open,MTe=N.closed,NTe=N.anchorHidden,DTe=N.side,OTe=N.align});var mL=c(()=>{"use strict"});var VTe,FTe,HTe,BTe,zTe,UTe,fL=c(()=>{"use strict";be();VTe=N.open,FTe=N.closed,HTe=N.startingStyle,BTe=N.endingStyle,zTe=N.side,UTe=N.align});var WTe,GTe,$Te,qTe,gL=c(()=>{"use strict";be();WTe=N.open,GTe=N.closed,$Te=N.side,qTe=N.align});var KTe,XTe,ZTe,QTe,hL=c(()=>{"use strict";be();KTe=N.open,XTe=N.closed,ZTe=N.startingStyle,QTe=N.endingStyle});var bL=c(()=>{"use strict"});var xL=c(()=>{"use strict"});var yL=c(()=>{"use strict";lL();dL();pL();uL();mL();fL();gL();hL();bL();xL()});var Lx,vL,wL,CL,RL=c(()=>{"use strict";"use client";Lx=a(I(),1),vL=a(or(),1);Mf();wL=a(C(),1),CL=Lx.forwardRef(function(t,o){let{children:n,container:r,className:i,render:s,style:l,...d}=t,{node:p,subtree:u}=Af({container:r,ref:o,componentProps:t,elementProps:d});return!u&&!p?null:(0,wL.jsxs)(Lx.Fragment,{children:[u,p&&vL.createPortal(n,p)]})})});var SL=c(()=>{"use strict"});var n2e,_L=c(()=>{"use strict";be();n2e=$e.popupOpen});var EL=c(()=>{"use strict"});var i2e,s2e,a2e,c2e,l2e,kL=c(()=>{"use strict";be();i2e=N.open,s2e=N.closed,a2e=N.anchorHidden,c2e=N.side,l2e=N.align});var p2e,u2e,m2e,f2e,g2e,h2e,IL=c(()=>{"use strict";be();p2e=N.open,u2e=N.closed,m2e=N.startingStyle,f2e=N.endingStyle,g2e=N.side,h2e=N.align});var x2e,y2e,v2e,w2e,PL=c(()=>{"use strict";be();x2e=N.open,y2e=N.closed,v2e=N.side,w2e=N.align});var R2e,S2e,_2e,E2e,TL=c(()=>{"use strict";be();R2e=N.open,S2e=N.closed,_2e=N.startingStyle,E2e=N.endingStyle});var AL=c(()=>{"use strict"});var ML=c(()=>{"use strict"});var NL=c(()=>{"use strict";SL();_L();EL();kL();IL();PL();TL();AL();ML()});var DL=c(()=>{"use strict"});var OL=c(()=>{"use strict"});var LL=c(()=>{"use strict"});var VL=c(()=>{"use strict"});var FL=c(()=>{"use strict"});var HL=c(()=>{"use strict"});var BL=c(()=>{"use strict";OL();DL();LL();VL();FL();HL()});var zL=c(()=>{"use strict"});var jR,UL,jL=c(()=>{"use strict";"use client";jR=a(I(),1),UL=jR.createContext(void 0)});var WL=c(()=>{"use strict"});var A2e,M2e,GL=c(()=>{"use strict";Gt();A2e=je.startingStyle,M2e=je.endingStyle});var $L=c(()=>{"use strict";WL();zL();GL()});var Dr,WR,MQ,GR,qL=c(()=>{"use strict";"use client";Dr=a(I(),1);Qh();Ae();hs();Ke();Rn();en();xp();NO();go();yu();hn();dR();OR();Ki();Wn();ul();jL();WR=a(C(),1),MQ=[Jw],GR=Dr.forwardRef(function(t,o){let{render:n,className:r,disabled:i,readOnly:s,required:l,onValueChange:d,value:p,defaultValue:u,form:m,name:g,inputRef:h,id:b,style:y,...f}=t,{setTouched:v,setFocused:x,validationMode:S,name:w,disabled:R,state:_,validation:E,setDirty:P,setFilled:M,validityData:T}=it(),{labelId:D}=$t(),{clearErrors:L,elementRef:k}=on(),A=Tx(!0),O=R||i,V=w??g,Q=Dt(b),[z,F]=qi({controlled:p,default:u,name:"RadioGroup",state:"value"}),[B,X]=Dr.useState(!1),q=W((de,pe)=>{d?.(de,pe),!pe.isCanceled&&F(de)}),oe=E.getInputControl,H=Dr.useMemo(()=>({get current(){return oe()}}),[oe]),Y=Dr.useRef(null),te=Dr.useRef(null),J=Xo(Y,h),ye=Dr.useRef(J),se=W(de=>{Y.current===de&&ye.current===J||(ye.current=J,J?.(de))});U(()=>{se(Y.current)},[J,se]);let Ce=W(de=>{if(de){if(!de.disabled){te.current||(te.current=de);let pe=Y.current;(de.checked||pe==null||pe.disabled)&&se(de)}return()=>{te.current===de&&(te.current=null),Y.current===de&&se(null)}}}),_e=W(()=>{let de=k.current;if(!de)return z??null;for(let pe of E.registeredInputs.keys())if(pe.checked&&lR(pe,de))return z??null;return null});Hs(H,Q,z??null,_e,!O,g),fn(z,()=>{L(V),P(z!==T.initialValue),M(z!=null),E.change(z);let de=te.current;z==null&&de&&!de.disabled&&se(de)});let me=D??A?.legendId,ve={..._,disabled:O??!1,required:l??!1,readOnly:s??!1},ce=Dr.useMemo(()=>({checkedValue:z,disabled:O,form:m,validation:E,name:V,readOnly:s,registerInputRef:Ce,required:l,setCheckedValue:q,setTouched:X,touched:B}),[z,O,m,E,V,s,Ce,l,q,X,B]),xe={id:b,role:"radiogroup","aria-required":l||void 0,"aria-disabled":O||void 0,"aria-readonly":s||void 0,"aria-labelledby":me,onBlur(de){ae(de.currentTarget,de.relatedTarget)||(X(!1),v(!0),x(!1),S==="onBlur"&&E.commit(z))},onKeyDownCapture(de){de.key.startsWith("Arrow")&&X(!0)}};return(0,WR.jsx)(UL.Provider,{value:ce,children:(0,WR.jsx)(MO,{render:n,className:r,style:y,state:ve,props:[xe,f,de=>E.getValidationProps(O??!1,de)],refs:[o],stateAttributesMapping:Jt,enableHomeAndEndKeys:!1,modifierKeys:MQ})})})});var YL=c(()=>{"use strict"});var $R=c(()=>{"use strict";qL();YL()});var KL,Vx,Ou,qR=c(()=>{"use strict";KL=a(C(),1),Vx="base-ui-disable-scrollbar",Ou={className:Vx,getElement(e){return(0,KL.jsx)("style",{nonce:e,href:Vx,precedence:"base-ui:low",children:`.${Vx}{scrollbar-width:none}.${Vx}::-webkit-scrollbar{display:none}`})}}});var XL=c(()=>{"use strict"});var ZL=c(()=>{"use strict"});var QL=c(()=>{"use strict"});function jl(e,t){return Math.max(0,e-t)}function Wl(e,t){if(t<=0)return 0;let o=ec(e,0,t),n=o,r=t-o,i=n<=$n,s=r<=$n;return i&&s?n<=r?0:t:i?0:s?t:o}var $n,Fx=c(()=>{"use strict";DR();$n=1});var JL=c(()=>{"use strict"});var e6=c(()=>{"use strict"});var t6=c(()=>{"use strict"});var o6=c(()=>{"use strict"});var n6=c(()=>{"use strict"});var r6=c(()=>{"use strict"});var i6=c(()=>{"use strict";t6();ZL();XL();JL();o6();e6();QL();n6();r6()});function Ot(){let e=Gl.useContext(YR);if(e===void 0)throw new Error(Te(60));return e}function Hx(){let e=Gl.useContext(KR);if(e===void 0)throw new Error(Te(61));return e}var Gl,YR,KR,xn=c(()=>{"use strict";"use client";Ht();Gl=a(I(),1),YR=Gl.createContext(void 0),KR=Gl.createContext(void 0)});var s6,a6=c(()=>{"use strict";ai();Mr();s6={id:e=>e.id,labelId:e=>e.labelId,modal:e=>e.modal,multiple:e=>e.multiple,disabled:e=>e.disabled,readOnly:e=>e.readOnly,required:e=>e.required,highlightItemOnHover:e=>e.highlightItemOnHover,items:e=>e.items,itemToStringLabel:e=>e.itemToStringLabel,isItemEqualToValue:e=>e.isItemEqualToValue,value:e=>e.value,hasSelectedValue:e=>{let{value:t,multiple:o,itemToStringValue:n}=e;return t==null?!1:o&&Array.isArray(t)?t.length>0:Pn(t,n)!==""},hasNullItemLabel:(e,t)=>t?ab(e.items):!1,open:e=>e.open,mounted:e=>e.mounted,forceMount:e=>e.forceMount,transitionStatus:e=>e.transitionStatus,openMethod:e=>e.openMethod,activeIndex:e=>e.activeIndex,selectedIndex:e=>e.selectedIndex,isActive:(e,t)=>e.activeIndex===t,isSelected:(e,t)=>{let o=e.isItemEqualToValue,n=e.value;return e.multiple?Array.isArray(n)&&n.some(r=>Mo(t,r,o)):Mo(t,n,o)},isSelectedByFocus:(e,t)=>e.selectedIndex===t,popupProps:e=>e.popupProps,triggerProps:e=>e.triggerProps,itemRoot:e=>e.itemRoot,triggerElement:e=>e.triggerElement,positionerElement:e=>e.positionerElement,listElement:e=>e.listElement,popupSide:e=>e.popupSide,scrollUpArrowVisible:e=>e.scrollUpArrowVisible,scrollDownArrowVisible:e=>e.scrollDownArrowVisible,hasScrollArrows:e=>e.hasScrollArrows}});function c6(e){let{id:t,value:o,defaultValue:n=null,onValueChange:r,open:i,defaultOpen:s=!1,onOpenChange:l,name:d,form:p,autoComplete:u,disabled:m=!1,readOnly:g=!1,required:h=!1,modal:b=!0,actionsRef:y,inputRef:f,onOpenChangeComplete:v,items:x,multiple:S=!1,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_=Ya,highlightItemOnHover:E=!0,children:P}=e,{clearErrors:M}=on(),{setDirty:T,setTouched:D,setFocused:L,validityData:k,setFilled:A,name:O,disabled:V,validation:Q,validationMode:z}=it(),F=ci({id:t}),B=V||m,X=O??d,[q,oe]=qi({controlled:o,default:S?n??wo:n,name:"Select",state:"value"}),[H,Y]=qi({controlled:i,default:s,name:"Select",state:"open"}),te=Ut.useRef([]),J=Ut.useRef([]),ye=Ut.useRef(null),se=Ut.useRef(null),Ce=Ut.useRef(0),_e=Ut.useRef(null),me=Ut.useRef([]),ve=Ut.useRef(!1),ce=Ut.useRef(null),xe=Ut.useRef(null),de=Ut.useRef({allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0}),pe=Ut.useRef(!1),Ie=Ut.useRef(q),{openMethod:le,triggerProps:Me}=Ag(H),$=nt(()=>new kn({id:F,labelId:void 0,modal:b,multiple:S,disabled:B,readOnly:g,required:h,highlightItemOnHover:E,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_,value:q,open:H,mounted:H,transitionStatus:void 0,items:x,forceMount:!1,openMethod:null,activeIndex:null,selectedIndex:null,popupProps:Ue,triggerProps:Ue,itemRoot:{props:Ue,multiple:S,disabled:B,readOnly:g,isItemEqualToValue:_},triggerElement:null,positionerElement:null,listElement:null,popupSide:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1,hasScrollArrows:!1},{setValue:Oe,setOpen:Oe,handleScrollArrowVisibility:Oe,onOpenChangeComplete:Oe,listRef:te,popupRef:ye,scrollHandlerRef:se,scrollArrowsMountedCountRef:Ce,valueRef:_e,valuesRef:me,labelsRef:J,typingRef:ve,selectionRef:de,firstItemTextRef:ce,selectedItemTextRef:xe,alignItemWithTriggerActiveRef:pe,initialValueRef:Ie},s6)).current,[fe,Fe]=Ut.useState(!1),{mounted:Ge,transitionStatus:j,forceUnmount:Z}=ol({open:H,ref:ye,preventUnmountOnClose:fe,setPreventUnmountOnClose:Fe,onUnmount(){$.update({activeIndex:null,openMethod:null,scrollUpArrowVisible:!1,scrollDownArrowVisible:!1}),v?.(!1)}}),Re=$.useState("activeIndex"),re=$.useState("selectedIndex"),he=$.useState("triggerElement"),dt=$.useState("positionerElement"),bt=wx(le),ot=le??bt,at=Ut.useMemo(()=>S?"":Pn(q,R),[S,q,R]),sn=Ut.useMemo(()=>S&&Array.isArray(q)?q.map(we=>Pn(we,R)):Pn(q,R),[S,q,R]),Gr=ht(he),tr=W(()=>sn);Hs(Gr,F,q,tr,!B,d);let Ko=S?Array.isArray(q)&&q.length>0:q!=null&&at!=="";U(()=>{A(Ko)},[Ko,A]),U(function(){let Ft=Ka(me.current,q,_,S);Ft===null&&(xe.current=null),!H&&$.set("selectedIndex",Ft)},[S,H,q,_,$]),fn(q,()=>{M(X),T(ob(q,k.initialValue,_)),Q.change(q)});let wn=W((we,Ft)=>{let lo=Ft,Cn=cp(lo);l?.(we,lo),!Ft.isCanceled&&(we||Fe(Cn()),Y(we),!we&&(Ft.reason===G.focusOut||Ft.reason===G.outsidePress)&&(D(!0),L(!1),z==="onBlur"&&Q.commit(q)))});Ut.useImperativeHandle(y,()=>({unmount:Z,close:()=>{$.state.open&&wn(!1,ne(G.imperativeAction))}}),[Z,wn,$]);let an=W((we,Ft)=>{r?.(we,Ft),!Ft.isCanceled&&oe(we)}),cn=W(we=>{let Ft=jl(we.scrollHeight,we.clientHeight),lo=Wl(we.scrollTop,Ft),Cn=lo>0,wt=lo<Ft;$.set("scrollUpArrowVisible",Cn),$.set("scrollDownArrowVisible",wt)}),Pt=mp({open:H,onOpenChange:wn,elements:{reference:he,floating:dt}}),Vt=Bi(Pt,{enabled:!B,event:"mousedown"}),ao=zi(Pt),Ln=fp(Pt,{enabled:!B,listRef:te,activeIndex:Re,selectedIndex:re,disabledIndices:wo,onNavigate(we){we===null&&!H||$.set("activeIndex",we)},focusItemOnHover:E}),Zt=gp(Pt,{enabled:!B&&(H||!g&&!S),listRef:J,activeIndex:Re,selectedIndex:re,disabledIndices:we=>kx(te.current[we]),onMatch(we){H?$.set("activeIndex",we):an(me.current[we],ne(G.none))},onTyping(we){ve.current=we}}),ze=Ut.useMemo(()=>Je(Zt.reference,Ln.reference,ao.reference,Vt.reference,Me),[Vt.reference,Zt.reference,Ln.reference,ao.reference,Me]),xt=Ut.useMemo(()=>Je(Es,Zt.floating,Ln.floating,ao.floating),[Zt.floating,Ln.floating,ao.floating]),Tt=Ln.item??Ue,qt=Ut.useMemo(()=>({props:Tt,multiple:S,disabled:B,readOnly:g,isItemEqualToValue:_}),[Tt,S,B,g,_]);$.useContextCallback("setValue",an),$.useContextCallback("setOpen",wn),$.useContextCallback("handleScrollArrowVisibility",cn),$.useContextCallback("onOpenChangeComplete",v),tb(()=>{$.update({popupProps:xt,triggerProps:ze,itemRoot:qt})}),$.useSyncedValues({id:F,modal:b,multiple:S,disabled:B,readOnly:g,required:h,highlightItemOnHover:E,value:q,open:H,mounted:Ge,transitionStatus:j,popupProps:xt,triggerProps:ze,itemRoot:qt,items:x,itemToStringLabel:w,itemToStringValue:R,isItemEqualToValue:_,openMethod:ot});let At=Xo(f,Q.inputRef),co=S?void 0:X,Qt=Ut.useMemo(()=>!S||!Array.isArray(q)||!X?null:q.map(we=>{let Ft=Pn(we,R);return(0,$l.jsx)("input",{type:"hidden",form:p,name:X,value:Ft,disabled:B},Ft)}),[S,q,p,X,R,B]);return(0,$l.jsxs)(YR.Provider,{value:$,children:[(0,$l.jsx)(KR.Provider,{value:Pt,children:P}),(0,$l.jsx)("input",{...Q.getValidationProps(B,{onFocus(){$.state.triggerElement?.focus({focusVisible:!0})},onChange(we){if(we.nativeEvent.defaultPrevented||B||g)return;let Ft=we.currentTarget.value,lo=ne(G.none,we.nativeEvent);function Cn(){if(S)return;let wt=Ft.toLowerCase(),$r=me.current.findIndex(fa=>Pn(fa,R).toLowerCase()===wt||$o(fa,w).toLowerCase()===wt);$r===-1&&($r=me.current.findIndex((fa,Lc)=>{let ln=J.current[Lc];return ln!=null&&ln.toLowerCase()===wt}));let yt=me.current[$r];yt!=null&&an(yt,lo)}$.set("forceMount",!0),queueMicrotask(Cn)}}),id:F&&co==null?`${F}-hidden-input`:void 0,form:p,name:co,autoComplete:u,value:at,disabled:B,required:h&&!(S&&Ko),readOnly:g,ref:At,style:X?Kc:Yc,tabIndex:-1,"aria-hidden":!0,suppressHydrationWarning:!0}),Qt]})}var Ut,$l,l6=c(()=>{"use strict";"use client";Ut=a(I(),1);Qd();hs();Ho();K0();xR();CR();Qh();Ae();Ke();Li();Da();Nt();Go();xn();go();yu();kl();Lf();a6();gt();ct();jf();Ki();Mr();ai();ul();Mg();Fx();jn();Ai();Ga();$l=a(C(),1)});var d6,p6,u6=c(()=>{"use strict";"use client";d6=a(I(),1);Ee();go();hn();hx();_u();xn();p6=d6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=s;delete l.id;let d=it(),p=Ot(),u=p.useState("triggerElement"),m=p.useState("id"),g=Cb(m),h=Hl({id:g,fallbackControlId:u?.id??m,setLabelId(b){let y=typeof b=="function"?b(p.state.labelId):b;p.set("labelId",y)}});return ee("div",t,{ref:o,state:d.state,props:[h,s],stateAttributesMapping:Jt})})});var KAe,XAe,m6,XR=c(()=>{"use strict";be();KAe=$e.popupOpen,XAe=$e.pressed,m6="data-popup-side"});var ql,jQ,WQ,g6,h6=c(()=>{"use strict";"use client";ql=a(I(),1);mo();Po();Li();xn();go();Su();Wn();be();hn();Ee();mC();en();Ai();Mi();gt();ct();kl();_u();XR();jQ=400,WQ={...Zm,...Jt,popupSide:e=>e?{[m6]:e}:null,value:()=>null},g6=ql.forwardRef(function(t,o){let{render:n,className:r,id:i,disabled:s=!1,nativeButton:l=!0,style:d,...p}=t,{setTouched:u,validationMode:m,validation:g,state:h,disabled:b}=it(),{labelId:y}=$t(),f=Ot(),v=f.useState("readOnly"),x=f.useState("required"),S=f.useState("disabled"),w=b||S||s,R=f.useState("open"),_=f.useState("mounted"),E=f.useState("value"),P=f.useState("triggerProps"),M=f.useState("positionerElement"),T=f.useState("listElement"),D=f.useState("popupSide"),L=f.useState("id"),k=f.useState("labelId"),A=f.useState("hasSelectedValue"),O=_&&M?D:null,V=i??L,Q=Rb(y,k);ci({id:i});let z=ht(M),F=ql.useRef(null),B=Bs(w,F),{getButtonProps:X,buttonRef:q}=io({disabled:w,native:l}),oe=f.useStateSetter("triggerElement"),H=pt(),Y=pt(),te=pt();ql.useEffect(()=>{if(R)return te.start(jQ,()=>{f.context.selectionRef.current.allowUnselectedMouseUp=!0,f.context.selectionRef.current.allowSelectedMouseUp=!0}),()=>{te.clear()};f.context.selectionRef.current={allowSelectedMouseUp:!1,allowUnselectedMouseUp:!1,dragY:0},Y.clear()},[R,f,Y,te]);let J=Je(P,{id:V,role:"combobox","aria-expanded":R,"aria-haspopup":"listbox","aria-controls":R?T?.id??Ca(M)?.id:void 0,"aria-labelledby":Q,"aria-readonly":v||void 0,"aria-required":x||void 0,tabIndex:w?-1:0,onFocus(Ce){B(!0),R&&f.context.alignItemWithTriggerActiveRef.current&&f.context.setOpen(!1,ne(G.none,Ce.nativeEvent)),H.start(0,()=>{f.set("forceMount",!0)})},onBlur(Ce){ae(M,Ce.relatedTarget)||(u(!0),B(!1),m==="onBlur"&&g.commit(E))},onMouseDown(Ce){if(R)return;let _e=Pe(Ce.currentTarget);function me(ve){if(!F.current)return;let ce=ve.target;ae(F.current,ce)||ae(z.current,ce)||wb(ve,F.current)||f.context.setOpen(!1,ne(G.cancelOpen,ve))}Y.start(0,()=>{_e.addEventListener("mouseup",me,{once:!0})})}},p,X),ye=g.getValidationProps(w,J);ye.role="combobox";let se={...h,open:R,disabled:w,value:E,readOnly:v,popupSide:O,placeholder:!A};return ee("button",t,{ref:[o,F,q,oe],state:se,stateAttributesMapping:WQ,props:ye})})});var b6,GQ,x6,y6=c(()=>{"use strict";"use client";b6=a(I(),1);Ee();xn();Mr();GQ={value:()=>null},x6=b6.forwardRef(function(t,o){let{className:n,render:r,children:i,placeholder:s,style:l,...d}=t,p=Ot(),u=p.useState("value"),m=p.useState("items"),g=p.useState("itemToStringLabel"),h=p.useState("hasSelectedValue"),b=!h&&s!=null&&i==null,y=p.useState("hasNullItemLabel",b),f={value:u,placeholder:!h},v=null;return typeof i=="function"?v=i(u):i!=null?v=i:b&&!y?v=s:Array.isArray(u)?v=cb(u,m,g):v=bu(u,m,g),ee("span",t,{state:f,ref:[o,p.context.valueRef],props:[{children:v},d],stateAttributesMapping:GQ})})});var v6,w6,C6=c(()=>{"use strict";"use client";v6=a(I(),1);Ee();xn();be();w6=v6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,p={open:Ot().useState("open")};return ee("span",t,{state:p,ref:o,props:[{"aria-hidden":!0,children:"\u25BC"},s],stateAttributesMapping:xs})})});var R6,S6,_6,E6=c(()=>{"use strict";"use client";R6=a(I(),1);Go();xn();S6=a(C(),1),_6=R6.forwardRef(function(t,o){let n=Ot(),r=n.useState("mounted"),i=n.useState("forceMount");return r||i?(0,S6.jsx)(Pa,{ref:o,...t}):null})});var k6,$Q,I6,P6=c(()=>{"use strict";"use client";k6=a(I(),1);xn();be();Gt();Ee();$Q={...Bo,...uo},I6=k6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),d=l.useState("open"),p=l.useState("mounted"),u=l.useState("transitionStatus");return ee("div",t,{state:{open:d,transitionStatus:u},ref:o,props:[{role:"presentation",hidden:!p,style:{userSelect:"none",WebkitUserSelect:"none"}},s],stateAttributesMapping:$Q})})});function $s(){let e=Bx.useContext(ZR);if(!e)throw new Error(Te(59));return e}var Bx,ZR,Yl=c(()=>{"use strict";"use client";Ht();Bx=a(I(),1),ZR=Bx.createContext(void 0)});function Kl(e,t){e&&Object.assign(e.style,t)}var zx,Ux=c(()=>{"use strict";zx={position:"relative",maxHeight:"100%",overflowX:"hidden",overflowY:"auto"}});var dr,Lu,qQ,T6,A6=c(()=>{"use strict";"use client";dr=a(I(),1);yp();Ae();Ke();xn();fu();Yb();Yl();Eg();Rs();Ux();gt();ct();ai();Kb();OC();Lu=a(C(),1),qQ={position:"fixed"},T6=dr.forwardRef(function(t,o){let{anchor:n,className:r,render:i,positionMethod:s,side:l,align:d,sideOffset:p,alignOffset:u,collisionBoundary:m="clipping-ancestors",collisionPadding:g,arrowPadding:h,sticky:b,disableAnchorTracking:y,alignItemWithTrigger:f=!0,collisionAvoidance:v=Tf,style:x,...S}=t,w=Ot(),R=Hx(),_=w.useState("open"),E=w.useState("mounted"),P=w.useState("modal"),M=w.useState("value"),T=w.useState("openMethod"),D=w.useState("positionerElement"),L=w.useState("triggerElement"),k=w.useState("isItemEqualToValue"),A=w.useState("transitionStatus"),O=dr.useRef(null),V=dr.useRef(null),[Q,z]=dr.useState(f),F=E&&Q&&T!=="touch";!E&&Q!==f&&z(f),dr.useImperativeHandle(w.context.alignItemWithTriggerActiveRef,()=>F),Xb((F||P)&&_,T==="touch",D,L);let B=Ol({anchor:n,floatingRootContext:R,positionMethod:s,mounted:E,side:l,sideOffset:p,align:d,alignOffset:u,arrowPadding:h,collisionBoundary:m,collisionPadding:g,sticky:b,disableAnchorTracking:y??F,collisionAvoidance:v,keepMounted:!0}),X=F?"none":B.side,q=F?qQ:B.positionerStyles,oe={open:_,side:X,align:B.align,anchorHidden:B.anchorHidden};U(()=>{w.set("popupSide",B.side)},[w,B.side]);let H=w.useStateSetter("positionerElement"),Y=Ll(t,oe,{styles:q,transitionStatus:A,props:S,refs:[o,H],hidden:!E,inert:!_}),te=dr.useRef(0),J=W(se=>{if(w.context.valuesRef.current.length===0)return;let Ce=te.current;te.current=se.size;let _e=ne(G.none);if(Ce!==0&&!w.state.multiple&&M!==null&&Ar(w.context.valuesRef.current,M,k)===-1){let ve=w.context.initialValueRef.current,xe=ve!=null&&Ar(w.context.valuesRef.current,ve,k)!==-1?ve:null;w.context.setValue(xe,_e),xe===null&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null)}if(Ce!==0&&w.state.multiple&&Array.isArray(M)){let me=M.filter(ve=>Ar(w.context.valuesRef.current,ve,k)!==-1);me.length!==M.length&&(w.context.setValue(me,_e),me.length===0&&(w.set("selectedIndex",null),w.context.selectedItemTextRef.current=null))}if(_&&F){w.update({scrollUpArrowVisible:!1,scrollDownArrowVisible:!1});let me={height:""};Kl(D,me),Kl(w.context.popupRef.current,me)}}),ye=dr.useMemo(()=>({...B,side:X,alignItemWithTriggerActive:F,setControlledAlignItemWithTrigger:z,scrollUpArrowRef:O,scrollDownArrowRef:V}),[B,X,F,z]);return(0,Lu.jsx)(Os,{elementsRef:w.context.listRef,labelsRef:w.context.labelsRef,onMapChange:J,children:(0,Lu.jsxs)(ZR.Provider,{value:ye,children:[E&&P&&(0,Lu.jsx)(dl,{inert:Is(!_),cutout:L}),Y]})})})});var QR,JR=c(()=>{"use strict";QR="--transform-origin"});function N6(e){let t=e.maxHeight;return t.endsWith("px")&&parseFloat(t)||1/0}function jx(e){return jl(e.scrollHeight,e.clientHeight)}function D6(e){return hp.getScale(e)}function Vu(e,t,o){return e/o[t]}function Wx(e,t){return Fi({x:Vu(e.x,"x",t),y:Vu(e.y,"y",t),width:Vu(e.width,"x",t),height:Vu(e.height,"y",t)})}function KQ(e){let{style:t}=e,o={};for(let[n,r]of O6)o[n]=t.getPropertyValue(n),t.setProperty(n,r,"important");return()=>{for(let[n]of O6){let r=o[n];r?t.setProperty(n,r):t.removeProperty(n)}}}var pr,Gx,YQ,L6,O6,V6=c(()=>{"use strict";"use client";pr=a(I(),1);ti();Zr();Sn();Ke();mo();Ae();Qr();DR();Go();xn();be();Yl();qR();Gt();ni();Ee();Ux();gt();ct();KN();xp();Iu();Fx();VD();Xi();JR();Gx=a(C(),1),YQ={...Bo,...uo},L6=pr.forwardRef(function(t,o){let{render:n,className:r,style:i,finalFocus:s,...l}=t,d=Ot(),p=d.useState("multiple"),u=d.useState("readOnly"),m=d.useState("highlightItemOnHover"),g=Hx(),{side:h,align:b,alignItemWithTriggerActive:y,isPositioned:f,setControlledAlignItemWithTrigger:v}=$s(),x=YN(!0)!=null,S=nn(),{nonce:w,disableStyleElements:R}=LD(),_=d.useState("id"),E=d.useState("open"),P=d.useState("openMethod"),M=d.useState("mounted"),T=d.useState("popupProps"),D=d.useState("transitionStatus"),L=d.useState("triggerElement"),k=d.useState("positionerElement"),A=d.useState("listElement"),O=pr.useRef(!1),V=pr.useRef(!1),Q=pr.useRef({}),z=mn(),F=W(oe=>{if(!k||!d.context.popupRef.current||!V.current)return;let H=k.style.top==="0px",Y=k.style.bottom==="0px";if(O.current||!y||!H&&!Y){d.context.handleScrollArrowVisibility(oe);return}let te=D6(k),J=Vu(k.getBoundingClientRect().height,"y",te),ye=Pe(k),se=et(k),Ce=se.getComputedStyle(k),_e=parseFloat(Ce.marginTop),me=parseFloat(Ce.marginBottom),ve=N6(se.getComputedStyle(d.context.popupRef.current)),ce=Math.min(ye.documentElement.clientHeight-_e-me,ve),xe=oe.scrollTop,de=jx(oe),pe=null,Ie=fe=>{k.style.height=`${fe}px`},le=H?de-xe:xe,Me=Math.min(J+le,ce);if(le<=$n){let fe=ec(le,0,ce-J);fe>0&&Ie(J+fe),oe.scrollTop=H?de:0,ce-(J+fe)<=$n&&(O.current=!0),d.context.handleScrollArrowVisibility(oe);return}if(ce-Me>$n)pe=H?1/0:0;else if(Y&&xe<de){let fe=J+le-ce;pe=xe-(le-fe)}let $=Math.ceil(Me);if($!==0&&Ie($),pe!=null){let fe=ec(pe,0,jx(oe));Math.abs(oe.scrollTop-fe)>$n&&(oe.scrollTop=fe)}$>=ce-$n&&(O.current=!0),d.context.handleScrollArrowVisibility(oe)});pr.useImperativeHandle(d.context.scrollHandlerRef,()=>F,[F]),Ao({open:E,ref:d.context.popupRef,onComplete(){E&&d.context.onOpenChangeComplete(!0)}});let B={open:E,transitionStatus:D,side:h,align:b};U(()=>{!k||!d.context.popupRef.current||Object.keys(Q.current).length||(Q.current={top:k.style.top||"0",left:k.style.left||"0",right:k.style.right,height:k.style.height,bottom:k.style.bottom,minHeight:k.style.minHeight,maxHeight:k.style.maxHeight,marginTop:k.style.marginTop,marginBottom:k.style.marginBottom})},[d,k]),U(()=>{E||y||(V.current=!1,O.current=!1,Kl(k,Q.current))},[E,y,k]),U(()=>{let oe=d.context.popupRef.current;if(!E||!L||!k||!oe||y&&!f||d.state.transitionStatus==="ending")return;if(V.current=!0,oe.style.removeProperty(QR),!y){z.request(()=>d.context.handleScrollArrowVisibility(A||oe));return}let H=KQ(oe);try{let Y=d.context.selectedItemTextRef.current;Y?.isConnected||(Y=!d.select("hasSelectedValue")&&d.context.firstItemTextRef.current?.isConnected?d.context.firstItemTextRef.current:null);let te=d.context.valueRef.current,J=et(k),ye=J.getComputedStyle(k),se=J.getComputedStyle(oe),Ce=Pe(L),_e=D6(L),me=Wx(L.getBoundingClientRect(),_e),ve=Wx(k.getBoundingClientRect(),_e),ce=me.height,xe=A||oe,de=xe.scrollHeight,pe=parseFloat(se.borderBottomWidth),Ie=parseFloat(ye.marginTop)||10,le=parseFloat(ye.marginBottom)||10,Me=parseFloat(ye.minHeight)||100,$=N6(se),fe=5,Fe=5,Ge=20,j=Ce.documentElement.clientHeight-Ie-le,Z=Ce.documentElement.clientWidth,Re=j-me.bottom+ce,re,he=S==="rtl"?me.right-ve.width:me.left,dt=0;if(Y&&te){let Pt=Wx(te.getBoundingClientRect(),_e);re=Wx(Y.getBoundingClientRect(),_e),he=ve.left+(S==="rtl"?Pt.right-re.right:Pt.left-re.left);let Vt=Pt.top-me.top+Pt.height/2;dt=re.top-ve.top+re.height/2-Vt}let bt=Re+dt+le+pe,ot=Math.min(j,bt),at=j-Ie-le,sn=bt-ot,Gr=Z-Fe;k.style.left=`${ec(he,fe,Gr-ve.width)}px`,k.style.height=`${ot}px`,k.style.maxHeight="none",k.style.marginTop=`${Ie}px`,k.style.marginBottom=`${le}px`,oe.style.height="100%";let tr=jx(xe),Ko=sn>=tr-$n;Ko&&(ot=Math.min(j,ve.height)-(sn-tr));let wn=me.top<Ge||me.bottom>j-Ge||Math.ceil(ot)+$n<Math.min(de,Me),an=(J.visualViewport?.scale??1)!==1&&rt.engine.webkit;if(wn||an){Kl(k,Q.current),v(!1);return}let cn=Math.max(Me,ot);if(Ko){let Pt=Math.max(0,j-bt);k.style.top=ve.height>=at?"0":`${Pt}px`,k.style.height=`${ot}px`,xe.scrollTop=jx(xe)}else k.style.bottom="0",xe.scrollTop=sn;if(re){let Pt=ve.top,Vt=ve.height,ao=re.top+re.height/2,Ln=ec(Vt>0?(ao-Pt)/Vt*100:50,0,100);oe.style.setProperty(QR,`50% ${Ln}%`)}(cn===j||ot>=$)&&(O.current=!0),d.context.handleScrollArrowVisibility(xe),m&&d.state.selectedIndex===null&&d.state.activeIndex===null&&d.context.listRef.current[0]!=null&&d.set("activeIndex",0)}finally{H()}},[d,E,k,L,y,v,z,A,m,S,f]),pr.useEffect(()=>{if(!y||!k||!E)return;let oe=et(k);function H(Y){d.context.setOpen(!1,ne(G.windowResize,Y))}return Ne(oe,"resize",H)},[d,y,k,E]);let X={...A?{role:"presentation"}:{role:"listbox","aria-multiselectable":p||void 0,"aria-readonly":u||void 0,id:`${_}-list`},onKeyDown(oe){x&&ll.has(oe.key)&&oe.stopPropagation()},onScroll(oe){A||F(oe.currentTarget)},...y&&{style:A?{height:"100%"}:zx},className:!A&&y?Ou.className:void 0},q=ee("div",t,{ref:[o,d.context.popupRef],state:B,stateAttributesMapping:YQ,props:[T,X,js(D),l]});return(0,Gx.jsxs)(pr.Fragment,{children:[!R&&Ou.getElement(w),(0,Gx.jsx)(Aa,{context:g,modal:!1,disabled:!M,openInteractionType:P,returnFocus:s,restoreFocus:!0,children:q})]})});O6=[["transform","none"],["scale","1"],["translate","0 0"]]});var F6,H6,B6=c(()=>{"use strict";"use client";F6=a(I(),1);xn();Yl();Ee();qR();Ux();H6=F6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),d=l.useState("multiple"),p=l.useState("readOnly"),{alignItemWithTriggerActive:u}=$s(),m=l.useState("hasScrollArrows"),g=l.useState("openMethod"),b={id:`${l.useState("id")}-list`,role:"listbox","aria-multiselectable":d||void 0,"aria-readonly":p||void 0,onScroll(f){l.context.scrollHandlerRef.current?.(f.currentTarget)},...u&&{style:zx},className:m&&g!=="touch"?Ou.className:void 0},y=l.useStateSetter("listElement");return ee("div",t,{ref:[o,y],props:[b,s]})})});function qx(){let e=$x.useContext(eS);if(!e)throw new Error(Te(57));return e}var $x,eS,Yx=c(()=>{"use strict";"use client";Ht();$x=a(I(),1),eS=$x.createContext(void 0)});var Or,z6,U6,j6=c(()=>{"use strict";"use client";Or=a(I(),1);Ae();xn();eb();Ee();Yx();Mi();gt();ct();ai();Bn();z6=a(C(),1),U6=Or.memo(Or.forwardRef(function(t,o){let{render:n,className:r,style:i,value:s=null,label:l,disabled:d=!1,nativeButton:p=!1,...u}=t,m=Or.useRef(null),g=El({guess:!0,label:l,textRef:m}),h=Ot(),{props:b,multiple:y,disabled:f,readOnly:v,isItemEqualToValue:x}=h.useState("itemRoot"),S=f||d,w=h.useState("isActive",g.index),R=h.useState("open"),_=h.useState("isSelected",s),E=h.useState("isSelectedByFocus",g.index),P=g.index,M=Or.useRef(null);U(()=>{let B=h.context.valuesRef.current;return B[P]=s,()=>{delete B[P]}},[P,s,h]),U(()=>{let B=h.state.value,X=h.state.selectedIndex,q=X,oe;y&&Array.isArray(B)?(q=nb(P,s,h.context.valuesRef.current,B,x,X),oe=q===P,P===X&&!oe&&(h.context.selectedItemTextRef.current=null)):(oe=B!==void 0&&Mo(s,B,x),oe&&(q=P)),h.set("selectedIndex",q),oe&&m.current&&(h.context.selectedItemTextRef.current=m.current)},[P,y,x,h,s]);let T=Or.useRef("mouse"),D=Or.useRef(!1),{getButtonProps:L,buttonRef:k}=io({disabled:S,focusableWhenDisabled:!0,native:p,composite:!0}),A={disabled:S,selected:_,highlighted:w};function O(B){if(f||v)return;let X=h.state.value;if(y){let q=Array.isArray(X)?X:[],oe=_?rb(q,s,x):[...q,s];h.context.setValue(oe,ne(G.itemPress,B))}else h.context.setValue(s,ne(G.itemPress,B)),h.context.setOpen(!1,ne(G.itemPress,B))}function V(){h.context.selectionRef.current.dragY=0}let Q={role:"option","aria-selected":_,tabIndex:R&&w?0:-1,onKeyDown(B){h.set("activeIndex",P),B.key===" "&&h.context.typingRef.current&&B.preventDefault()},onClick(B){let X=T.current!=="touch",q=B.nativeEvent.pointerType,oe=X&&Xr(B.nativeEvent)&&(q!==void 0||w),H=X&&!oe&&!D.current;D.current=!1,!(S||H)&&O(B.nativeEvent)},onPointerEnter(B){T.current=B.pointerType},onPointerMove(B){if(B.pointerType==="mouse"&&B.buttons===1){let X=h.context.selectionRef.current;X.dragY+=B.movementY,X.dragY**2>=64&&(X.allowUnselectedMouseUp=!0)}},onPointerDown(B){T.current=B.pointerType,D.current=!0,V()},onMouseUp(){if(V(),S||T.current==="touch"||D.current)return;let B=!h.context.selectionRef.current.allowSelectedMouseUp&&_,X=!h.context.selectionRef.current.allowUnselectedMouseUp&&!_;B||X||(D.current=!0,M.current?.click(),D.current=!1)}},z=ee("div",t,{ref:[k,o,g.ref,M],state:A,props:[b,Q,u,L]}),F=Or.useMemo(()=>({selected:_,index:P,textRef:m,selectedByFocus:E}),[_,P,m,E]);return(0,z6.jsx)(eS.Provider,{value:F,children:z})}))});var W6,G6,$6,q6=c(()=>{"use strict";"use client";W6=a(I(),1);Yx();uR();G6=a(C(),1),$6=W6.forwardRef(function(t,o){let{selected:n}=qx();return t.keepMounted||n?(0,G6.jsx)(bx,{...t,selected:n,ref:o}):null})});var Xl,Y6,K6=c(()=>{"use strict";"use client";Xl=a(I(),1);xn();Yx();Ee();Y6=Xl.memo(Xl.forwardRef(function(t,o){let{index:n,textRef:r,selectedByFocus:i}=qx(),s=Ot(),{render:l,className:d,style:p,...u}=t,m=Xl.useCallback(h=>{h&&(n===0&&(s.context.firstItemTextRef.current=h),i&&(s.context.selectedItemTextRef.current=h))},[s,n,i]);return ee("div",t,{ref:[m,o,r],props:u})}))});var X6,Z6,Q6=c(()=>{"use strict";"use client";X6=a(I(),1);Yl();xn();be();Ee();Z6=X6.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=Ot(),{side:d,align:p,arrowRef:u,arrowStyles:m,arrowUncentered:g,alignItemWithTriggerActive:h}=$s(),y={open:l.useState("open"),side:d,align:p,uncentered:g},f=ee("div",t,{state:y,ref:[u,o],props:[{style:m,"aria-hidden":!0},s],stateAttributesMapping:jc});return h?null:f})});function XQ(e,t,o,n,r,i){if(t){let u=0,m=o+r-$n;for(let b=0;b<e.length;b+=1){let y=e[b];if(y&&y.offsetTop>=m){u=b;break}}let g=Math.max(0,u-1),h=e[g];return g<u&&h?Wl(h.offsetTop-r,i):0}let s=e.length-1,l=o+n-r+$n;for(let u=0;u<e.length;u+=1){let m=e[u];if(m&&m.offsetTop+m.offsetHeight>l){s=Math.max(0,u-1);break}}let d=Math.min(e.length-1,s+1),p=e[d];return d>s&&p?Wl(p.offsetTop+p.offsetHeight-n+r,i):i}var J6,Kx,tS=c(()=>{"use strict";"use client";J6=a(I(),1);Po();Ae();xn();Yl();Ma();ni();Ee();Gt();Fx();Kx=J6.forwardRef(function(t,o){let{render:n,className:r,style:i,direction:s,keepMounted:l,...d}=t,p=s==="up",u=Ot(),{side:m,scrollDownArrowRef:g,scrollUpArrowRef:h}=$s(),b=p?"scrollUpArrowVisible":"scrollDownArrowVisible",y=u.useState(b),f=u.useState("openMethod"),v=y&&f!=="touch",x=pt(),S=p?h:g,{mounted:w,transitionStatus:R,setMounted:_}=sr(v);U(()=>(u.context.scrollArrowsMountedCountRef.current+=1,u.set("hasScrollArrows",!0),()=>{u.context.scrollArrowsMountedCountRef.current=Math.max(0,u.context.scrollArrowsMountedCountRef.current-1),u.context.scrollArrowsMountedCountRef.current===0&&u.set("hasScrollArrows",!1)}),[u]),Ao({open:v,ref:S,onComplete(){v||_(!1)}});let M=ee("div",t,{ref:[o,S],state:{direction:s,visible:v,side:m,transitionStatus:R},props:[{"aria-hidden":!0,children:p?"\u25B2":"\u25BC",style:{position:"absolute"},onMouseMove(D){if(D.movementX===0&&D.movementY===0||x.isStarted())return;u.set("activeIndex",null);function L(){let k=u.state.listElement??u.context.popupRef.current;if(!k)return;u.set("activeIndex",null),u.context.handleScrollArrowVisibility(k);let A=jl(k.scrollHeight,k.clientHeight),O=Wl(k.scrollTop,A),V=O===(p?0:A),Q=u.context.listRef.current;if(O!==k.scrollTop&&(k.scrollTop=O),V){x.clear();return}if(Q.length>0){let z=S.current?.offsetHeight||0;k.scrollTop=XQ(Q,p,O,k.clientHeight,z,A)}x.start(40,L)}x.start(40,L)},onMouseLeave(){x.clear()}},d],stateAttributesMapping:uo});return w||l?M:null})});var e9,t9,o9,n9=c(()=>{"use strict";"use client";e9=a(I(),1);tS();t9=a(C(),1),o9=e9.forwardRef(function(t,o){return(0,t9.jsx)(Kx,{...t,ref:o,direction:"down"})})});var r9,i9,s9,a9=c(()=>{"use strict";"use client";r9=a(I(),1);tS();i9=a(C(),1),s9=r9.forwardRef(function(t,o){return(0,i9.jsx)(Kx,{...t,ref:o,direction:"up"})})});function c9(){let e=Xx.useContext(oS);if(e===void 0)throw new Error(Te(56));return e}var Xx,oS,nS=c(()=>{"use strict";"use client";Ht();Xx=a(I(),1),oS=Xx.createContext(void 0)});var Zl,l9,d9,p9=c(()=>{"use strict";"use client";Zl=a(I(),1);nS();Ee();l9=a(C(),1),d9=Zl.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,[l,d]=Zl.useState(),p=Zl.useMemo(()=>({labelId:l,setLabelId:d}),[l,d]),u=ee("div",t,{ref:o,props:[{role:"group","aria-labelledby":l},s]});return(0,l9.jsx)(oS.Provider,{value:p,children:u})})});var u9,m9,f9=c(()=>{"use strict";"use client";u9=a(I(),1);Ae();Rn();nS();Ee();m9=u9.forwardRef(function(t,o){let{render:n,className:r,style:i,id:s,...l}=t,{setLabelId:d}=c9(),p=Dt(s);return U(()=>(d(p),()=>{d(m=>m===p?void 0:m)}),[p,d]),ee("div",t,{ref:o,props:[{id:p,"aria-hidden":!0},l]})})});var g9,h9=c(()=>{"use strict";"use client";dx();g9=Fl});var tt={};Mt(tt,{Arrow:()=>Z6,Backdrop:()=>I6,Group:()=>d9,GroupLabel:()=>m9,Icon:()=>w6,Item:()=>U6,ItemIndicator:()=>$6,ItemText:()=>Y6,Label:()=>p6,List:()=>H6,Popup:()=>L6,Portal:()=>_6,Positioner:()=>T6,Root:()=>c6,ScrollDownArrow:()=>o9,ScrollUpArrow:()=>s9,Separator:()=>g9,Trigger:()=>g6,Value:()=>x6});var b9=c(()=>{"use strict";l6();u6();h6();y6();C6();E6();P6();A6();V6();B6();j6();q6();K6();Q6();n9();a9();p9();f9();h9()});var x9=c(()=>{"use strict"});var $Ne,y9=c(()=>{"use strict";be();$Ne=$e.popupOpen});var YNe,KNe,XNe,ZNe,v9=c(()=>{"use strict";be();YNe=N.open,KNe=N.closed,XNe=N.startingStyle,ZNe=N.endingStyle});var JNe,eDe,tDe,oDe,nDe,w9=c(()=>{"use strict";be();JNe=N.open,eDe=N.closed,tDe=N.anchorHidden,oDe=N.side,nDe=N.align});var iDe,sDe,aDe,cDe,lDe,dDe,C9=c(()=>{"use strict";be();iDe=N.open,sDe=N.closed,aDe=N.startingStyle,cDe=N.endingStyle,lDe=N.side,dDe=N.align});var R9=c(()=>{"use strict"});var uDe,mDe,S9=c(()=>{"use strict";Gt();uDe=je.startingStyle,mDe=je.endingStyle});var gDe,hDe,bDe,xDe,_9=c(()=>{"use strict";be();gDe=N.open,hDe=N.closed,bDe=N.side,xDe=N.align});var vDe,wDe,CDe,E9=c(()=>{"use strict";be();vDe=N.startingStyle,wDe=N.endingStyle,CDe=N.side});var SDe,_De,EDe,k9=c(()=>{"use strict";be();SDe=N.startingStyle,_De=N.endingStyle,EDe=N.side});var rn=c(()=>{"use strict";b9();XR();x9();y9();v9();JR();w9();C9();R9();S9();_9();E9();k9();Ws()});var I9=c(()=>{"use strict";Ws()});var P9=c(()=>{"use strict"});var T9=c(()=>{"use strict"});var A9=c(()=>{"use strict"});var M9=c(()=>{"use strict"});var N9=c(()=>{"use strict"});var D9=c(()=>{"use strict"});var O9=c(()=>{"use strict"});var L9=c(()=>{"use strict";T9();A9();M9();N9();D9();P9();O9()});var V9=c(()=>{"use strict"});var F9=c(()=>{"use strict"});var H9=c(()=>{"use strict"});var B9=c(()=>{"use strict";F9();V9();H9()});var z9=c(()=>{"use strict"});var U9=c(()=>{"use strict"});var MDe,NDe,j9=c(()=>{"use strict";Gt();MDe=je.startingStyle,NDe=je.endingStyle});var W9=c(()=>{"use strict"});var G9=c(()=>{"use strict"});var $9=c(()=>{"use strict"});var q9=c(()=>{"use strict"});var Y9=c(()=>{"use strict";W9();z9();G9();U9();$9();j9();q9()});var K9=c(()=>{"use strict"});var X9=c(()=>{"use strict"});var LDe,VDe,Z9=c(()=>{"use strict";Gt();LDe=je.startingStyle,VDe=je.endingStyle});var Q9=c(()=>{"use strict"});var J9=c(()=>{"use strict"});var e7=c(()=>{"use strict"});var t7=c(()=>{"use strict"});var o7=c(()=>{"use strict"});var n7=c(()=>{"use strict"});var r7=c(()=>{"use strict"});var i7=c(()=>{"use strict"});var HDe,BDe,zDe,s7=c(()=>{"use strict";be();HDe=N.anchorHidden,BDe=N.side,zDe=N.align});var jDe,WDe,a7=c(()=>{"use strict";be();jDe=N.side,WDe=N.align});var c7=c(()=>{"use strict";Q9();K9();J9();X9();Z9();e7();t7();o7();n7();r7();i7();s7();a7()});var l7=c(()=>{"use strict"});var d7=c(()=>{"use strict";l7()});var p7=c(()=>{"use strict"});var u7=c(()=>{"use strict";p7()});var m7=c(()=>{"use strict"});var f7=c(()=>{"use strict"});var g7=c(()=>{"use strict"});var h7=c(()=>{"use strict"});var b7=c(()=>{"use strict"});var x7=c(()=>{"use strict"});var y7=c(()=>{"use strict"});var v7=c(()=>{"use strict";m7();f7();g7();h7();b7();x7();y7()});function ur(e){let t=Zx.useContext(rS);if(t===void 0&&!e)throw new Error(Te(72));return t}var Zx,rS,qs=c(()=>{"use strict";"use client";Ht();Zx=a(I(),1),rS=Zx.createContext(void 0)});function R7(){let e=new ri,t=new pl(Object.freeze(S7(void 0,e)),Object.freeze(_7(e)),C7);return Object.assign(t,{setOpen:Oe,cancelPendingOpen:Oe})}function S7(e,t,o,n=!1){return{...Qf(t,o,n),disabled:!1,instantType:void 0,isInstantPhase:!1,trackCursorAxis:"none",disableHoverablePopup:!1,openChangeReason:null,closeOnClick:!0,closeDelay:0,adaptiveOrigin:void 0,...e}}function _7(e){return{popupRef:w7.createRef(),onOpenChange:void 0,onOpenChangeComplete:void 0,triggerElements:e}}var w7,C7,Qx,iS=c(()=>{"use strict";w7=a(I(),1);Da();Nt();gt();ct();c1();jn();C7={...Jf,disabled:e=>e.disabled,instantType:e=>e.instantType,isInstantPhase:e=>e.isInstantPhase,trackCursorAxis:e=>e.trackCursorAxis,disableHoverablePopup:e=>e.disableHoverablePopup,lastOpenChangeReason:e=>e.openChangeReason,closeOnClick:e=>e.closeOnClick,appliedTriggerProps:(e,t)=>t?e.activeTriggerProps:void 0,closeDelay:e=>e.closeDelay,adaptiveOrigin:e=>e.adaptiveOrigin},Qx=class extends kn{constructor(t,o,n){let r=new ri;super(S7(t,r,o,n),_7(r),C7)}setOpen=(t,o)=>{Z5(this,t,o,{extraState:{openChangeReason:o.reason}})};cancelPendingOpen(t){this.state.floatingRootContext.dispatchOpenChange(!1,ne(G.triggerPress,t))}}});function $J({store:e,disabled:t,trackCursorAxis:o}){let n=e.useState("floatingRootContext"),r=zi(n,{enabled:!t,referencePress:()=>e.select("closeOnClick")}),i=bw(n,{enabled:!t&&o!=="none",axis:o==="none"?void 0:o}),s=Ql.useMemo(()=>Je(i.reference,r.reference),[i.reference,r.reference]);return Uf(e,{activeTriggerProps:s,inactiveTriggerProps:s,popupProps:r.floating??Ue}),null}var Ql,Fu,E7,k7=c(()=>{"use strict";"use client";Ql=a(I(),1);rl();Nt();Ae();qs();Go();gt();jn();Ai();iS();ct();Fu=a(C(),1),E7=pp(function(t){let{disabled:o=!1,defaultOpen:n=!1,open:r,disableHoverablePopup:i=!1,trackCursorAxis:s="none",actionsRef:l,onOpenChange:d,onOpenChangeComplete:p,handle:u,triggerId:m,defaultTriggerId:g=null,children:h}=t,b=Vf((D,L)=>new Qx({open:n,openProp:r,activeTriggerId:g,triggerIdProp:m},D,L));b.useControlledProp("openProp",r),b.useControlledProp("triggerIdProp",m),b.useContextCallback("onOpenChange",d),b.useContextCallback("onOpenChangeComplete",p);let y=b.useState("open"),f=!o&&y,v=b.useState("activeTriggerId"),x=b.useState("mounted"),S=b.useState("payload");b.useSyncedValues({trackCursorAxis:s,disableHoverablePopup:i,disabled:o}),Bf(b,{closeOnActiveTriggerUnmount:!0});let{forceUnmount:w,transitionStatus:R}=zf(f,b),_=b.useState("isInstantPhase"),E=b.useState("instantType"),P=b.useState("lastOpenChangeReason"),M=Ql.useRef(null);U(()=>{y&&o&&b.setOpen(!1,ne(G.disabled))},[y,o,b]),U(()=>{R==="ending"&&P===G.none||R!=="ending"&&_?(E!=="delay"&&(M.current=E),b.set("instantType","delay")):M.current!==null&&(b.set("instantType",M.current),M.current=null)},[R,_,P,E,b]),U(()=>{f&&v==null&&b.set("payload",void 0)},[b,v,f]),Ql.useImperativeHandle(l,()=>({unmount:w,close:()=>b.setOpen(!1,ne(G.imperativeAction))}),[w,b]);let T=f||x||!o&&s!=="none";return(0,Fu.jsxs)(rS.Provider,{value:b,children:[u&&(0,Fu.jsx)(Ff,{handle:u,store:b}),T&&(0,Fu.jsx)($J,{store:b,disabled:o,trackCursorAxis:s}),typeof h=="function"?h({payload:S}):h]})})});function I7(){return Jx.useContext(sS)}var Jx,sS,aS=c(()=>{"use strict";"use client";Jx=a(I(),1),sS=Jx.createContext(void 0)});function T7(e){let t=qe(e);return Le(t)?t:null}var ey,P7,A7,M7=c(()=>{"use strict";"use client";Ht();ey=a(I(),1);Rt();rl();Po();Li();qs();be();Ee();jn();Rn();aS();Go();To();Bn();gt();ct();ng();Zd();uf();P7="data-base-ui-tooltip-trigger";A7=$f(function(t,o){let{render:n,className:r,style:i,handle:s,payload:l,disabled:d,delay:p,closeOnClick:u=!0,closeDelay:m,id:g,...h}=t,b=ur(!0),f=eg(s)??b;if(!f)throw new Error(Te(82));let v=Dt(g),x=f.useState("isTriggerActive",v),S=f.useState("isOpenedByTrigger",v),w=f.useState("floatingRootContext"),R=ey.useRef(null),_=m??0,{registerTrigger:E,isMountedByThisTrigger:P}=Hf(v,R,f,{payload:l,closeOnClick:u,closeDelay:_}),M=I7(),{activeIdRef:T,delayRef:D,isInstantPhase:L,hasProvider:k}=ow(w,{open:S}),A=al(w);f.useSyncedValue("isInstantPhase",L);let O=f.useState("disabled"),V=d??O,Q=ht(V),z=f.useState("trackCursorAxis"),F=f.useState("disableHoverablePopup"),B=ey.useRef(!1),X=pt(),q=ey.useRef(void 0);function oe(){return k&&T.current!=null?0:p??M??600}function H(me){let ve=R.current;if(!ve||!me)return!1;let ce=Zo(me,`[${P7}]`);return ce!==null&&ce!==ve&&ae(ve,ce)}function Y(me){let ve=H(me);return B.current=ve,ve&&(A.openChangeTimeout.clear(),A.restTimeout.clear(),A.restTimeoutPending=!1,X.clear()),ve}let te=Hw(w,{enabled:!V,mouseOnly:!0,move:!1,handleClose:!F&&z!=="both"?zw():null,restMs:oe,delay(){return m==null&&k?{close:kr(D.current,"close")}:{close:_}},triggerElementRef:R,isActiveTrigger:x,isClosing:()=>f.select("transitionStatus")==="ending",shouldOpen(){return!B.current}}),J=Ow(w,{enabled:!V}).reference,ye=me=>{let ve=B.current,ce=T7(me),xe=Y(ce),de=R.current,pe=de&&ce&&ae(de,ce);if(xe&&f.select("open")&&f.select("lastOpenChangeReason")===G.triggerHover){f.setOpen(!1,ne(G.triggerHover,me));return}if(ve&&!xe&&pe&&!Q.current&&!f.select("open")&&de&&Hn(q.current)){let Ie=()=>{!B.current&&!Q.current&&!f.select("open")&&f.setOpen(!0,ne(G.triggerHover,me,de))},le=oe();le===0?(X.clear(),Ie()):X.start(le,Ie)}},se=f.useState("appliedTriggerProps",P||z!=="none");return ee("button",t,{state:{open:S},ref:[o,E,R],props:[te,J,se,{onMouseOver(me){ye(me.nativeEvent)},onFocus(me){H(T7(me.nativeEvent))&&me.preventBaseUIHandler()},onMouseLeave(){B.current=!1,X.clear(),q.current=void 0},onPointerEnter(me){q.current=me.pointerType},onPointerDown(me){q.current=me.pointerType,f.set("closeOnClick",u),u&&!f.select("open")&&f.cancelPendingOpen(me.nativeEvent)},onClick(me){u&&!f.select("open")&&f.cancelPendingOpen(me.nativeEvent)},id:v,[Yd]:V?"":void 0,[P7]:V?void 0:""},h],stateAttributesMapping:xs})})});function N7(){let e=ty.useContext(cS);if(e===void 0)throw new Error(Te(70));return e}var ty,cS,lS=c(()=>{"use strict";"use client";Ht();ty=a(I(),1),cS=ty.createContext(void 0)});var D7,dS,O7,L7=c(()=>{"use strict";"use client";D7=a(I(),1);qs();lS();RL();dS=a(C(),1),O7=D7.forwardRef(function(t,o){let{keepMounted:n=!1,...r}=t;return ur().useState("mounted")||n?(0,dS.jsx)(cS.Provider,{value:n,children:(0,dS.jsx)(CL,{ref:o,...r})}):null})});function Jl(){let e=oy.useContext(pS);if(e===void 0)throw new Error(Te(71));return e}var oy,pS,Hu=c(()=>{"use strict";"use client";Ht();oy=a(I(),1),pS=oy.createContext(void 0)});var ny,V7,F7,H7=c(()=>{"use strict";"use client";ny=a(I(),1);qs();Hu();Yb();lS();Rs();Kb();V7=a(C(),1),F7=ny.forwardRef(function(t,o){let{render:n,className:r,anchor:i,positionMethod:s="absolute",side:l="top",align:d="center",sideOffset:p=0,alignOffset:u=0,collisionBoundary:m="clipping-ancestors",collisionPadding:g=5,arrowPadding:h=5,sticky:b=!1,disableAnchorTracking:y=!1,collisionAvoidance:f=P5,style:v,...x}=t,S=ur(),w=N7(),R=S.useState("open"),_=S.useState("mounted"),E=S.useState("trackCursorAxis"),P=S.useState("disableHoverablePopup"),M=S.useState("floatingRootContext"),T=S.useState("instantType"),D=S.useState("transitionStatus"),L=S.useState("adaptiveOrigin"),k=Ol({anchor:i,positionMethod:s,floatingRootContext:M,mounted:_,side:l,sideOffset:p,align:d,alignOffset:u,collisionBoundary:m,collisionPadding:g,sticky:b,arrowPadding:h,disableAnchorTracking:y,keepMounted:w,collisionAvoidance:f,adaptiveOrigin:L}),A=ny.useMemo(()=>({open:R,side:k.side,align:k.align,anchorHidden:k.anchorHidden,instant:E!=="none"?"tracking-cursor":T}),[R,k.side,k.align,k.anchorHidden,E,T]),O=Ll(t,A,{styles:k.positionerStyles,transitionStatus:D,props:x,refs:[o,S.useStateSetter("positionerElement")],hidden:!_,inert:!R||E==="both"||P});return(0,V7.jsx)(pS.Provider,{value:k,children:O})})});var B7,z7,U7=c(()=>{"use strict";"use client";B7=a(I(),1);qs();Hu();be();ni();Ee();Iu();Go();jn();z7=B7.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ur(),{side:d,align:p}=Jl(),u=l.useState("open"),m=l.useState("instantType"),g=l.useState("transitionStatus"),h=l.useState("popupProps"),b=l.useState("floatingRootContext"),y=l.useState("disabled"),f=l.useState("closeDelay");Ao({open:u,ref:l.context.popupRef,onComplete(){u&&l.context.onOpenChangeComplete?.(!0)}}),Fw(b,{enabled:!y,closeDelay:f});let v=l.useStateSetter("popupElement");return ee("div",t,{state:{open:u,side:d,align:p,instant:m,transitionStatus:g},ref:[o,l.context.popupRef,v],props:[Es,h,js(g),s],stateAttributesMapping:jc})})});var j7,W7,G7=c(()=>{"use strict";"use client";j7=a(I(),1);Hu();be();Ee();qs();W7=j7.forwardRef(function(t,o){let{render:n,className:r,style:i,...s}=t,l=ur(),{arrowRef:d,side:p,align:u,arrowUncentered:m,arrowStyles:g}=Jl(),h=l.useState("open"),b=l.useState("instantType");return ee("div",t,{state:{open:h,side:p,align:u,uncentered:m,instant:b},ref:[o,d],props:[{style:g,"aria-hidden":!0},s],stateAttributesMapping:Bo})})});var $7,uS,q7,Y7=c(()=>{"use strict";"use client";$7=a(I(),1);Go();aS();uS=a(C(),1),q7=function(t){let{delay:o,closeDelay:n,timeout:r=400}=t,i=$7.useMemo(()=>({open:o,close:n}),[o,n]);return(0,uS.jsx)(sS.Provider,{value:o,children:(0,uS.jsx)(tw,{delay:i,timeoutMs:r,children:t.children})})}});var K7,X7,Z7=c(()=>{"use strict";"use client";K7=a(I(),1);qs();Hu();Ee();fD();X7=K7.forwardRef(function(t,o){let{render:n,className:r,style:i,children:s,...l}=t,d=ur(),p=Jl(),u=d.useState("instantType"),{children:m,state:g}=mD({store:d,side:p.side,children:s}),h={activationDirection:g.activationDirection,transitioning:g.transitioning,instant:u};return ee("div",t,{state:h,ref:o,props:[l,{children:m}],stateAttributesMapping:uD})})});function Q7(){return new Bu}var Bu,J7=c(()=>{"use strict";iS();Nf();Bu=class extends el{constructor(){super(R7(),"Tooltip")}open(t){this.openByTrigger(t)}close(){this.closePopup()}get isOpen(){return this.attachedStore?.select("open")??!1}}});var to={};Mt(to,{Arrow:()=>W7,Handle:()=>Bu,Popup:()=>z7,Portal:()=>O7,Positioner:()=>F7,Provider:()=>q7,Root:()=>E7,Trigger:()=>A7,Viewport:()=>X7,createHandle:()=>Q7});var e8=c(()=>{"use strict";k7();M7();L7();H7();U7();G7();Y7();Z7();J7()});var t8=c(()=>{"use strict"});var MLe,NLe,DLe,OLe,LLe,o8=c(()=>{"use strict";be();MLe=N.open,NLe=N.closed,DLe=N.anchorHidden,OLe=N.side,LLe=N.align});var FLe,HLe,BLe,zLe,ULe,jLe,n8=c(()=>{"use strict";be();FLe=N.open,HLe=N.closed,BLe=N.startingStyle,zLe=N.endingStyle,ULe=N.side,jLe=N.align});var GLe,$Le,qLe,YLe,r8=c(()=>{"use strict";be();GLe=N.open,$Le=N.closed,qLe=N.side,YLe=N.align});var i8=c(()=>{"use strict"});var s8=c(()=>{"use strict"});var Lr=c(()=>{"use strict";e8();uf();t8();o8();n8();r8();i8();s8()});function ho(e){return ee(e.defaultTagName??"div",e,e)}var a8=c(()=>{"use strict";Ee()});var c8=c(()=>{"use strict";a8()});var mr=c(()=>{"use strict";sM();lM();Nr();GA();iR();iN();dN();fN();Tn();OD();FD();Ps();Ex();qD();bn();CO();RO();BR();MD();OO();Ai();VO();KO();rL();cL();yL();NL();BL();$L();$R();i6();rn();I9();L9();B9();Y9();c7();d7();u7();v7();Lr();c8();});var nc=Ct((j6e,l8)=>{"use strict";l8.exports=window.wp.compose});function fS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&eee(document)),e.__wpStyleRuntime}function JJ(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${mS}]`))if(o.getAttribute(mS)===t)return!0;return!1}function d8(e,t,o){if(!e.head)return;let n=fS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(JJ(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(mS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function eee(e){let t=fS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)d8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function tee(e,t){let o=fS();o.styles.set(e,t);for(let n of o.documents.keys())d8(n,e,t)}var mS,gS,p8=c(()=>{"use strict";mS="data-wp-hash";typeof process>"u",tee("8d3ad0fa8c","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8bc513d8c819a6f3__spinner{background-color:transparent;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:inline-block;height:var(--wpds-dimension-size-2xs,16px);opacity:1;overflow:visible;position:relative;width:var(--wpds-dimension-size-2xs,16px)}._18b112dcf48ad1fb__indicator{fill:transparent;stroke:currentColor;stroke-width:1.5;stroke-linecap:round;transform-origin:50% 50%;@media (forced-colors:active){stroke:CanvasText}animation:_27b4a74cc694fdcd__spinner-spin 1.4s linear infinite both}@keyframes _27b4a74cc694fdcd__spinner-spin{0%{transform:rotate(0deg)}to{transform:rotate(1turn)}}}}");gS={spinner:"_8bc513d8c819a6f3__spinner",indicator:"_18b112dcf48ad1fb__indicator","spinner-spin":"_27b4a74cc694fdcd__spinner-spin"}});var u8,hS,bS,m8=c(()=>{"use strict";Se();u8=a(De(),1);p8();hS=a(C(),1),bS=(0,u8.forwardRef)(function({className:t,color:o,style:n,...r},i){return(0,hS.jsx)("svg",{className:K(gS.spinner,t),style:o===void 0?n:{...n,color:o},viewBox:"0 0 24 24",xmlns:"http://www.w3.org/2000/svg",role:"presentation",focusable:"false",...r,ref:i,children:(0,hS.jsx)("path",{className:gS.indicator,d:"m 12 0 a 12 12 0 0 1 0 24"})})})});var xS=c(()=>{"use strict";m8()});function vS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nee(document)),e.__wpStyleRuntime}function oee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${yS}]`))if(o.getAttribute(yS)===t)return!0;return!1}function f8(e,t,o){if(!e.head)return;let n=vS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(oee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(yS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nee(e){let t=vS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)f8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ree(e,t){let o=vS();o.styles.set(e,t);for(let n of o.documents.keys())f8(n,e,t)}var yS,An,ry=c(()=>{"use strict";yS="data-wp-hash";typeof process>"u",ree("56597e4013",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._1b33e44880367f47__is-unstyled,._9c4494f15d7c2fd1__button{appearance:none;padding:0}._9c4494f15d7c2fd1__button{--wp-ui-button-font-weight:var(--wpds-typography-font-weight-emphasis,600);--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-strong,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand-strong,#fff);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-strong-disabled,#8b8b8b);--wp-ui-button-padding-block:var(--wpds-dimension-padding-xs,4px);--wp-ui-button-padding-inline:var(--wpds-dimension-padding-md,12px);--wp-ui-button-height:var(--wpds-dimension-size-lg,40px);--wp-ui-button-aspect-ratio:auto;--wp-ui-button-font-size:var(--wpds-typography-font-size-md,13px);--wp-ui-button-min-width:calc(4ch + var(--wp-ui-button-padding-inline)*2);--wp-ui-button-icon-margin:calc((var(--wpds-dimension-size-2xs, 16px) - var(--wpds-dimension-size-sm, 24px))/2);--wp-ui-button-border-color:var(--wp-ui-button-background-color);--wp-ui-button-border-color-active:var(--wp-ui-button-background-color-active);--wp-ui-button-border-color-disabled:var(--wp-ui-button-background-color-disabled);--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wp-ui-button-font-size);--_gcd-button-font-weight:var(--wp-ui-button-font-weight);align-items:center;aspect-ratio:var(--wp-ui-button-aspect-ratio);background-clip:border-box;background-color:var(--wp-ui-button-background-color);border-color:var(--wp-ui-button-border-color);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:1px;color:var(--wp-ui-button-foreground-color);display:inline-flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wp-ui-button-font-size);font-weight:var(--wp-ui-button-font-weight);gap:var(--wpds-dimension-gap-sm,8px);justify-content:center;line-height:var(--wpds-typography-line-height-sm,20px);max-width:100%;min-height:var(--wp-ui-button-height);min-width:var(--wp-ui-button-min-width);overflow-wrap:anywhere;padding-block:var(--wp-ui-button-padding-block);padding-inline:var(--wp-ui-button-padding-inline);position:relative;text-align:center;text-decoration:none;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}@media not (prefers-reduced-motion){transition:color .1s ease-out;*{transition:opacity .1s ease-out}}&[href]{cursor:pointer}[href]{color:inherit;text-decoration:inherit}&:not([data-disabled]):is(:hover,:active,:focus){background-color:var(--wp-ui-button-background-color-active);border-color:var(--wp-ui-button-border-color-active);color:var(--wp-ui-button-foreground-color-active)}&[data-disabled]:not(._0e4175020775cd0d__is-loading){background-color:var(--wp-ui-button-background-color-disabled);border-color:var(--wp-ui-button-border-color-disabled);color:var(--wp-ui-button-foreground-color-disabled);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText;color:GrayText}}}._69c086920836f4ec__is-small{--wp-ui-button-padding-block:0px;--wp-ui-button-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-button-height:var(--wpds-dimension-size-sm,24px)}._68f43ada43bd1757__icon{flex-shrink:0;margin:var(--wp-ui-button-icon-margin)}._004a7767d702d085__is-brand{&._5bd78ad3f3dd2f46__is-minimal,&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-brand-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-brand,var(--wp-admin-theme-color,#3858e9));--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 84%,#000));--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-brand-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal{--wp-ui-button-background-color:var(--wpds-color-background-interactive-brand-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-brand-weak-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 13%,#fff));--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-brand-weak-disabled,#0000)}}.c547d85e87174e1f__is-neutral{&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true],&._9b748346f174b159__is-solid{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-strong,#1e1e1e);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-strong-active,#2e2e2e);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-strong-disabled,#e5e5e5);--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral-strong,#f0f0f0);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-strong-active,#f0f0f0);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-strong-disabled,#8b8b8b)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]),&.df379c8522fef856__is-outline{--wp-ui-button-foreground-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);--wp-ui-button-foreground-color-active:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);--wp-ui-button-foreground-color-disabled:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}&.df379c8522fef856__is-outline{--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);--wp-ui-button-border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);--wp-ui-button-border-color-active:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c);--wp-ui-button-border-color-disabled:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb)}&._5bd78ad3f3dd2f46__is-minimal:not([aria-pressed=true]){--wp-ui-button-background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);--wp-ui-button-background-color-active:var(--wpds-color-background-interactive-neutral-weak-active,#ececec);--wp-ui-button-background-color-disabled:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000)}&._5bd78ad3f3dd2f46__is-minimal[aria-pressed=true]:not(._0e4175020775cd0d__is-loading){@media (forced-colors:active){background-color:Highlight;border-bottom-color:ButtonBorder;border-left-color:ButtonBorder;border-right-color:ButtonBorder;border-top-color:ButtonBorder;color:HighlightText;forced-color-adjust:none;outline-color:CanvasText;&[data-disabled]{background-color:GrayText;border-color:GrayText;color:Canvas}}}}._1b33e44880367f47__is-unstyled{background:none;border:none;min-width:unset}.a0af31f2ba898b87__is-compact{--wp-ui-button-height:var(--wpds-dimension-size-md,32px)}._0e4175020775cd0d__is-loading:not(._1b33e44880367f47__is-unstyled){color:transparent;&:not([data-disabled]):is(:hover,:active,:focus){color:transparent}@media (forced-colors:active){color:ButtonFace}>:not(._8379197ecc038a01__spinner){opacity:0}}}@layer compositions{._8379197ecc038a01__spinner{color:var(--wp-ui-button-foreground-color);height:var(--wp-ui-button-font-size);inset:0;margin:auto;pointer-events:none;position:absolute;width:var(--wp-ui-button-font-size);>*{stroke-width:2.75}@media (prefers-reduced-motion){>*{animation:none}}@media (forced-colors:active){>*{stroke:ButtonText}}}}}');An={button:"_9c4494f15d7c2fd1__button","is-unstyled":"_1b33e44880367f47__is-unstyled","is-loading":"_0e4175020775cd0d__is-loading","is-small":"_69c086920836f4ec__is-small",icon:"_68f43ada43bd1757__icon","is-brand":"_004a7767d702d085__is-brand","is-outline":"df379c8522fef856__is-outline","is-minimal":"_5bd78ad3f3dd2f46__is-minimal","is-neutral":"c547d85e87174e1f__is-neutral","is-solid":"_9b748346f174b159__is-solid","is-compact":"a0af31f2ba898b87__is-compact",spinner:"_8379197ecc038a01__spinner"}});function CS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&see(document)),e.__wpStyleRuntime}function iee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${wS}]`))if(o.getAttribute(wS)===t)return!0;return!1}function g8(e,t,o){if(!e.head)return;let n=CS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(iee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(wS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function see(e){let t=CS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)g8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function aee(e,t){let o=CS();o.styles.set(e,t);for(let n of o.documents.keys())g8(n,e,t)}var wS,ed,iy=c(()=>{"use strict";wS="data-wp-hash";typeof process>"u",aee("c13e206e92","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._0f52be5f1d4ce686__outset-ring--focus-within:focus-within,._8f922cee854f2408__outset-ring--focus-visible:focus-visible,.accedd6ae8fd878e__outset-ring--focus:focus{--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within,.c20f61b115485a7f__outset-ring--focus-except-active:focus{outline:none}._3ad2c88c126f2bdd__outset-ring--focus-within-except-active:focus-within:not(:has(:active)),.c20f61b115485a7f__outset-ring--focus-except-active:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}}}");ed={"outset-ring--focus":"accedd6ae8fd878e__outset-ring--focus","outset-ring--focus-visible":"_8f922cee854f2408__outset-ring--focus-visible","outset-ring--focus-within":"_0f52be5f1d4ce686__outset-ring--focus-within","outset-ring--focus-except-active":"c20f61b115485a7f__outset-ring--focus-except-active","outset-ring--focus-within-except-active":"_3ad2c88c126f2bdd__outset-ring--focus-within-except-active"}});import{speak as cee}from"@wordpress/a11y";var sy,h8,ay,b8,x8=c(()=>{"use strict";iR();Se();sy=a(De(),1),h8=a(Xe(),1);xS();ry();Ns();iy();Ds();ay=a(C(),1),b8=(0,sy.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,focusableWhenDisabled:i=!0,disabled:s,loading:l,loadingAnnouncement:d=(0,h8.__)("Loading"),children:p,...u},m){let g=K(gn.button,In["box-sizing"],ed["outset-ring--focus-except-active"],o!=="unstyled"&&An.button,An[`is-${t}`],An[`is-${o}`],An[`is-${n}`],l&&An["is-loading"],r);return(0,sy.useEffect)(()=>{l&&d&&cee(d)},[l,d]),(0,ay.jsxs)(rR,{ref:m,className:g,focusableWhenDisabled:i,disabled:s??l,...u,children:[p,l&&o!=="unstyled"&&(0,ay.jsx)(bS,{className:An.spinner})]})})});var y8,v8,w8,Qe,C8=c(()=>{"use strict";y8=a(De(),1),v8=a(ge(),1),w8=a(C(),1),Qe=(0,y8.forwardRef)(function({icon:t,size:o=24,style:n,...r},i){let s=t.props.style||n?{...t.props.style,...n}:void 0;return(0,w8.jsx)(v8.SVG,{ref:i,...t.props,...r,...s?{style:s}:{},width:o,height:o})})});var rc=c(()=>{"use strict";C8()});var R8,S8,zu,RS=c(()=>{"use strict";Se();R8=a(De(),1);rc();ry();S8=a(C(),1),zu=(0,R8.forwardRef)(function({className:t,icon:o,...n},r){return(0,S8.jsx)(Qe,{ref:r,icon:o,className:K(An.icon,t),size:24,...n})})});var Vr,SS=c(()=>{"use strict";x8();RS();zu.displayName="Button.Icon";Vr=Object.assign(b8,{Icon:zu})});function ES(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&dee(document)),e.__wpStyleRuntime}function lee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${_S}]`))if(o.getAttribute(_S)===t)return!0;return!1}function _8(e,t,o){if(!e.head)return;let n=ES(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(lee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(_S,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function dee(e){let t=ES();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)_8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function pee(e,t){let o=ES();o.styles.set(e,t);for(let n of o.documents.keys())_8(n,e,t)}var _S,E8,k8=c(()=>{"use strict";_S="data-wp-hash";typeof process>"u",pee("7caae29f9e",".e2c3cbe6ada7d785__visually-hidden{border:0;clip-path:inset(50%);height:1px;margin:-1px;overflow:hidden;overflow-wrap:normal;padding:0;position:absolute;width:1px;word-break:normal}");E8={"visually-hidden":"e2c3cbe6ada7d785__visually-hidden"}});var I8,es,P8=c(()=>{"use strict";mr();I8=a(De(),1);k8();es=(0,I8.forwardRef)(function({render:t,...o},n){return ho({render:t,ref:n,props:Je({className:E8["visually-hidden"]},o,{"data-visually-hidden":""})})})});var Uu=c(()=>{"use strict";P8()});function T8({"aria-describedby":e,"aria-keyshortcuts":t,shortcut:o}){let n=(0,ju.useId)(),r=o?n:void 0;return{descriptionId:r,targetProps:{"aria-describedby":[e,r].filter(Boolean).join(" ")||void 0,"aria-keyshortcuts":o?.ariaKeyShortcut??t}}}var ju,ly,cy,A8,M8,N8=c(()=>{"use strict";ju=a(De(),1),ly=a(Xe(),1);Uu();cy=a(C(),1);A8=(0,ju.forwardRef)(function({descriptionId:t,shortcut:o},n){return(0,cy.jsx)(es,{id:t,"aria-hidden":"true",render:(0,cy.jsx)("span",{ref:n}),children:(0,ly.sprintf)((0,ly.__)("Keyboard shortcut: %s"),o.label??o.ariaKeyShortcut)})}),M8=(0,ju.forwardRef)(function({className:t,shortcut:o},n){return(0,cy.jsx)("span",{ref:n,"aria-hidden":"true",className:t,dir:"ltr",children:o.displayShortcut})})});function D8(e,{Label:t,Description:o,validationMessage:n}){let[r,...i]=qn.Children.toArray(e),s=(0,qn.isValidElement)(r)&&r.type===t,l=i.filter(d=>(0,qn.isValidElement)(d)&&d.type===o);if(uee&&(!s||l.length!==i.length))throw new Error(n);return{descriptionIds:l.map(d=>d.props.id),hasLabel:s,labelId:s?r.props.id:void 0}}function kS(e,t,{"aria-describedby":o,"aria-label":n,"aria-labelledby":r}={}){let i=(0,qn.useId)(),s=(0,qn.useId)(),{descriptionIds:l,hasLabel:d,labelId:p}=D8(e,t),u=d?p??i:void 0,m=l.map((v,x)=>v??`${s}-${x}`),g=Array.from(new Set([...o?.split(/\s+/).filter(Boolean)??[],...m])).join(" "),h=0,{Label:b,Description:y,descriptionValidationToken:f}=t;return{contentChildren:qn.Children.map(e,v=>{if(!(0,qn.isValidElement)(v))return v;if(v.type===b)return v.props.id===u?v:(0,qn.cloneElement)(v,{id:u});if(v.type!==y)return v;let x=m[h++];return!f&&v.props.id===x?v:(0,qn.cloneElement)(v,{id:x,...f&&{validationToken:f}})}),resolvedLabelId:u,itemAriaProps:{"aria-describedby":g||void 0,"aria-label":n,"aria-labelledby":r??(n?void 0:u)}}}var qn,uee,O8=c(()=>{"use strict";qn=a(De(),1),uee=!1});var L8=c(()=>{"use strict";O8()});function PS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&fee(document)),e.__wpStyleRuntime}function mee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${IS}]`))if(o.getAttribute(IS)===t)return!0;return!1}function V8(e,t,o){if(!e.head)return;let n=PS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(mee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(IS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function fee(e){let t=PS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)V8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function gee(e,t){let o=PS();o.styles.set(e,t);for(let n of o.documents.keys())V8(n,e,t)}var IS,TS,F8=c(()=>{"use strict";IS="data-wp-hash";typeof process>"u",gee("f1111e65b4",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._071bdd99bfd7971d__text{--_gcd-heading-font-size:var(--_wp-ui-text-font-size);--_gcd-heading-font-weight:var(--_wp-ui-text-font-weight);--_gcd-p-font-size:var(--_wp-ui-text-font-size);--_gcd-p-line-height:var(--_wp-ui-text-line-height);text-wrap:pretty;font-family:var(--_wp-ui-text-font-family);font-size:var(--_wp-ui-text-font-size);font-weight:var(--_wp-ui-text-font-weight);line-height:var(--_wp-ui-text-line-height);margin:0}._044639169be0ddc8__heading-2xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-2xl,32px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-2xl,40px)}._6d09f119bc9d4082__heading-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._91d66fab1e491589__heading-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.fa45095e6c448022__heading-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}._8005563893523539__heading-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-heading,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-emphasis,600);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xs,11px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px);text-transform:uppercase}._304c298de3ee1214__body-xl{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-xl,20px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xl,32px)}._739e6a8e329f4d6a__body-lg{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-lg,15px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-md,24px)}._330441fcf3fa3e88__body-md{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-md,13px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-sm,20px)}.cf8040c939c453ff__body-sm{--_wp-ui-text-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_wp-ui-text-font-weight:var(--wpds-typography-font-weight-default,400);--_wp-ui-text-font-size:var(--wpds-typography-font-size-sm,12px);--_wp-ui-text-line-height:var(--wpds-typography-line-height-xs,16px)}}}');TS={text:"_071bdd99bfd7971d__text","heading-2xl":"_044639169be0ddc8__heading-2xl","heading-xl":"_6d09f119bc9d4082__heading-xl","heading-lg":"_91d66fab1e491589__heading-lg","heading-md":"fa45095e6c448022__heading-md","heading-sm":"_8005563893523539__heading-sm","body-xl":"_304c298de3ee1214__body-xl","body-lg":"_739e6a8e329f4d6a__body-lg","body-md":"_330441fcf3fa3e88__body-md","body-sm":"cf8040c939c453ff__body-sm"}});var H8,ts,B8=c(()=>{"use strict";mr();Se();H8=a(De(),1);F8();Ds();ts=(0,H8.forwardRef)(function({variant:t="body-md",render:o,className:n,...r},i){return ho({render:o,defaultTagName:"span",ref:i,props:Je(r,{className:K(TS.text,gn.heading,gn.p,TS[t],n)})})})});var td=c(()=>{"use strict";B8()});function od(e,t,o){return(0,z8.cloneElement)(e??t,{children:o})}var z8,AS=c(()=>{"use strict";z8=a(De(),1)});function NS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&bee(document)),e.__wpStyleRuntime}function hee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${MS}]`))if(o.getAttribute(MS)===t)return!0;return!1}function U8(e,t,o){if(!e.head)return;let n=NS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(hee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(MS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function bee(e){let t=NS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)U8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function xee(e,t){let o=NS();o.styles.set(e,t);for(let n of o.documents.keys())U8(n,e,t)}var MS,Et,pi=c(()=>{"use strict";MS="data-wp-hash";typeof process>"u",xee("f626eef57a",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._069972d5e326bada__dropdown-motion,._66136bf671f00b1f__dropdown-motion--fade-only{--wp-ui-dropdown-slide-distance:4px;--wp-ui-dropdown-slide-duration:var(--wpds-motion-duration-md,200ms);--wp-ui-dropdown-slide-easing:var(--wpds-motion-easing-expressive,cubic-bezier(0.25,0,0,1));--wp-ui-dropdown-fade-duration:var(--wpds-motion-duration-sm,100ms);--wp-ui-dropdown-fade-easing:linear;@media not (prefers-reduced-motion){transition-duration:var(--wp-ui-dropdown-slide-duration),var(--wp-ui-dropdown-fade-duration);transition-property:transform,opacity;transition-timing-function:var(--wp-ui-dropdown-slide-easing),var(--wp-ui-dropdown-fade-easing);will-change:transform,opacity}opacity:1;&[data-instant]{transition:none}&[data-ending-style],&[data-starting-style]{opacity:0}}._069972d5e326bada__dropdown-motion{transform:translate(0);&[data-side=bottom][data-ending-style],&[data-side=bottom][data-starting-style]{transform:translateY(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=top][data-ending-style],&[data-side=top][data-starting-style]{transform:translateY(var(--wp-ui-dropdown-slide-distance))}&[data-side=left][data-ending-style],&[data-side=left][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=right][data-ending-style],&[data-side=right][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&[data-side=inline-start][data-ending-style],&[data-side=inline-start][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}&[data-side=inline-end][data-ending-style],&[data-side=inline-end][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-start][data-ending-style],&:dir(rtl)[data-side=inline-start][data-starting-style]{transform:translateX(calc(var(--wp-ui-dropdown-slide-distance)*-1))}&:dir(rtl)[data-side=inline-end][data-ending-style],&:dir(rtl)[data-side=inline-end][data-starting-style]{transform:translateX(var(--wp-ui-dropdown-slide-distance))}}}}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{.e917243bda44e28a__popup{--wp-ui-popup-padding:var(--wpds-dimension-padding-xs,4px);--_wp-ui-popup-item-text-line-height:var(--wpds-typography-line-height-xs,16px);background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-md,0 2px 3px #0000000d,0 4px 5px #0000000a,0 12px 12px #00000008,0 16px 16px #00000005);display:grid;grid-template-areas:"header" "status" "main";grid-template-rows:auto auto minmax(0,1fr);max-height:min(var(--available-height),480px,60dvh);max-width:min(var(--available-width),var(--_wp-ui-item-popup-max-width,var(--available-width)));min-width:var(--anchor-width)}.a9e76ec65e0ccfa3__is-width-anchor{width:var(--anchor-width)}._38ba4006800e9bff__is-width-content,.a9e76ec65e0ccfa3__is-width-anchor,.e0197581d7333713__is-width-available{--_wp-ui-item-popup-max-width:var(--available-width)}._38ba4006800e9bff__is-width-content{width:auto}._327e8c24c899a760__is-width-sm{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-sm,320px)}._1abe06e09e09860c__is-width-md{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-md,400px)}._06ee41ecb2671172__is-width-lg{--_wp-ui-item-popup-max-width:var(--wpds-dimension-surface-width-lg,560px)}._92b785a402a0adf6__fixed-width-presets._06ee41ecb2671172__is-width-lg,._92b785a402a0adf6__fixed-width-presets._1abe06e09e09860c__is-width-md,._92b785a402a0adf6__fixed-width-presets._327e8c24c899a760__is-width-sm{width:min(var(--available-width),var(--_wp-ui-item-popup-max-width))}.e0197581d7333713__is-width-available{width:var(--available-width)}.f3219b25eca4b1b5__is-align-item-with-trigger[data-side=none] .e917243bda44e28a__popup{max-height:none}._5b76e82d460f52ae__list-chrome{--_wp-ui-popup-selection-offset:0px;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px)}._5b76e82d460f52ae__list-chrome:has(._37e006ad6970ba81__item-icon){--_wp-ui-popup-selection-offset:calc(var(--wpds-dimension-size-2xs, 16px) + var(--wpds-dimension-gap-xs, 4px) - var(--wpds-dimension-padding-xs, 4px))}._73e7d476cc3bc0b9__list{display:grid;grid-template-areas:"scrollable" "footer";grid-template-rows:minmax(0,1fr) auto}.f6b66b03322f1ee1__list-scroller{overflow-block:auto;overscroll-behavior:contain;scroll-padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:not(:empty){padding-block:var(--wp-ui-popup-padding)}.f6b66b03322f1ee1__list-scroller:has(._02107fe2758a66a4__group-label){scroll-padding-block-start:calc(var(--wpds-dimension-size-sm, 24px) + var(--wp-ui-popup-padding, 0px))}._50f8c7ab241bd882__list-scrollable-container{grid-area:scrollable}._627648031bbfdf7b__list-footer{grid-area:footer;padding-block:var(--wp-ui-popup-padding)}._50f8c7ab241bd882__list-scrollable-container:not(:empty)+._627648031bbfdf7b__list-footer{border-block-start:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._18afc2fa990a5f5c__group:not(:first-child){margin-block-start:var(--wpds-dimension-gap-sm,8px)}._02107fe2758a66a4__group-label{align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;min-height:var(--wpds-dimension-size-sm,24px);padding-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));padding-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}.f6b66b03322f1ee1__list-scroller ._02107fe2758a66a4__group-label{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);inset-block-start:calc(var(--wp-ui-popup-padding, 0px)*-1);position:sticky;z-index:1}._79bcb3c92ca6fa7d__separator{background-color:var(--wpds-color-stroke-surface-neutral-weak,#f0f0f0);height:var(--wpds-border-width-xs,1px);margin-block:var(--wpds-dimension-gap-xs,4px);margin-inline-end:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px));margin-inline-start:calc(var(--wp-ui-popup-padding) + var(--wpds-dimension-padding-sm, 8px) + var(--_wp-ui-popup-selection-offset))}@media (forced-colors:active){._79bcb3c92ca6fa7d__separator{background-color:CanvasText}}._2cbce1c5b5adb1e9__item-layout{--wp-ui-popup-item-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:var(--wpds-dimension-padding-xs,4px);align-items:center;border-radius:var(--wpds-border-radius-sm,2px);display:flex;gap:var(--wpds-dimension-gap-xs,4px);justify-content:flex-start;line-height:var(--_wp-ui-popup-item-text-line-height);margin-inline:var(--wp-ui-popup-padding);min-height:var(--wp-ui-popup-item-height);min-width:0;overflow-wrap:anywhere;padding-block:var(--wp-ui-popup-item-padding-block);padding-inline:var(--wp-ui-popup-item-padding-inline)}._2cbce1c5b5adb1e9__item-layout:has(>._37e006ad6970ba81__item-icon){align-content:center;align-items:start;display:grid;grid-template-columns:auto minmax(0,1fr);padding-inline-start:calc(var(--wp-ui-popup-item-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}._1dd78cbede6e35cd__item{user-select:none}._1dd78cbede6e35cd__item:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}._1dd78cbede6e35cd__item._2daa1b8a04feffd0__is-size-small{--wp-ui-popup-item-height:var(--wpds-dimension-size-sm,24px);--wp-ui-popup-item-padding-inline:var(--wpds-dimension-padding-sm,8px);--wp-ui-popup-item-padding-block:2px}._1dd78cbede6e35cd__item:not([data-selected]) .ae3474ebab641a04__item-indicator-icon{opacity:0}._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:var(--wpds-color-background-interactive-brand-strong-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 93%,#000));color:var(--wpds-color-foreground-interactive-brand-strong-active,#fff);outline:none}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]){background-color:Highlight;color:HighlightText;forced-color-adjust:none}}._1dd78cbede6e35cd__item[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}._1dd78cbede6e35cd__item[data-disabled]:focus-visible{--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:0}@media (forced-colors:active){._1dd78cbede6e35cd__item[data-disabled]{color:GrayText}}._37e006ad6970ba81__item-icon{align-items:center;display:flex;height:var(--_wp-ui-popup-item-text-line-height);justify-content:center;pointer-events:none;width:var(--wpds-dimension-size-2xs,16px)}.ae3474ebab641a04__item-indicator-icon{flex-shrink:0}.aeb976f46feda2c9__item-content{align-items:center;display:flex;gap:var(--wpds-dimension-gap-xs,4px);min-width:0}.b1b7303021a6b12b__item-text{display:flex;flex-direction:column;min-width:0;row-gap:var(--wpds-dimension-gap-xs,4px)}._48db068fa209168b__item-label{--_gcd-heading-color:currentColor;min-width:0}._3896dba36e8bf6f6__item-description{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e)}._1dd78cbede6e35cd__item[data-disabled] ._3896dba36e8bf6f6__item-description,._1dd78cbede6e35cd__item[data-highlighted]:not([data-disabled]) ._3896dba36e8bf6f6__item-description{--_gcd-heading-color:currentColor;color:inherit}.d4cb1f31e4f8c202__loading-indicator{color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px)}.c1b9c01364ebfd4d__status:has(.d4cb1f31e4f8c202__loading-indicator){padding-block:var(--wp-ui-popup-padding)}:where(.e917243bda44e28a__popup) ._5b76e82d460f52ae__list-chrome,:where(.e917243bda44e28a__popup) .fb643bfb5fbbf8f1__empty:not(:empty){grid-area:main}:where(.e917243bda44e28a__popup) .c1b9c01364ebfd4d__status{grid-area:status}.c1b9c01364ebfd4d__status:not(:empty):not(:has([data-visually-hidden],.d4cb1f31e4f8c202__loading-indicator)),.fb643bfb5fbbf8f1__empty:not(:empty){--wp-ui-popup-empty-min-height:var(--wpds-dimension-size-md,32px);--wp-ui-popup-empty-padding-inline:var(--wpds-dimension-padding-md,12px);align-items:center;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);line-height:var(--wpds-typography-line-height-sm,20px);min-height:var(--wp-ui-popup-empty-min-height);padding-inline:var(--wp-ui-popup-empty-padding-inline)}}@layer compositions{._3896dba36e8bf6f6__item-description,._48db068fa209168b__item-label{--_gcd-p-line-height:var(--_wp-ui-popup-item-text-line-height);line-height:var(--_wp-ui-popup-item-text-line-height)}.deaa5468b0962ef5__loading-spinner{height:var(--wpds-dimension-size-3xs,12px);width:var(--wpds-dimension-size-3xs,12px)}}}');Et={popup:"e917243bda44e28a__popup _069972d5e326bada__dropdown-motion","is-width-anchor":"a9e76ec65e0ccfa3__is-width-anchor","is-width-content":"_38ba4006800e9bff__is-width-content","is-width-available":"e0197581d7333713__is-width-available","is-width-sm":"_327e8c24c899a760__is-width-sm","is-width-md":"_1abe06e09e09860c__is-width-md","is-width-lg":"_06ee41ecb2671172__is-width-lg","fixed-width-presets":"_92b785a402a0adf6__fixed-width-presets","is-align-item-with-trigger":"f3219b25eca4b1b5__is-align-item-with-trigger","list-chrome":"_5b76e82d460f52ae__list-chrome","item-icon":"_37e006ad6970ba81__item-icon",list:"_73e7d476cc3bc0b9__list _5b76e82d460f52ae__list-chrome","list-scroller":"f6b66b03322f1ee1__list-scroller","group-label":"_02107fe2758a66a4__group-label","list-scrollable-container":"_50f8c7ab241bd882__list-scrollable-container f6b66b03322f1ee1__list-scroller","list-footer":"_627648031bbfdf7b__list-footer",group:"_18afc2fa990a5f5c__group",separator:"_79bcb3c92ca6fa7d__separator","item-layout":"_2cbce1c5b5adb1e9__item-layout",item:"_1dd78cbede6e35cd__item _2cbce1c5b5adb1e9__item-layout","is-size-small":"_2daa1b8a04feffd0__is-size-small","item-indicator-icon":"ae3474ebab641a04__item-indicator-icon","item-content":"aeb976f46feda2c9__item-content","item-text":"b1b7303021a6b12b__item-text","item-label":"_48db068fa209168b__item-label","item-description":"_3896dba36e8bf6f6__item-description","loading-indicator":"d4cb1f31e4f8c202__loading-indicator _2cbce1c5b5adb1e9__item-layout",status:"c1b9c01364ebfd4d__status",empty:"fb643bfb5fbbf8f1__empty","loading-spinner":"deaa5468b0962ef5__loading-spinner"}});function j8(e="anchor"){switch(e){case"available":return Et["is-width-available"];case"content":return Et["is-width-content"];case"lg":return Et["is-width-lg"];case"md":return Et["is-width-md"];case"sm":return Et["is-width-sm"];case"anchor":return Et["is-width-anchor"];default:return!1}}var W8=c(()=>{"use strict";pi()});function OS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&vee(document)),e.__wpStyleRuntime}function yee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${DS}]`))if(o.getAttribute(DS)===t)return!0;return!1}function G8(e,t,o){if(!e.head)return;let n=OS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(yee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(DS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function vee(e){let t=OS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)G8(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function wee(e,t){let o=OS();o.styles.set(e,t);for(let n of o.documents.keys())G8(n,e,t)}var DS,LS,$8=c(()=>{"use strict";DS="data-wp-hash";typeof process>"u",wee("40df669685","._9e7887c25dedb459__slot{inset:0;isolation:isolate;pointer-events:none;position:fixed;z-index:1000000003}@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e7887c25dedb459__slot>*{pointer-events:auto}}}");LS={slot:"_9e7887c25dedb459__slot"}});function Cee(){return typeof document>"u"?null:document}function Ree(){let e;try{e=window.top?.wp}catch{}let t=e??window.wp;return typeof t?.components=="object"&&t.components!==null}function VS(e){return e.setAttribute("aria-hidden","false"),e}function See(e){let t=e.createElement("div");return t.setAttribute(q8,""),LS.slot&&t.classList.add(LS.slot),e.body.appendChild(t),t}function dy(){if(typeof window>"u"||!Ree()&&window.__wpUiCompatOverlaySlotEnabled!==!0)return;let e=Cee();if(!e||!e.body)return;if(ui&&ui.ownerDocument===e&&ui.isConnected)return VS(ui);let t=e.querySelector(`[${q8}]`);return t instanceof HTMLDivElement?(ui=VS(t),ui):(ui?.isConnected&&ui.remove(),ui=VS(See(e)),ui)}var q8,ui,FS=c(()=>{"use strict";$8();q8="data-wp-compat-overlay-slot";ui=null});var Y8,K8=c(()=>{"use strict";Y8={align:"start",sideOffset:8,collisionPadding:12}});function py({children:e}){return(0,Z8.jsx)(_x,{direction:(0,X8.isRTL)()?"rtl":"ltr",children:e})}var X8,Z8,HS=c(()=>{"use strict";Ex();X8=a(Xe(),1),Z8=a(C(),1)});function Q8({actionsRef:e,defaultOpen:t,onOpenChange:o,open:n}){let r=(0,nd.useRef)(null),i=e??r,[s,l]=(0,nd.useState)(t??!1),d=n??s;return(0,nd.useEffect)(()=>{if(!d)return;function p(){document.hasFocus()&&i.current?.close()}return window.addEventListener("blur",p),()=>window.removeEventListener("blur",p)},[d,i]),{actionsRef:i,onOpenChange(p,u){o?.(p,u),u.isCanceled||l(p)}}}var nd,J8=c(()=>{"use strict";nd=a(De(),1)});var e3,t3,o3,n3=c(()=>{"use strict";Lr();e3=a(De(),1);FS();t3=a(C(),1),o3=(0,e3.forwardRef)(function({container:t,...o},n){return(0,t3.jsx)(to.Portal,{container:t===void 0?dy():t,...o,ref:n})})});function zS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Eee(document)),e.__wpStyleRuntime}function _ee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${BS}]`))if(o.getAttribute(BS)===t)return!0;return!1}function r3(e,t,o){if(!e.head)return;let n=zS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(_ee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(BS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Eee(e){let t=zS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)r3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function kee(e,t){let o=zS();o.styles.set(e,t);for(let n of o.documents.keys())r3(n,e,t)}var BS,uy,US=c(()=>{"use strict";BS="data-wp-hash";typeof process>"u",kee("88d71adb32",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.fc53d1fc32e5ed51__positioner{z-index:var(--wp-ui-tooltip-z-index,initial)}._93083e29ed74d1c6__popup{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb);border-radius:var(--wpds-border-radius-md,4px);box-shadow:var(--wpds-shadow-outer-sm,0 1px 2px #0000000d,0 2px 3px #0000000a,0 6px 6px #00000008,0 8px 8px #00000005);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:1.4;max-width:min(var(--available-width),var(--wpds-dimension-surface-width-xs,240px));overflow-wrap:anywhere;padding:var(--wpds-dimension-padding-xs,4px) var(--wpds-dimension-padding-sm,8px)}}}');uy={positioner:"fc53d1fc32e5ed51__positioner",popup:"_93083e29ed74d1c6__popup"}});var i3,s3,a3,c3=c(()=>{"use strict";Se();Lr();i3=a(De(),1);Ns();US();s3=a(C(),1),a3=(0,i3.forwardRef)(function({align:t="center",className:o,side:n="top",sideOffset:r=4,...i},s){return(0,s3.jsx)(to.Positioner,{ref:s,align:t,side:n,sideOffset:r,...i,className:K(In["box-sizing"],uy.positioner,o)})})});var l3,my,jS,d3=c(()=>{"use strict";Se();Lr();l3=a(De(),1);n3();c3();AS();US();my=a(C(),1),jS=(0,l3.forwardRef)(function({portal:t,positioner:o,children:n,className:r,...i},s){let l=(0,my.jsx)(to.Popup,{ref:s,className:K(uy.popup,r),...i,children:n}),d=od(o,(0,my.jsx)(a3,{}),l);return od(t,(0,my.jsx)(o3,{}),d)})});var p3,u3,WS,m3=c(()=>{"use strict";Lr();p3=a(De(),1),u3=a(C(),1),WS=(0,p3.forwardRef)(function(t,o){return(0,u3.jsx)(to.Trigger,{ref:o,...t})})});function $S(e){return(0,GS.jsx)(py,{children:(0,GS.jsx)(to.Root,{...e})})}var GS,f3=c(()=>{"use strict";Lr();HS();GS=a(C(),1)});var g3=c(()=>{"use strict";d3();m3();f3()});function YS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Tee(document)),e.__wpStyleRuntime}function Pee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${qS}]`))if(o.getAttribute(qS)===t)return!0;return!1}function h3(e,t,o){if(!e.head)return;let n=YS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Pee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(qS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Tee(e){let t=YS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)h3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Aee(e,t){let o=YS();o.styles.set(e,t);for(let n of o.documents.keys())h3(n,e,t)}var qS,ic,b3=c(()=>{"use strict";qS="data-wp-hash";typeof process>"u",Aee("b08e4e3579",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.f233c71062da2d4b__link{--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);border-radius:var(--wpds-border-radius-sm,2px);text-decoration-color:currentColor;text-decoration-thickness:from-font;text-underline-offset:.2em}._63f817a29c62eed5__link-with-icon{text-decoration-line:none}._325695206edbc0cf__link-contents{text-decoration:inherit;text-decoration-line:underline}._5f85b6ffad7c2898__is-brand,._5f85b6ffad7c2898__is-brand:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9));color:var(--wpds-color-foreground-interactive-brand,var(--wp-admin-theme-color,#3858e9))}._5f85b6ffad7c2898__is-brand:active,._5f85b6ffad7c2898__is-brand:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000));color:var(--wpds-color-foreground-interactive-brand-active,color-mix(in oklch,var(--wp-admin-theme-color,#3858e9) 52%,#000))}._796281d0f2998cbb__is-neutral,._796281d0f2998cbb__is-neutral:visited{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e)}._796281d0f2998cbb__is-neutral:active,._796281d0f2998cbb__is-neutral:hover{--_gcd-a-color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e);color:var(--wpds-color-foreground-interactive-neutral-active,#1e1e1e)}._94740fbc2ea34e73__is-unstyled{--_gcd-a-border-radius:0;--_gcd-a-color:inherit;color:inherit;text-decoration:none}.d81983a57c9e023a__link-icon{font-weight:var(--wpds-typography-font-weight-default,400);line-height:1;margin-inline-start:var(--wpds-dimension-padding-xs,4px);text-decoration:none}.d81983a57c9e023a__link-icon:after{content:"\\2060\\2197"}.d81983a57c9e023a__link-icon:dir(rtl):after{content:"\\2060\\2196"}}}');ic={link:"f233c71062da2d4b__link","link-with-icon":"_63f817a29c62eed5__link-with-icon","link-contents":"_325695206edbc0cf__link-contents","is-brand":"_5f85b6ffad7c2898__is-brand","is-neutral":"_796281d0f2998cbb__is-neutral","is-unstyled":"_94740fbc2ea34e73__is-unstyled","link-icon":"d81983a57c9e023a__link-icon"}});var x3,y3,sc,rd,v3=c(()=>{"use strict";mr();Se();x3=a(De(),1),y3=a(Xe(),1);Ns();iy();b3();Ds();sc=a(C(),1),rd=(0,x3.forwardRef)(function({children:t,variant:o="default",tone:n="brand",openInNewTab:r=!1,target:i,render:s,className:l,...d},p){let u=r||/^_blank$/i.test(i??"");return ho({render:s,defaultTagName:"a",ref:p,props:Je(d,{className:K(gn.a,In["box-sizing"],ed["outset-ring--focus-except-active"],o!=="unstyled"&&ic.link,o!=="unstyled"&&u&&ic["link-with-icon"],o!=="unstyled"&&ic[`is-${n}`],o==="unstyled"&&ic["is-unstyled"],l),target:i??(r?"_blank":void 0),children:(0,sc.jsxs)(sc.Fragment,{children:[u&&o!=="unstyled"?(0,sc.jsx)("span",{className:ic["link-contents"],children:t}):t,u&&(0,sc.jsx)("span",{className:ic["link-icon"],role:"img","aria-label":(0,y3.__)("(opens in a new tab)")})]})})})})});var KS=c(()=>{"use strict";v3()});function ZS(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Nee(document)),e.__wpStyleRuntime}function Mee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${XS}]`))if(o.getAttribute(XS)===t)return!0;return!1}function w3(e,t,o){if(!e.head)return;let n=ZS(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Mee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(XS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Nee(e){let t=ZS();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)w3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Dee(e,t){let o=ZS();o.styles.set(e,t);for(let n of o.documents.keys())w3(n,e,t)}var XS,C3,R3=c(()=>{"use strict";XS="data-wp-hash";typeof process>"u",Dee("67591fa198","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._8e8e79c1a2eec43b__stack{display:flex}}}");C3={stack:"_8e8e79c1a2eec43b__stack"}});var S3,Oee,os,_3=c(()=>{"use strict";mr();S3=a(De(),1);R3();Oee={xs:"var(--wpds-dimension-gap-xs, 4px)",sm:"var(--wpds-dimension-gap-sm, 8px)",md:"var(--wpds-dimension-gap-md, 12px)",lg:"var(--wpds-dimension-gap-lg, 16px)",xl:"var(--wpds-dimension-gap-xl, 24px)","2xl":"var(--wpds-dimension-gap-2xl, 32px)","3xl":"var(--wpds-dimension-gap-3xl, 40px)"},os=(0,S3.forwardRef)(function({direction:t,gap:o,align:n,justify:r,wrap:i,render:s,...l},d){let p={gap:o&&Oee[o],alignItems:n,justifyContent:r,flexDirection:t,flexWrap:i};return ho({render:s,ref:d,props:Je(l,{style:p,className:C3.stack})})})});var QS=c(()=>{"use strict";_3()});function e_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Vee(document)),e.__wpStyleRuntime}function Lee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${JS}]`))if(o.getAttribute(JS)===t)return!0;return!1}function E3(e,t,o){if(!e.head)return;let n=e_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Lee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(JS,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Vee(e){let t=e_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)E3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Fee(e,t){let o=e_();o.styles.set(e,t);for(let n of o.documents.keys())E3(n,e,t)}var JS,t_,k3=c(()=>{"use strict";JS="data-wp-hash";typeof process>"u",Fee("2a111665b3","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._7f5dbf30e44a43dd__icon-button{--wp-ui-button-aspect-ratio:1;--wp-ui-button-padding-inline:0px;--wp-ui-button-min-width:unset}._1b3c0d159ecbf3d5__icon{margin:-1px}}}");t_={"icon-button":"_7f5dbf30e44a43dd__icon-button",icon:"_1b3c0d159ecbf3d5__icon"}});var I3,fr,mt,P3=c(()=>{"use strict";Se();I3=a(De(),1);SS();rc();g3();N8();k3();fr=a(C(),1),mt=(0,I3.forwardRef)(function({label:t,className:o,children:n,disabled:r,focusableWhenDisabled:i=!0,icon:s,size:l,shortcut:d,positioner:p,"aria-describedby":u,"aria-keyshortcuts":m,...g},h){let b=K(t_["icon-button"],o),{descriptionId:y,targetProps:f}=T8({"aria-describedby":u,"aria-keyshortcuts":m,shortcut:d});return(0,fr.jsxs)($S,{children:[(0,fr.jsxs)(WS,{ref:h,...f,disabled:r&&!i,render:(0,fr.jsx)(Vr,{...g,size:l,"aria-label":t,disabled:r,focusableWhenDisabled:i}),className:b,children:[(0,fr.jsx)(Qe,{icon:s,size:24,className:t_.icon}),d&&y&&(0,fr.jsx)(A8,{descriptionId:y,shortcut:d})]}),(0,fr.jsxs)(jS,{positioner:p,children:[t,d&&(0,fr.jsxs)(fr.Fragment,{children:[" ",(0,fr.jsx)(M8,{shortcut:d})]})]})]})})});var T3=c(()=>{"use strict";P3()});function n_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Bee(document)),e.__wpStyleRuntime}function Hee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${o_}]`))if(o.getAttribute(o_)===t)return!0;return!1}function A3(e,t,o){if(!e.head)return;let n=n_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Hee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(o_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Bee(e){let t=n_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)A3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function zee(e,t){let o=n_();o.styles.set(e,t);for(let n of o.documents.keys())A3(n,e,t)}var o_,M3,N3=c(()=>{"use strict";o_="data-wp-hash";typeof process>"u",zee("3eccb80605","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer compositions{._536f317cc24e88ad__button-link{--_gcd-a-color:var(--wp-ui-button-foreground-color);--_gcd-a-border-radius:var(--wpds-border-radius-sm,2px);&:visited{--_gcd-a-color:var(--wp-ui-button-foreground-color)}&:is(:hover,:active,:focus){--_gcd-a-color:var(--wp-ui-button-foreground-color-active)}}}}");M3={"button-link":"_536f317cc24e88ad__button-link"}});var D3,O3,L3,V3=c(()=>{"use strict";Se();D3=a(De(),1);KS();ry();N3();O3=a(C(),1),L3=(0,D3.forwardRef)(function({tone:t="brand",variant:o="solid",size:n="default",className:r,children:i,...s},l){return(0,O3.jsx)(rd,{ref:l,variant:"unstyled",className:K(M3["button-link"],o!=="unstyled"&&An.button,An[`is-${t}`],An[`is-${o}`],An[`is-${n}`],r),...s,children:i})})});var F3,H3,r_,B3=c(()=>{"use strict";F3=a(De(),1);RS();H3=a(C(),1),r_=(0,F3.forwardRef)(function(t,o){return(0,H3.jsx)(zu,{ref:o,...t})})});var Q7e,z3=c(()=>{"use strict";V3();B3();r_.displayName="ButtonLink.Icon";Q7e=Object.assign(L3,{Icon:r_})});function s_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&jee(document)),e.__wpStyleRuntime}function Uee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${i_}]`))if(o.getAttribute(i_)===t)return!0;return!1}function U3(e,t,o){if(!e.head)return;let n=s_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Uee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(i_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function jee(e){let t=s_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)U3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Wee(e,t){let o=s_();o.styles.set(e,t);for(let n of o.documents.keys())U3(n,e,t)}var i_,id,j3=c(()=>{"use strict";i_="data-wp-hash";typeof process>"u",Wee("f22ad6b671",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{.cc32ee855407763a__badge{border-radius:var(--wpds-border-radius-lg,8px);display:inline-block;padding-block:var(--wpds-dimension-padding-xs,4px);padding-inline:var(--wpds-dimension-padding-sm,8px)}.ed06a5f1a8f3b304__label{display:inline-block;max-width:100%;overflow:inherit;text-overflow:inherit;vertical-align:top}._57195bd69ac0e611__infotip-trigger{--_gcd-button-font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);--_gcd-button-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-button-font-weight:var(--wpds-typography-font-weight-default,400);align-items:center;border:0;cursor:var(--wpds-cursor-control,pointer);display:inline-flex;gap:var(--wpds-dimension-gap-xs,4px);text-align:start;vertical-align:middle}._57195bd69ac0e611__infotip-trigger:focus{outline:none}._57195bd69ac0e611__infotip-trigger:focus:not(:active){--_gcd-a-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));--_gcd-div-outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px)) solid var(--focus-color,var(--wpds-color-stroke-focus,var(--wp-admin-theme-color,#3858e9)));outline-offset:var(--wpds-border-width-focus,var(--wp-admin-border-width-focus,2px))}.b5822348969f4d7c__infotip-icon{flex-shrink:0;margin-inline-end:-3px}._476d8ec5dce677cc__is-high-intent{background-color:var(--wpds-color-background-surface-error,#fae4e0);color:var(--wpds-color-foreground-content-error,#470000)}.f6f2404c5958188b__is-medium-intent{background-color:var(--wpds-color-background-surface-warning,#fde5bd);color:var(--wpds-color-foreground-content-warning,#2e1900)}._142a83c58abec5f2__is-low-intent{background-color:var(--wpds-color-background-surface-caution,#fde893);color:var(--wpds-color-foreground-content-caution,#281d00)}._97985fc2c72e206d__is-stable-intent{background-color:var(--wpds-color-background-surface-success,#c0f8c9);color:var(--wpds-color-foreground-content-success,#002900)}.f624c8f6cf42df5f__is-informational-intent{background-color:var(--wpds-color-background-surface-info,#ddebfa);color:var(--wpds-color-foreground-content-info,#001b4f)}._355d93846e6569e9__is-draft-intent{background-color:var(--wpds-color-background-surface-neutral-weak,#f3f3f3);border:var(--wpds-border-width-xs,1px) dashed var(--wpds-color-stroke-surface-neutral,#dbdbdb)}._24370d4363e9258f__is-none-intent,._355d93846e6569e9__is-draft-intent{color:var(--wpds-color-foreground-content-neutral,#1e1e1e);padding-block:calc(var(--wpds-dimension-padding-xs, 4px) - var(--wpds-border-width-xs, 1px));padding-inline:calc(var(--wpds-dimension-padding-sm, 8px) - var(--wpds-border-width-xs, 1px))}._24370d4363e9258f__is-none-intent{background-color:var(--wpds-color-background-surface-neutral-strong,#fff);border:var(--wpds-border-width-xs,1px) solid var(--wpds-color-stroke-surface-neutral,#dbdbdb)}}}');id={badge:"cc32ee855407763a__badge",label:"ed06a5f1a8f3b304__label","infotip-trigger":"_57195bd69ac0e611__infotip-trigger","infotip-icon":"b5822348969f4d7c__infotip-icon","is-high-intent":"_476d8ec5dce677cc__is-high-intent","is-medium-intent":"f6f2404c5958188b__is-medium-intent","is-low-intent":"_142a83c58abec5f2__is-low-intent","is-stable-intent":"_97985fc2c72e206d__is-stable-intent","is-informational-intent":"f624c8f6cf42df5f__is-informational-intent","is-draft-intent":"_355d93846e6569e9__is-draft-intent","is-none-intent":"_24370d4363e9258f__is-none-intent"}});var W3,ac,a_,G3=c(()=>{"use strict";Se();W3=a(De(),1);lt();j3();td();rc();Ds();ac=a(C(),1),a_=(0,W3.forwardRef)(function({intent:t="none",className:o,children:n,infotip:r,render:i,...s},l){let d=(0,ac.jsxs)(ts,{ref:l,className:K(id.badge,id[`is-${t}-intent`],o),...s,render:r?(0,ac.jsx)(r.popover.Trigger,{className:K(id["infotip-trigger"],gn.button),openOnHover:!0,delay:200,closeDelay:200,render:i}):i,variant:"body-sm",children:[(0,ac.jsx)("span",{className:id.label,children:n}),r&&(0,ac.jsx)(Qe,{icon:$p,size:16,"aria-hidden":"true",className:id["infotip-icon"]})]});return r?(0,ac.jsxs)(r.popover.Root,{children:[d,r.popup]}):d})});var $3=c(()=>{"use strict";G3()});var q3=c(()=>{"use strict"});function l_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&$ee(document)),e.__wpStyleRuntime}function Gee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${c_}]`))if(o.getAttribute(c_)===t)return!0;return!1}function Y3(e,t,o){if(!e.head)return;let n=l_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Gee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(c_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function $ee(e){let t=l_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)Y3(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function qee(e,t){let o=l_();o.styles.set(e,t);for(let n of o.documents.keys())Y3(n,e,t)}var c_,mi,d_=c(()=>{"use strict";c_="data-wp-hash";typeof process>"u",qee("c662235987",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._48fbc68a74243871__input-layout{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-md,12px);background-color:var(--wpds-color-background-interactive-neutral,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral,#8b8b8b);border-radius:var(--wpds-border-radius-sm,2px);border-style:solid;border-width:var(--wpds-border-width-xs,1px);color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-md,13px);height:var(--wpds-dimension-size-lg,40px);line-height:1;&._98fe6d5d229e3fc6__is-size-compact{height:var(--wpds-dimension-size-md,32px)}&._7ec63ef80f382b5f__is-size-small,&._98fe6d5d229e3fc6__is-size-compact{--wp-ui-input-layout-padding-inline:var(--wpds-dimension-padding-sm,8px)}&._7ec63ef80f382b5f__is-size-small{height:var(--wpds-dimension-size-sm,24px)}&._6c811b09944e3510__is-disabled,&:has([data-can-disable-input-layout][data-disabled]){color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b);@media (forced-colors:active){color:GrayText}&:not(._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-disabled,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-disabled,#dbdbdb);@media (forced-colors:active){border-bottom-color:GrayText;border-left-color:GrayText;border-right-color:GrayText;border-top-color:GrayText}}}&._1785ce7f2f759411__is-borderless{background-color:var(--wpds-color-background-interactive-neutral-weak,#0000);border-color:transparent}&:has(._1e94181ceea6b87d__input-layout-slot:focus-within){--_gcd-div-outline:none;outline:none}&:hover:not(._6c811b09944e3510__is-disabled,:has([data-can-disable-input-layout][data-disabled]),._1785ce7f2f759411__is-borderless){background-color:var(--wpds-color-background-interactive-neutral-active,var(--wpds-color-background-surface-neutral-strong,#fff));border-color:var(--wpds-color-stroke-interactive-neutral-active,#6c6c6c)}&:has(:invalid[data-validity-visible]){--focus-color:var(--wpds-color-stroke-interactive-error,#cc1818);border-color:var(--wpds-color-stroke-interactive-error,#cc1818);&:hover{border-color:var(--wpds-color-stroke-interactive-error-active,#9c0000)}}}._050e6882d425eb60__slot-wrapper{display:contents}._1e94181ceea6b87d__input-layout-slot{align-items:center;display:flex;flex-shrink:0;&._7f86ce740a2ef7aa__is-padding-minimal{--wp-ui-input-layout-prefix-padding-start:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px));--wp-ui-input-layout-suffix-padding-end:calc(var(--wp-ui-input-layout-padding-inline) - var(--wpds-dimension-padding-xs, 4px))}[data-slot-type=prefix] &{padding-inline-start:var(--wp-ui-input-layout-prefix-padding-start,var(--wp-ui-input-layout-padding-inline))}[data-slot-type=suffix] &{padding-inline-end:var(--wp-ui-input-layout-suffix-padding-end,var(--wp-ui-input-layout-padding-inline))}}}}');mi={"input-layout":"_48fbc68a74243871__input-layout","is-size-compact":"_98fe6d5d229e3fc6__is-size-compact","is-size-small":"_7ec63ef80f382b5f__is-size-small","is-disabled":"_6c811b09944e3510__is-disabled","is-borderless":"_1785ce7f2f759411__is-borderless","input-layout-slot":"_1e94181ceea6b87d__input-layout-slot","slot-wrapper":"_050e6882d425eb60__slot-wrapper","is-padding-minimal":"_7f86ce740a2ef7aa__is-padding-minimal"}});var Wu,Gu,K3,X3=c(()=>{"use strict";Se();Wu=a(De(),1);Ds();Ns();d_();Gu=a(C(),1),K3=(0,Wu.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,Gu.jsxs)("div",{ref:p,className:K(gn.div,In["box-sizing"],mi["input-layout"],mi[`is-size-${r}`],n&&mi["is-disabled"],i&&mi["is-borderless"],t),...d,children:[Wu.Children.count(s)>0&&(0,Gu.jsx)("div",{className:mi["slot-wrapper"],"data-slot-type":"prefix",children:s}),o,Wu.Children.count(l)>0&&(0,Gu.jsx)("div",{className:mi["slot-wrapper"],"data-slot-type":"suffix",children:l})]})})});var Z3,Q3,p_,J3=c(()=>{"use strict";Se();Z3=a(De(),1);d_();Q3=a(C(),1),p_=(0,Z3.forwardRef)(function({padding:t="default",className:o,...n},r){return(0,Q3.jsx)("div",{ref:r,className:K(mi["input-layout-slot"],mi[`is-padding-${t}`],o),...n})});p_.displayName="InputLayout.Slot"});var eV,tV=c(()=>{"use strict";X3();J3();eV=Object.assign(K3,{Slot:p_})});function m_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Kee(document)),e.__wpStyleRuntime}function Yee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${u_}]`))if(o.getAttribute(u_)===t)return!0;return!1}function oV(e,t,o){if(!e.head)return;let n=m_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Yee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(u_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Kee(e){let t=m_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)oV(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function Xee(e,t){let o=m_();o.styles.set(e,t);for(let n of o.documents.keys())oV(n,e,t)}var u_,cc,nV=c(()=>{"use strict";u_="data-wp-hash";typeof process>"u",Xee("d87932a2db","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._9e6c3dd96f9cbb6a__trigger-wrapper{&.a955b72058496ce8__is-minimal{width:fit-content}}._4c0465f40de3655c__trigger{align-items:center;background-color:transparent;border:none;color:var(--wpds-color-foreground-interactive-neutral,#1e1e1e);display:flex;font-family:inherit;font-size:inherit;gap:var(--wpds-dimension-gap-xs,4px);justify-content:space-between;line-height:1.4;padding-block:4px;padding-inline-end:calc(var(--wp-ui-input-layout-padding-inline) - 4px);padding-inline-start:var(--wp-ui-input-layout-padding-inline);text-align:start;user-select:none;width:100%;&:not([data-disabled]){cursor:var(--wpds-cursor-control,pointer)}&.a955b72058496ce8__is-minimal{width:auto}&:focus{outline:none}&[data-disabled]{background-color:var(--wpds-color-background-interactive-neutral-weak-disabled,#0000);color:var(--wpds-color-foreground-interactive-neutral-disabled,#8b8b8b)}}._1a9cc79b24de3b75__trigger-value{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;._4c0465f40de3655c__trigger[data-placeholder]:not([data-disabled]) &{color:var(--wpds-color-foreground-interactive-neutral-weak,#6e6e6e)}}.dff00b8544a7a509__trigger-caret{flex:0 0 auto}}}");cc={"trigger-wrapper":"_9e6c3dd96f9cbb6a__trigger-wrapper","is-minimal":"a955b72058496ce8__is-minimal",trigger:"_4c0465f40de3655c__trigger","trigger-value":"_1a9cc79b24de3b75__trigger-value","trigger-caret":"dff00b8544a7a509__trigger-caret"}});var rV,f_,Zee,iV,sV=c(()=>{"use strict";Se();bn();rV=a(De(),1);Ns();QS();f_=a(C(),1),Zee=e=>(0,f_.jsx)(os,{...e,direction:"column",gap:"sm"}),iV=(0,rV.forwardRef)(function({className:t,render:o=Zee,...n},r){return(0,f_.jsx)(It.Root,{ref:r,className:K(In["box-sizing"],t),render:o,...n})})});var aV,cV,lV,dV=c(()=>{"use strict";bn();aV=a(De(),1),cV=a(C(),1),lV=(0,aV.forwardRef)(function(t,o){return(0,cV.jsx)(It.Item,{ref:o,...t})})});function h_(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&Jee(document)),e.__wpStyleRuntime}function Qee(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${g_}]`))if(o.getAttribute(g_)===t)return!0;return!1}function pV(e,t,o){if(!e.head)return;let n=h_(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(Qee(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(g_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function Jee(e){let t=h_();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)pV(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function ete(e,t){let o=h_();o.styles.set(e,t);for(let n of o.documents.keys())pV(n,e,t)}var g_,fi,$u=c(()=>{"use strict";g_="data-wp-hash";typeof process>"u",ete("6e9b80b445",'@layer wp-ui{@layer utilities, components, compositions, overrides;@layer utilities{._5a487fcdbc9decb7__label{--wp-ui-field-label-line-height:var(--wpds-typography-line-height-xs,16px);color:var(--wpds-color-foreground-content-neutral,#1e1e1e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-xs,11px);font-weight:var(--wpds-typography-font-weight-emphasis,600);line-height:var(--wp-ui-field-label-line-height);text-transform:uppercase;&._6c0f378dae3a4009__is-plain{font-size:var(--wpds-typography-font-size-md,13px);font-weight:var(--wpds-typography-font-weight-default,400);text-transform:none}}._30612227700b3250__description{--_gcd-p-font-size:var(--wpds-typography-font-size-sm,12px);--_gcd-p-line-height:var(--wpds-typography-line-height-xs,16px);--_gcd-p-margin:0;text-wrap:pretty;color:var(--wpds-color-foreground-content-neutral-weak,#6e6e6e);font-family:var(--wpds-typography-font-family-body,-apple-system,system-ui,"Segoe UI","Roboto","Oxygen-Sans","Ubuntu","Cantarell","Helvetica Neue",sans-serif);font-size:var(--wpds-typography-font-size-sm,12px);line-height:var(--wpds-typography-line-height-xs,16px)}}}');fi={label:"_5a487fcdbc9decb7__label","is-plain":"_6c0f378dae3a4009__is-plain",description:"_30612227700b3250__description"}});var uV,b_,mV,fV=c(()=>{"use strict";Se();bn();uV=a(De(),1);$u();Uu();b_=a(C(),1),mV=(0,uV.forwardRef)(function({className:t,hideFromVision:o,variant:n,...r},i){let s=(0,b_.jsx)(It.Label,{ref:i,className:K(fi.label,n&&fi[`is-${n}`],t),...r});return o?(0,b_.jsx)(es,{render:s}):s})});var gV,hV,bV,xV=c(()=>{"use strict";Se();bn();gV=a(De(),1);Ds();$u();hV=a(C(),1),bV=(0,gV.forwardRef)(function({className:t,...o},n){return(0,hV.jsx)(It.Description,{ref:n,className:K(gn.p,fi.description,t),...o})})});var yV,vV,Ys,wV,CV=c(()=>{"use strict";Se();bn();yV=a(De(),1),vV=a(Xe(),1);$u();Uu();Ys=a(C(),1),wV=(0,yV.forwardRef)(function({className:t,...o},n){return(0,Ys.jsxs)(Ys.Fragment,{children:[(0,Ys.jsx)(es,{render:(0,Ys.jsx)(It.Description,{}),children:(0,vV.__)("More details follow the field.")}),(0,Ys.jsx)("div",{ref:n,className:K(fi.description,t),...o})]})})});var RV,SV,_V,EV=c(()=>{"use strict";bn();RV=a(De(),1),SV=a(C(),1),_V=(0,RV.forwardRef)(function(t,o){return(0,SV.jsx)(It.Control,{ref:o,...t})})});var kV,x_,IV=c(()=>{"use strict";mr();Se();kV=a(De(),1);$u();x_=(0,kV.forwardRef)(function({className:t,render:o,variant:n,...r},i){return ho({defaultTagName:"span",render:o,ref:i,props:Je(r,{className:K(fi.label,n&&fi[`is-${n}`],t)})})});x_.displayName="Field.VisualLabel"});var lc={};Mt(lc,{Control:()=>_V,Description:()=>bV,Details:()=>wV,Item:()=>lV,Label:()=>mV,Root:()=>iV,VisualLabel:()=>x_});var PV=c(()=>{"use strict";sV();dV();fV();xV();CV();EV();IV()});var TV,AV,qu,y_=c(()=>{"use strict";rn();Se();TV=a(De(),1);pi();AV=a(C(),1),qu=(0,TV.forwardRef)(function({className:t,children:o,...n},r){return(0,AV.jsx)(tt.Group,{className:K(Et.group,t),ref:r,...n,children:o})})});var MV,v_,Yu,w_=c(()=>{"use strict";rn();Se();MV=a(De(),1);td();pi();v_=a(C(),1),Yu=(0,MV.forwardRef)(function({className:t,children:o,...n},r){return(0,v_.jsx)(ts,{variant:"heading-sm",className:K(Et["group-label"],t),render:(0,v_.jsx)(tt.GroupLabel,{ref:r,...n}),children:o})})});var NV,DV,OV,dc,fy=c(()=>{"use strict";Se();NV=a(De(),1);td();pi();DV=a(C(),1),OV=Symbol(),dc=(0,NV.forwardRef)(function(t,o){let{className:n,validationToken:r,...i}=t;return(0,DV.jsx)(ts,{ref:o,variant:"body-sm",className:K(Et["item-description"],n),...i})})});var LV,C_,pc,gy=c(()=>{"use strict";rn();Se();LV=a(De(),1);td();pi();C_=a(C(),1),pc=(0,LV.forwardRef)(function({children:t,className:o,render:n,...r},i){return(0,C_.jsx)(ts,{ref:i,variant:"body-md",render:(0,C_.jsx)(tt.ItemText,{render:n}),className:K(Et["item-label"],o),...r,children:t})})});var VV,sd,tte,FV,HV=c(()=>{"use strict";rn();Se();VV=a(De(),1);lt();L8();Ds();pi();Ns();rc();fy();gy();sd=a(C(),1),tte={Label:pc,Description:dc,descriptionValidationToken:OV,validationMessage:"Select.ItemLabel must be the first direct child of every select item, followed only by Select.ItemDescription components."},FV=(0,VV.forwardRef)(function({className:t,value:o,size:n="default",children:r,"aria-describedby":i,"aria-label":s,"aria-labelledby":l,...d},p){let{contentChildren:u,itemAriaProps:m}=kS(r,tte,{"aria-describedby":i,"aria-label":s,"aria-labelledby":l});return(0,sd.jsxs)(tt.Item,{className:K(gn.div,In["box-sizing"],Et.item,n==="small"&&Et["is-size-small"],t),value:o,ref:p,...m,...d,children:[(0,sd.jsx)("span",{className:Et["item-icon"],children:(0,sd.jsx)(Qe,{icon:Ha,className:Et["item-indicator-icon"],size:20})}),(0,sd.jsx)("div",{className:Et["item-text"],children:u})]})})});var BV,zV,hy,R_=c(()=>{"use strict";rn();BV=a(De(),1);FS();zV=a(C(),1),hy=(0,BV.forwardRef)(function({container:t,...o},n){return(0,zV.jsx)(tt.Portal,{container:t===void 0?dy():t,...o,ref:n})})});function __(){let e=globalThis;return e.__wpStyleRuntime||(e.__wpStyleRuntime={documents:new Map,styles:new Map,injectedStyles:new WeakMap},typeof document<"u"&&nte(document)),e.__wpStyleRuntime}function ote(e,t){if(!e.head)return!1;for(let o of e.head.querySelectorAll(`style[${S_}]`))if(o.getAttribute(S_)===t)return!0;return!1}function UV(e,t,o){if(!e.head)return;let n=__(),r=n.injectedStyles.get(e);if(r||(r=new Set,n.injectedStyles.set(e,r)),r.has(t))return;if(ote(e,t)){r.add(t);return}let i=e.createElement("style");i.setAttribute(S_,t),i.appendChild(e.createTextNode(o)),e.head.appendChild(i),r.add(t)}function nte(e){let t=__();t.documents.set(e,(t.documents.get(e)??0)+1);for(let[o,n]of t.styles)UV(e,o,n);return()=>{let o=t.documents.get(e);if(o!==void 0){if(o<=1){t.documents.delete(e);return}t.documents.set(e,o-1)}}}function rte(e,t){let o=__();o.styles.set(e,t);for(let n of o.documents.keys())UV(n,e,t)}var S_,by,E_=c(()=>{"use strict";S_="data-wp-hash";typeof process>"u",rte("1b6a0ed068","@layer wp-ui{@layer utilities, components, compositions, overrides;@layer components{._193ea295eedbbc60__positioner{z-index:var(--wp-ui-select-z-index,initial)}._3bd1a95f5d12b0ea__list{display:block;min-block-size:0}}}");by={positioner:"_193ea295eedbbc60__positioner",list:"_3bd1a95f5d12b0ea__list"}});var jV,WV,xy,k_=c(()=>{"use strict";Se();rn();jV=a(De(),1);Ns();pi();E_();K8();WV=a(C(),1),xy=(0,jV.forwardRef)(function({className:t,alignItemWithTrigger:o=!0,...n},r){return(0,WV.jsx)(tt.Positioner,{...Y8,...n,alignItemWithTrigger:o,ref:r,className:K(In["box-sizing"],by.positioner,o&&Et["is-align-item-with-trigger"],t)})})});var GV,Ku,$V,qV=c(()=>{"use strict";rn();Se();GV=a(De(),1);R_();k_();AS();pi();W8();E_();Ku=a(C(),1),$V=(0,GV.forwardRef)(function({className:t,portal:o,positioner:n,width:r,children:i,...s},l){let d=(0,Ku.jsx)(tt.Popup,{ref:l,className:K(Et.popup,j8(r),t),...s,children:(0,Ku.jsx)(tt.List,{className:K(Et["list-chrome"],Et["list-scroller"],by.list),children:i})}),p=od(n,(0,Ku.jsx)(xy,{}),d);return od(o,(0,Ku.jsx)(hy,{}),p)})});function YV(e){let t=Q8(e);return(0,I_.jsx)(py,{children:(0,I_.jsx)(tt.Root,{...e,...t})})}var I_,KV=c(()=>{"use strict";rn();HS();J8();I_=a(C(),1)});var XV,ZV,yy,P_=c(()=>{"use strict";rn();Se();XV=a(De(),1);pi();ZV=a(C(),1),yy=(0,XV.forwardRef)(function({className:t,orientation:o,...n},r){return(0,ZV.jsx)(tt.Separator,{ref:r,className:K(Et.separator,t),...n})})});var QV,JV,ad,eF,tF=c(()=>{"use strict";rn();Se();QV=a(De(),1);lt();JV=a(Xe(),1);iy();nV();tV();rc();ad=a(C(),1),eF=(0,QV.forwardRef)(function({className:t,size:o,variant:n,children:r,placeholder:i=(0,JV.__)("Select"),...s},l){return(0,ad.jsx)(eV,{className:K(ed["outset-ring--focus-within-except-active"],cc["trigger-wrapper"],n==="minimal"&&cc["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,ad.jsxs)(tt.Trigger,{...s,className:K(cc.trigger,n==="minimal"&&cc["is-minimal"]),"data-can-disable-input-layout":!0,ref:l,children:[(0,ad.jsx)(tt.Value,{placeholder:i,className:cc["trigger-value"],children:r}),(0,ad.jsx)(Qe,{className:cc["trigger-caret"],icon:ji,size:18})]})})})});var Fr={};Mt(Fr,{Group:()=>qu,GroupLabel:()=>Yu,Item:()=>FV,ItemDescription:()=>dc,ItemLabel:()=>pc,Popup:()=>$V,Portal:()=>hy,Positioner:()=>xy,Root:()=>YV,Separator:()=>yy,Trigger:()=>eF});var oF=c(()=>{"use strict";y_();w_();HV();fy();gy();qV();R_();k_();KV();P_();tF()});var Xu=c(()=>{"use strict";PV();oF()});var nF=c(()=>{"use strict"});var rF=c(()=>{"use strict"});var iF=c(()=>{"use strict"});var sF,aF,Zu,T_=c(()=>{"use strict";sF=a(De(),1);Xu();aF=a(C(),1),Zu=(0,sF.forwardRef)(function(t,o){return(0,aF.jsx)(Fr.Item,{ref:o,...t})})});var cF,lF,Qu,A_=c(()=>{"use strict";cF=a(De(),1);Xu();lF=a(C(),1),Qu=(0,cF.forwardRef)(function(t,o){return(0,lF.jsx)(Fr.Trigger,{ref:o,...t})})});var dF,gr,ite,pF,uF=c(()=>{"use strict";mr();dF=a(De(),1);Xu();T_();A_();gr=a(C(),1),ite=(0,gr.jsx)(Qu,{}),pF=(0,dF.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,details:s,hideLabelFromVision:l,placeholder:d,popupWidth:p="content",size:u="default",trigger:m,...g},h){let b=ho({render:m??ite,ref:h,props:{placeholder:d,size:u}});return(0,gr.jsxs)(lc.Root,{className:t,children:[(0,gr.jsx)(lc.Label,{hideFromVision:l,children:r}),(0,gr.jsxs)(Fr.Root,{items:n,...g,children:[b,(0,gr.jsx)(Fr.Popup,{width:p,children:o!==void 0?o:n?.map(y=>(0,gr.jsxs)(Zu,{value:y,label:y.label,disabled:y.disabled,children:[(0,gr.jsx)(Fr.ItemLabel,{children:y.label}),y.description?(0,gr.jsx)(Fr.ItemDescription,{children:y.description}):null]},y.value??"null"))})]}),i&&(0,gr.jsx)(lc.Description,{children:i}),s&&(0,gr.jsx)(lc.Details,{children:s})]})})});var KVe,mF=c(()=>{"use strict";uF();y_();w_();fy();gy();P_();T_();A_();Qu.displayName="SelectControl.Trigger";qu.displayName="SelectControl.Group";Yu.displayName="SelectControl.GroupLabel";Zu.displayName="SelectControl.Item";pc.displayName="SelectControl.ItemLabel";dc.displayName="SelectControl.ItemDescription";KVe=Object.assign(pF,{Trigger:Qu,Group:qu,GroupLabel:Yu,Item:Zu,ItemLabel:pc,ItemDescription:dc,Separator:yy})});var fF=c(()=>{"use strict"});var gF=c(()=>{"use strict"});var hF=c(()=>{"use strict"});var bF=c(()=>{"use strict"});var xF=c(()=>{"use strict";hF();bF()});var yF=c(()=>{"use strict";Xu();nF();rF();iF();mF();fF();gF();xF()});var vF=c(()=>{"use strict"});var _t=c(()=>{"use strict";$3();SS();z3();q3();yF();rc();T3();KS();vF();xS();QS();td();Uu()});var wF,CF,M_,RF,SF=c(()=>{"use strict";wF=a(I(),1);Ps();lt();CF=a(Xe(),1);_t();M_=a(C(),1),RF=(0,wF.forwardRef)(function(t,o){return(0,M_.jsx)(tn.Close,{ref:o,render:(0,M_.jsx)(mt,{variant:"minimal",size:"compact",tone:"neutral",...t,icon:z1,label:(0,CF.__)("Close","wpds")})})})});var _F,N_,EF,kF=c(()=>{"use strict";_F=a(I(),1);Ps();_t();N_=a(C(),1),EF=(0,_F.forwardRef)(function({render:t,...o},n){return(0,N_.jsx)(tn.Close,{ref:n,render:(0,N_.jsx)(Vr,{render:t}),...o})})});var IF,TF,PF,AF=c(()=>{"use strict";IF=a(I(),1);Se();_p();TF=a(C(),1),PF=(0,IF.forwardRef)(function({className:t,children:o,...n},r){return(0,TF.jsx)("div",{ref:r,className:K(si.footer,t),...n,children:o})})});var ns={};Mt(ns,{Action:()=>EF,CloseIcon:()=>RF,Footer:()=>PF,Header:()=>f2,Heading:()=>b2,Popup:()=>p2,Root:()=>r2,Trigger:()=>a2});var MF=c(()=>{"use strict";i2();l2();u2();h2();y2();SF();kF();AF()});var NF=c(()=>{"use strict"});var DF=c(()=>{"use strict"});var OF,LF,D_,cte,VF,FF=c(()=>{"use strict";Nr();OF=a(I(),1);lt();LF=a(Xe(),1);_t();D_=a(C(),1),cte=({"aria-label":e=(0,LF.__)("Clear","wpds"),...t})=>(0,D_.jsx)(mt,{icon:Ba,size:"small",variant:"minimal",tone:"neutral",label:e,...t}),VF=(0,OF.forwardRef)(function({render:t=cte,...o},n){return(0,D_.jsx)(eo.Clear,{ref:n,render:t,...o})})});function HF({children:e,...t}){return(0,BF.jsx)(eo.Collection,{...t,children:e})}var BF,zF=c(()=>{"use strict";Nr();BF=a(C(),1)});var ft,Mn=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8425c3a730']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8425c3a730"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .a3zrma-popup {
    --wp-ui-popup-padding: 4px;
    max-height: min(var(--available-height), 480px, 60dvh);
    min-width: var(--anchor-width);
    max-width: var(--available-width);
    border-radius: var(--wpds-border-radius-md);
    border: 1px solid var(--wpds-color-stroke-surface-neutral);
    background-color: var(--wpds-color-background-surface-neutral-strong);
    grid-template-rows: auto minmax(0, 1fr);
    grid-template-areas: "a3zrma-header"
                         "a3zrma-main";
    display: grid;
    box-shadow: 0 2px 3px #0000000d, 0 4px 5px #0000000a, 0 12px 12px #00000008, 0 16px 16px #00000005;

    &[data-open] {
      @media not (prefers-reduced-motion) {
        will-change: transform, opacity;
        animation-name: a3zrma-slide-down-and-fade;
        animation-duration: .2s;
        animation-timing-function: cubic-bezier(.16, 1, .3, 1);
      }
    }
  }

  .a3zrma-list {
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-interactive-neutral);
    grid-area: a3zrma-main;
    grid-template-rows: minmax(0, 1fr) auto;
    grid-template-areas: "a3zrma-scrollable"
                         "a3zrma-footer";
    line-height: 1.4;
    display: grid;
  }

  .a3zrma-list-scrollable-container {
    overscroll-behavior: contain;
    scroll-padding-block: var(--wp-ui-popup-padding);
    grid-area: a3zrma-scrollable;
    overflow-y: auto;

    &:not(:empty) {
      padding-block: var(--wp-ui-popup-padding);
    }
  }

  .a3zrma-list-footer {
    padding-block: var(--wp-ui-popup-padding);
    grid-area: a3zrma-footer;

    .a3zrma-list-scrollable-container:not(:empty) + & {
      border-top: 1px solid var(--wpds-color-stroke-surface-neutral);
    }
  }

  .a3zrma-item {
    --wp-ui-popup-item-height: 40px;
    --wp-ui-popup-item-padding-inline: 12px;
    --wp-ui-popup-item-padding-block: 4px;
    min-height: var(--wp-ui-popup-item-height);
    border-radius: var(--wpds-border-radius-sm);
    user-select: none;
    margin-inline: var(--wp-ui-popup-padding);
    padding-block: var(--wp-ui-popup-item-padding-block);
    justify-content: flex-start;
    align-items: center;
    gap: 4px;
    padding-inline-start: calc(var(--wp-ui-popup-item-padding-inline) - 4px);
    padding-inline-end: var(--wp-ui-popup-item-padding-inline);
    display: flex;

    &.a3zrma-is-size-compact {
      --wp-ui-popup-item-height: 32px;
      --wp-ui-popup-item-padding-inline: 8px;
    }

    &.a3zrma-is-size-small {
      --wp-ui-popup-item-height: 24px;
      --wp-ui-popup-item-padding-inline: 8px;
      --wp-ui-popup-item-padding-block: 2px;
    }

    &:not([data-selected]) {
      & .a3zrma-item-indicator-icon {
        opacity: 0;
      }
    }

    &[data-highlighted]:not([aria-disabled="true"]) {
      background-color: var(--wpds-color-background-interactive-brand-weak-active);
      color: var(--wpds-color-foreground-interactive-neutral);

      @media (forced-colors: active) {
        outline: 1px solid highlight;
      }
    }

    &[aria-disabled="true"] {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
      }
    }
  }

  .a3zrma-item-indicator-icon {
    flex-shrink: 0;
  }

  .a3zrma-empty:not(:empty) {
    --wp-ui-popup-empty-min-height: 40px;
    --wp-ui-popup-empty-padding-inline: 12px;
    min-height: var(--wp-ui-popup-empty-min-height);
    padding-inline: var(--wp-ui-popup-empty-padding-inline);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-content-neutral-weak);
    grid-area: a3zrma-main;
    align-items: center;
    line-height: 1.4;
    display: flex;
  }

  @keyframes a3zrma-slide-down-and-fade {
    from {
      opacity: 0;
      transform: translateY(-2px);
    }

    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}ft={empty:"a3zrma-empty",footer:"a3zrma-footer",header:"a3zrma-header","is-size-compact":"a3zrma-is-size-compact","is-size-small":"a3zrma-is-size-small",item:"a3zrma-item","item-indicator-icon":"a3zrma-item-indicator-icon",list:"a3zrma-list","list-footer":"a3zrma-list-footer","list-scrollable-container":"a3zrma-list-scrollable-container",main:"a3zrma-main",popup:"a3zrma-popup",scrollable:"a3zrma-scrollable","slide-down-and-fade":"a3zrma-slide-down-and-fade"}});var UF,WF,jF,GF=c(()=>{"use strict";Nr();Se();UF=a(I(),1);Mn();WF=a(C(),1),jF=(0,UF.forwardRef)(function({className:t,...o},n){return(0,WF.jsx)(eo.Empty,{className:K(ft.empty,t),ref:n,...o})})});var Ks,Ju=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3886f4bdec']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3886f4bdec"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .pdxKTq-outset-ring--focus, .pdxKTq-outset-ring--focus-except-active, .pdxKTq-outset-ring--focus-visible, .pdxKTq-outset-ring--focus-within, .pdxKTq-outset-ring--focus-within-except-active, .pdxKTq-outset-ring--focus-within-visible {
    @media not (prefers-reduced-motion) {
      transition: outline .1s ease-out;
    }

    outline-offset: 1px;
    outline: 0 solid #0000;
  }

  .pdxKTq-outset-ring--focus:focus, .pdxKTq-outset-ring--focus-except-active:focus:not(:active), .pdxKTq-outset-ring--focus-visible:focus-visible, .pdxKTq-outset-ring--focus-within:focus-within, .pdxKTq-outset-ring--focus-within-except-active:focus-within:not(:has(:active)), .pdxKTq-outset-ring--focus-within-visible:focus-within:has(:focus-visible) {
    outline-width: var(--wpds-border-width-focus);
    outline-color: var(--wpds-color-stroke-focus);
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Ks={"outset-ring--focus":"pdxKTq-outset-ring--focus","outset-ring--focus-except-active":"pdxKTq-outset-ring--focus-except-active","outset-ring--focus-visible":"pdxKTq-outset-ring--focus-visible","outset-ring--focus-within":"pdxKTq-outset-ring--focus-within","outset-ring--focus-within-except-active":"pdxKTq-outset-ring--focus-within-except-active","outset-ring--focus-within-visible":"pdxKTq-outset-ring--focus-within-visible"}});var $F,qF=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='e5eadab454']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e5eadab454"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .d-Zr1W-input {
    padding-block: var(--wp-ui-input-padding-block, 0);
    padding-inline: var(--wp-ui-input-layout-padding-inline, 0);
    width: 100%;
    color: var(--wpds-color-foreground-interactive-neutral);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    background: none;
    border: none;
    outline: none;

    &::placeholder {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }

    &:disabled, &[aria-disabled="true"] {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
      }
    }

    &[type="email"], &[type="url"] {
      direction: ltr;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}$F={input:"d-Zr1W-input"}});var No,gi=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='069d1e28a6']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","069d1e28a6"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .kgxacW-box-sizing {
    box-sizing: border-box;

    & *, & :before, & :after {
      box-sizing: inherit;
    }
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}No={"box-sizing":"kgxacW-box-sizing"}});var rs,O_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='1ee44dad65']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1ee44dad65"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._6OlACq-input-layout {
    --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-md);
    background-color: var(--wpds-color-background-interactive-neutral-weak);
    border-width: var(--wpds-border-width-xs);
    border-style: solid;
    border-color: var(--wpds-color-stroke-interactive-neutral);
    border-radius: var(--wpds-border-radius-sm);
    height: 40px;
    font-family: var(--wpds-typography-font-family-body);
    font-size: max(var(--wpds-typography-font-size-md),
			16px);
    color: var(--wpds-color-foreground-interactive-neutral);
    line-height: 1;
    display: flex;

    @media (width >= 600px) {
      font-size: var(--wpds-typography-font-size-md);
    }

    &._6OlACq-is-size-compact {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 32px;
    }

    &._6OlACq-is-size-small {
      --wp-ui-input-layout-padding-inline: var(--wpds-dimension-padding-sm);
      height: 24px;
    }

    &._6OlACq-is-disabled, &:has([data-can-disable-input-layout][data-disabled]) {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
        border-color: graytext;
      }
    }

    &._6OlACq-is-borderless {
      border-color: #0000;
    }

    &:has(._6OlACq-input-layout-slot:focus-within) {
      outline: none;
    }

    &:hover:not(._6OlACq-is-disabled, :has([data-can-disable-input-layout][data-disabled]), ._6OlACq-is-borderless) {
      border-color: var(--wpds-color-stroke-interactive-neutral-active);
    }
  }

  ._6OlACq-input-layout-slot {
    align-items: center;
    display: flex;

    &._6OlACq-is-padding-minimal {
      --wp-ui-input-layout-prefix-padding-start: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
      --wp-ui-input-layout-suffix-padding-end: calc(var(--wp-ui-input-layout-padding-inline) -
					var(--wpds-dimension-padding-xs));
    }

    &._6OlACq-is-prefix {
      padding-inline-start: var(--wp-ui-input-layout-prefix-padding-start, var(--wp-ui-input-layout-padding-inline));
    }

    &._6OlACq-is-suffix {
      padding-inline-end: var(--wp-ui-input-layout-suffix-padding-end, var(--wp-ui-input-layout-padding-inline));
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rs={"input-layout":"_6OlACq-input-layout","input-layout-slot":"_6OlACq-input-layout-slot","is-borderless":"_6OlACq-is-borderless","is-disabled":"_6OlACq-is-disabled","is-padding-minimal":"_6OlACq-is-padding-minimal","is-prefix":"_6OlACq-is-prefix","is-size-compact":"_6OlACq-is-size-compact","is-size-small":"_6OlACq-is-size-small","is-suffix":"_6OlACq-is-suffix"}});function KF(){return(0,vy.useContext)(YF)}function L_({type:e,children:t}){return t==null?null:(0,XF.jsx)(YF.Provider,{value:e,children:t})}var vy,XF,YF,V_=c(()=>{"use strict";vy=a(I(),1),XF=a(C(),1),YF=(0,vy.createContext)(null)});var ZF,em,QF,JF=c(()=>{"use strict";Se();ZF=a(I(),1);gi();O_();V_();em=a(C(),1),QF=(0,ZF.forwardRef)(function({className:t,children:o,visuallyDisabled:n,size:r="default",isBorderless:i,prefix:s,suffix:l,...d},p){return(0,em.jsxs)("div",{ref:p,className:K(No["box-sizing"],rs["input-layout"],rs[`is-size-${r}`],n&&rs["is-disabled"],i&&rs["is-borderless"],t),...d,children:[(0,em.jsx)(L_,{type:"prefix",children:s}),o,(0,em.jsx)(L_,{type:"suffix",children:l})]})})});var eH,tH,F_,oH=c(()=>{"use strict";Se();eH=a(I(),1);O_();V_();tH=a(C(),1),F_=(0,eH.forwardRef)(function({type:t,padding:o="default",className:n,...r},i){let s=KF(),l=t??s;if(!l)throw new Error("InputLayoutSlot requires a `type` prop or must be used within an InputLayout prefix/suffix slot.");return(0,tH.jsx)("div",{ref:i,className:K(rs["input-layout-slot"],rs[`is-${l}`],o!=="default"&&rs[`is-padding-${o}`],n),...r})});F_.displayName="InputLayout.Slot"});var hi,uc=c(()=>{"use strict";JF();oH();hi=Object.assign(QF,{Slot:F_})});var nH,H_,mc,rH=c(()=>{"use strict";BR();Se();nH=a(I(),1);Ju();qF();uc();H_=a(C(),1),mc=(0,nH.forwardRef)(function({className:t,size:o="default",prefix:n,suffix:r,style:i,...s},l){return(0,H_.jsx)(hi,{className:K(Ks["outset-ring--focus-within"],t),style:i,size:o,visuallyDisabled:s.disabled,prefix:n,suffix:r,children:(0,H_.jsx)(HR,{ref:l,className:$F.input,...s})})})});var tm=c(()=>{"use strict";rH()});var iH,B_,lte,sH,aH=c(()=>{"use strict";Nr();iH=a(I(),1);tm();B_=a(C(),1),lte=e=>(0,B_.jsx)(mc,{...e}),sH=(0,iH.forwardRef)(function({render:t=lte,...o},n){return(0,B_.jsx)(eo.Input,{ref:n,render:t,...o})})});var cH,dH,lH,pH=c(()=>{"use strict";Nr();Se();cH=a(I(),1);Mn();gi();dH=a(C(),1),lH=(0,cH.forwardRef)(function({className:t,children:o,...n},r){return(0,dH.jsx)(eo.Item,{className:K(No["box-sizing"],ft.item,t),ref:r,...n,children:o})})});var uH,fH,mH,gH=c(()=>{"use strict";Nr();Se();uH=a(I(),1);Mn();fH=a(C(),1),mH=(0,uH.forwardRef)(function({className:t,...o},n){return(0,fH.jsx)(eo.List,{className:K(ft.list,t),ref:n,...o})})});var hH,bH,xH=c(()=>{"use strict";hH=a(I(),1);mr();Mn();bH=(0,hH.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:ft["list-scrollable-container"]},o)})})});var yH,vH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='af06ba09fb']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","af06ba09fb"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .l-UIbG-positioner {
    z-index: var(--wp-ui-autocomplete-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}yH={positioner:"l-UIbG-positioner"}});var cd,wy=c(()=>{"use strict";cd=Object.freeze({align:"start",sideOffset:8,collisionPadding:12})});var wH,CH,om,RH,SH=c(()=>{"use strict";Nr();wH=a(I(),1);Se();CH=a(gs(),1);Mn();gi();vH();wy();om=a(C(),1),RH=(0,wH.forwardRef)(function({className:t,style:o,...n},r){return(0,om.jsx)(eo.Portal,{children:(0,om.jsx)(eo.Positioner,{...cd,style:o,className:K(No["box-sizing"],yH.positioner,t),children:(0,om.jsx)(CH.ThemeProvider,{children:(0,om.jsx)(eo.Popup,{ref:r,className:ft.popup,...n})})})})})});function _H(e){return(0,EH.jsx)(eo.Root,{...e})}var EH,kH=c(()=>{"use strict";Nr();EH=a(C(),1)});function IH(e){return(0,PH.jsx)(eo.Value,{...e})}var PH,TH=c(()=>{"use strict";Nr();PH=a(C(),1)});var hr={};Mt(hr,{Clear:()=>VF,Collection:()=>HF,Empty:()=>jF,Input:()=>sH,Item:()=>lH,List:()=>mH,ListBody:()=>bH,Popup:()=>RH,Root:()=>_H,Value:()=>IH});var AH=c(()=>{"use strict";FF();zF();GF();aH();pH();gH();xH();SH();kH();TH()});var MH=c(()=>{"use strict"});var Cy,NH=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8e2bea0d2d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8e2bea0d2d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._1m5Xoa-stack {
    gap: var(--wp-ui-stack-gap);
    align-items: var(--wp-ui-stack-align);
    justify-content: var(--wp-ui-stack-justify);
    display: flex;

    &._1m5Xoa-is-direction-column {
      flex-direction: column;
    }

    &._1m5Xoa-is-wrap {
      flex-wrap: wrap;
    }
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Cy={"is-direction-column":"_1m5Xoa-is-direction-column","is-wrap":"_1m5Xoa-is-wrap",stack:"_1m5Xoa-stack"}});var DH,dte,Lt,OH=c(()=>{"use strict";DH=a(I(),1);mr();Se();NH();dte=e=>typeof e=="number"?`calc( ${e} * var( --wpds-dimension-gap-xs ) )`:e,Lt=(0,DH.forwardRef)(function({direction:t,gap:o="initial",align:n="initial",justify:r="initial",wrap:i,render:s,...l},d){let p=K(Cy.stack,Cy[`is-direction-${t}`],Cy[`is-${i}`]),u={"--wp-ui-stack-gap":dte(o),"--wp-ui-stack-align":n,"--wp-ui-stack-justify":r};return ho({render:s,ref:d,props:Je({style:u,className:p},l)})})});var Ry=c(()=>{"use strict";OH()});var LH=c(()=>{"use strict"});var VH,FH,z_,HH=c(()=>{"use strict";Tn();VH=a(I(),1),FH=a(C(),1),z_=(0,VH.forwardRef)(function(t,o){return(0,FH.jsx)(St.Chips,{ref:o,...t})})});var fc,U_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a13f333c30']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a13f333c30"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  ._4iRt3q-positioner {
    z-index: var(--wp-ui-combobox-z-index, initial);
  }

  ._4iRt3q-chip {
    --wp-ui-combobox-chip-content-padding-inline-start: calc(2 * var(--wpds-dimension-gap-xs));
    border: 1px solid var(--wpds-color-stroke-interactive-neutral);
    background-color: var(--wpds-color-background-interactive-neutral-weak);
    min-height: 24px;
    font-size: var(--wpds-typography-font-size-md);
    color: var(--wpds-color-foreground-interactive-neutral);
    cursor: default;
    border-radius: 12px;
    align-items: center;
    display: flex;
    overflow: hidden;

    &:not([data-disabled]):has(button:not(:disabled, [aria-disabled="true"]):hover), &:not([data-disabled]):focus {
      background-color: var(--wpds-color-background-interactive-neutral-weak-active);
      border-color: var(--wpds-color-stroke-interactive-neutral-active);
      color: var(--wpds-color-foreground-interactive-neutral-active);
      outline: none;

      @media (forced-colors: active) {
        background-color: selecteditem;
      }
    }

    &[data-disabled] {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);

      @media (forced-colors: active) {
        color: graytext;
        border-color: graytext;
      }
    }

    &:has(._4iRt3q-chip-prefix) {
      --wp-ui-combobox-chip-content-padding-inline-start: var(--wpds-dimension-gap-xs);
    }
  }

  ._4iRt3q-chip-prefix {
    border-radius: 50%;
    flex-shrink: 0;
    justify-content: center;
    align-items: center;
    width: 20px;
    height: 20px;
    margin-inline-start: 1px;
    display: flex;
    overflow: hidden;
  }

  ._4iRt3q-chip-content {
    padding-inline-start: var(--wp-ui-combobox-chip-content-padding-inline-start);
    padding-block: var(--wpds-dimension-padding-xs);
  }

  ._4iRt3q-chip-remove {
    border: none;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}fc={chip:"_4iRt3q-chip","chip-content":"_4iRt3q-chip-content","chip-prefix":"_4iRt3q-chip-prefix","chip-remove":"_4iRt3q-chip-remove",positioner:"_4iRt3q-positioner"}});var BH,zH,gc,is,Sy=c(()=>{"use strict";Tn();BH=a(I(),1);Se();zH=a(Xe(),1);lt();_t();U_();gc=a(C(),1),is=(0,BH.forwardRef)(function({className:t,children:o,prefix:n,...r},i){return(0,gc.jsxs)(St.Chip,{ref:i,className:K(fc.chip,t),...r,children:[n&&(0,gc.jsx)("span",{className:fc["chip-prefix"],children:n}),(0,gc.jsx)("span",{className:fc["chip-content"],children:o}),(0,gc.jsx)(St.ChipRemove,{className:fc["chip-remove"],render:(s,{disabled:l})=>(0,gc.jsx)(mt,{icon:Ba,label:(0,zH.__)("Remove","wpds"),size:"small",variant:"minimal",tone:"neutral",focusableWhenDisabled:!1,disabled:l,"aria-hidden":l||void 0,...s})})]})})});var UH,jH,W_,ute,j_,WH=c(()=>{"use strict";Tn();UH=a(I(),1);lt();jH=a(Xe(),1);_t();W_=a(C(),1),ute=({"aria-label":e=(0,jH.__)("Clear","wpds"),...t},{disabled:o})=>(0,W_.jsx)(mt,{icon:Ba,focusableWhenDisabled:!1,disabled:o,"aria-hidden":o||void 0,size:"small",variant:"minimal",tone:"neutral",label:e,...t}),j_=(0,UH.forwardRef)(function({render:t=ute,...o},n){return(0,W_.jsx)(St.Clear,{ref:n,render:t,...o})})});function nm({children:e,...t}){return(0,GH.jsx)(St.Collection,{...t,children:e})}var GH,$H=c(()=>{"use strict";Tn();GH=a(C(),1)});var qH,YH,rm,KH=c(()=>{"use strict";Tn();Se();qH=a(I(),1);Mn();YH=a(C(),1),rm=(0,qH.forwardRef)(function({className:t,...o},n){return(0,YH.jsx)(St.Empty,{className:K(ft.empty,t),ref:n,...o})})});var XH,im,mte,sm,ZH=c(()=>{"use strict";Tn();XH=a(I(),1);lt();_t();tm();uc();im=a(C(),1),mte=e=>(0,im.jsx)(mc,{prefix:(0,im.jsx)(hi.Slot,{padding:"minimal",children:(0,im.jsx)(Qe,{icon:Ua})}),...e}),sm=(0,XH.forwardRef)(function({render:t=mte,...o},n){return(0,im.jsx)(St.Input,{ref:n,render:t,...o})})});var QH,am,Ro,ld=c(()=>{"use strict";Tn();Se();QH=a(I(),1);lt();_t();Mn();gi();am=a(C(),1),Ro=(0,QH.forwardRef)(function({className:t,children:o,variant:n="default",...r},i){return(0,am.jsxs)(St.Item,{className:K(No["box-sizing"],ft.item,ft[`is-${n}`],t),ref:i,...r,children:[n==="creatable"?(0,am.jsx)(Qe,{icon:_0,size:24}):(0,am.jsx)(Qe,{icon:Ha,className:K(ft["item-indicator-icon"]),size:24}),o]})})});var JH,eB,cm,tB=c(()=>{"use strict";Tn();Se();JH=a(I(),1);Mn();eB=a(C(),1),cm=(0,JH.forwardRef)(function({className:t,...o},n){return(0,eB.jsx)(St.List,{className:K(ft.list,t),ref:n,...o})})});var oB,lm,nB=c(()=>{"use strict";oB=a(I(),1);mr();Mn();lm=(0,oB.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:ft["list-scrollable-container"]},o)})})});var rB,dm,iB=c(()=>{"use strict";rB=a(I(),1);mr();Mn();dm=(0,rB.forwardRef)(function({render:t,...o},n){return ho({defaultTagName:"div",render:t,ref:n,props:Je({className:ft["list-footer"]},o)})})});var sB,aB,pm,um,cB=c(()=>{"use strict";Tn();sB=a(I(),1);Se();aB=a(gs(),1);Mn();gi();U_();wy();pm=a(C(),1),um=(0,sB.forwardRef)(function({className:t,style:o,...n},r){return(0,pm.jsx)(St.Portal,{children:(0,pm.jsx)(St.Positioner,{...cd,style:o,className:K(No["box-sizing"],fc.positioner,t),children:(0,pm.jsx)(aB.ThemeProvider,{children:(0,pm.jsx)(St.Popup,{ref:r,className:ft.popup,...n})})})})})});function mm(e){return(0,lB.jsx)(St.Root,{...e})}var lB,dB=c(()=>{"use strict";Tn();lB=a(C(),1)});var Yn,G_=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='d6faa81e8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","d6faa81e8c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  ._2rZPLG-trigger-wrapper {
    &._2rZPLG-is-minimal {
      width: fit-content;
    }
  }

  ._2rZPLG-trigger {
    justify-content: space-between;
    align-items: center;
    gap: var(--wpds-dimension-gap-xs);
    width: 100%;
    color: var(--wpds-color-foreground-interactive-neutral);
    font-family: inherit;
    font-size: inherit;
    text-align: start;
    user-select: none;
    background-color: #0000;
    border: none;
    padding-block: 4px;
    padding-inline-start: var(--wp-ui-input-layout-padding-inline);
    padding-inline-end: calc(var(--wp-ui-input-layout-padding-inline) - 4px);
    line-height: 1.4;
    display: flex;

    &._2rZPLG-is-minimal {
      width: auto;
    }

    &:focus {
      outline: none;
    }

    &[data-disabled] {
      background-color: var(--wpds-color-background-interactive-neutral-weak-disabled);
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }
  }

  ._2rZPLG-trigger-value {
    text-overflow: ellipsis;
    white-space: nowrap;
    overflow: hidden;

    &._2rZPLG-is-placeholder {
      color: var(--wpds-color-foreground-interactive-neutral-disabled);
    }
  }

  ._2rZPLG-trigger-caret {
    flex: none;
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}Yn={"is-minimal":"_2rZPLG-is-minimal","is-placeholder":"_2rZPLG-is-placeholder",trigger:"_2rZPLG-trigger","trigger-caret":"_2rZPLG-trigger-caret","trigger-value":"_2rZPLG-trigger-value","trigger-wrapper":"_2rZPLG-trigger-wrapper"}});var pB,Xs,fte,$_,uB=c(()=>{"use strict";Tn();Se();pB=a(I(),1);lt();_t();Ju();G_();uc();Xs=a(C(),1),fte=({className:e,children:t,disabled:o,...n})=>(0,Xs.jsx)(hi,{className:K(Ks["outset-ring--focus-within-except-active"],Yn["trigger-wrapper"],e),children:(0,Xs.jsxs)("button",{className:K(Yn.trigger,e),role:"combobox",disabled:o,"data-can-disable-input-layout":!0,...n,children:[(0,Xs.jsx)("div",{className:Yn["trigger-value"],children:t}),(0,Xs.jsx)(Qe,{className:Yn["trigger-caret"],icon:ji,size:18})]})}),$_=(0,pB.forwardRef)(function({children:t,render:o=fte,...n},r){return(0,Xs.jsx)(St.Trigger,{ref:r,render:o,...n,children:(0,Xs.jsx)(St.Value,{children:t})})})});function q_(e){return(0,mB.jsx)(St.Value,{...e})}var mB,fB=c(()=>{"use strict";Tn();mB=a(C(),1)});var _y=c(()=>{"use strict";HH();Sy();WH();$H();KH();ZH();ld();tB();nB();iB();cB();dB();uB();fB()});var gB,K_,gte,hB,bB=c(()=>{"use strict";Se();bn();gB=a(I(),1);gi();Ry();K_=a(C(),1),gte=e=>(0,K_.jsx)(Lt,{...e,direction:"column",gap:2}),hB=(0,gB.forwardRef)(function({className:t,render:o=gte,...n},r){return(0,K_.jsx)(It.Root,{ref:r,className:K(No["box-sizing"],t),render:o,...n})})});var xB,vB,yB,wB=c(()=>{"use strict";bn();xB=a(I(),1),vB=a(C(),1),yB=(0,xB.forwardRef)(function(t,o){return(0,vB.jsx)(It.Item,{ref:o,...t})})});var hc,Ey=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a47221020d']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a47221020d"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities {
  .v537wG-label {
    --wp-ui-field-label-line-height: 1.4;
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-xs);
    line-height: var(--wp-ui-field-label-line-height);
    text-transform: uppercase;
    color: var(--wpds-color-foreground-content-neutral);
    font-weight: 500;

    &.v537wG-is-plain {
      font-size: var(--wpds-typography-font-size-md);
      text-transform: none;
      font-weight: 400;
    }
  }

  .v537wG-description {
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-sm);
    color: var(--wpds-color-foreground-content-neutral-weak);
    margin: 0;
    line-height: 1.4;
  }
}

@layer wp-ui-components, wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}hc={description:"v537wG-description","is-plain":"v537wG-is-plain",label:"v537wG-label"}});var CB,SB,RB,_B=c(()=>{"use strict";Se();bn();CB=a(I(),1);Ey();SB=a(C(),1),RB=(0,CB.forwardRef)(function({className:t,variant:o,...n},r){return(0,SB.jsx)(It.Label,{ref:r,className:K(hc.label,o&&hc[`is-${o}`],t),...n})})});var EB,IB,kB,PB=c(()=>{"use strict";Se();bn();EB=a(I(),1);Ey();IB=a(C(),1),kB=(0,EB.forwardRef)(function({className:t,...o},n){return(0,IB.jsx)(It.Description,{ref:n,className:K(hc.description,t),...o})})});var TB,AB,Zs,MB,NB=c(()=>{"use strict";Se();bn();TB=a(I(),1),AB=a(Xe(),1);_t();Ey();Zs=a(C(),1),MB=(0,TB.forwardRef)(function({className:t,...o},n){return(0,Zs.jsxs)(Zs.Fragment,{children:[(0,Zs.jsx)(It.Description,{render:(0,Zs.jsx)(es,{}),children:(0,AB.__)("More details follow the field.","wpds")}),(0,Zs.jsx)("div",{ref:n,className:K(hc.description,t),...o})]})})});var DB,LB,OB,VB=c(()=>{"use strict";bn();DB=a(I(),1),LB=a(C(),1),OB=(0,DB.forwardRef)(function(t,o){return(0,LB.jsx)(It.Control,{ref:o,...t})})});var bo={};Mt(bo,{Control:()=>OB,Description:()=>kB,Details:()=>MB,Item:()=>yB,Label:()=>RB,Root:()=>hB});var FB=c(()=>{"use strict";bB();wB();_B();PB();NB();VB()});var HB=c(()=>{"use strict"});var fm,BB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='a32b2908b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","a32b2908b1"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .I2PHvq-chips-edit-area {
    padding: calc(var(--wpds-dimension-gap-xs) * 2)
			calc(var(--wpds-dimension-gap-xs) * 3) 0;
  }

  .I2PHvq-chips-list {
    flex-grow: 1;
  }

  .I2PHvq-input {
    min-height: 40px;
    padding: calc(var(--wpds-dimension-gap-xs) * 3);
    font-family: inherit;
    font-size: inherit;
    line-height: inherit;
    background-color: #0000;
    border: none;
    outline: none;
  }
}

@layer wp-ui-compositions {
  .I2PHvq-input-layout {
    flex-direction: column;
    width: 100%;
    height: auto;
    display: flex;
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}fm={"chips-edit-area":"I2PHvq-chips-edit-area","chips-list":"I2PHvq-chips-list",input:"I2PHvq-input","input-layout":"I2PHvq-input-layout"}});var zB,ky,Kt,UB,jB=c(()=>{"use strict";Se();zB=a(I(),1),ky=a(Xe(),1);_y();uc();Ry();Ju();BB();Kt=a(C(),1),UB=(0,zB.forwardRef)(function({children:t,creatableItem:o,disabled:n,emptyContent:r=(0,ky.__)("No results found.","wpds"),items:i,chipsContent:s,searchPlaceholder:l=(0,ky.__)("Search","wpds"),showClearButton:d=!0,clearButtonLabel:p=(0,ky.__)("Clear all","wpds"),"aria-label":u,"aria-labelledby":m,"aria-describedby":g,...h},b){return(0,Kt.jsxs)(mm,{items:o?[...i??[],o]:i,multiple:!0,disabled:n,...h,children:[(0,Kt.jsxs)(z_,{render:(0,Kt.jsx)(hi,{className:K(Ks["outset-ring--focus-within"],fm["input-layout"]),visuallyDisabled:n}),ref:b,children:[(0,Kt.jsx)(q_,{children:y=>(0,Kt.jsx)(Kt.Fragment,{children:y.length>0&&(0,Kt.jsxs)(Lt,{align:"start",className:fm["chips-edit-area"],children:[(0,Kt.jsx)(Lt,{gap:1,wrap:"wrap",className:fm["chips-list"],children:s?s(y):y.map(f=>(0,Kt.jsx)(is,{children:f.label},f.value))}),d&&(0,Kt.jsx)(j_,{"aria-label":p})]})})}),(0,Kt.jsx)(sm,{render:(0,Kt.jsx)("input",{className:fm.input}),placeholder:l,"aria-label":u,"aria-labelledby":m,"aria-describedby":g})]}),(0,Kt.jsxs)(um,{children:[(0,Kt.jsx)(rm,{children:r}),(0,Kt.jsxs)(cm,{children:[(0,Kt.jsx)(lm,{children:(0,Kt.jsx)(nm,{children:(y,...f)=>y.value===o?.value?null:t?t(y,...f):(0,Kt.jsx)(Ro,{value:y,disabled:y.disabled,children:y.label},y.value)})}),o&&(0,Kt.jsx)(dm,{children:(0,Kt.jsx)(Ro,{variant:"creatable",value:o,disabled:o.disabled,children:o.label})})]})]})]})})});var WB,GB=c(()=>{"use strict";jB();ld();Sy();Ro.displayName="SearchableChipSelect.Item";is.displayName="SearchableChipSelect.ChipWithRemove";WB=Object.assign(UB,{Item:Ro,ChipWithRemove:is})});var $B,qB=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='9288655a74']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","9288655a74"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .z201UG-input-wrapper {
    padding-top: calc(2 * var(--wpds-dimension-gap-xs));
    padding-inline: calc(2 * var(--wpds-dimension-gap-xs));
    padding-bottom: var(--wpds-dimension-gap-xs);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}$B={"input-wrapper":"z201UG-input-wrapper"}});var YB,X_,Nn,KB,XB=c(()=>{"use strict";YB=a(I(),1),X_=a(Xe(),1);_y();qB();Nn=a(C(),1),KB=(0,YB.forwardRef)(function({children:t,creatableItem:o,emptyContent:n=(0,X_.__)("No results found.","wpds"),items:r,triggerContent:i,searchPlaceholder:s=(0,X_.__)("Search","wpds"),"aria-label":l,"aria-labelledby":d,"aria-describedby":p,...u},m){return(0,Nn.jsxs)(mm,{items:o?[...r??[],o]:r,...u,children:[(0,Nn.jsx)($_,{ref:m,"aria-label":l,"aria-labelledby":d,"aria-describedby":p,children:i}),(0,Nn.jsxs)(um,{children:[(0,Nn.jsx)("div",{className:$B["input-wrapper"],children:(0,Nn.jsx)(sm,{placeholder:s})}),(0,Nn.jsx)(rm,{children:n}),(0,Nn.jsxs)(cm,{children:[(0,Nn.jsx)(lm,{children:(0,Nn.jsx)(nm,{children:(g,...h)=>g.value===o?.value?null:t?t(g,...h):(0,Nn.jsx)(Ro,{value:g,disabled:g.disabled,children:g.label},g.value)})}),o&&(0,Nn.jsx)(dm,{children:(0,Nn.jsx)(Ro,{variant:"creatable",value:o,disabled:o.disabled,children:o.label})})]})]})]})})});var ZB,QB=c(()=>{"use strict";XB();ld();Ro.displayName="SearchableSelect.Item";ZB=Object.assign(KB,{Item:Ro})});var JB=c(()=>{"use strict"});var ez,tz,LUe,oz=c(()=>{"use strict";$R();ez=a(I(),1),tz=a(C(),1),LUe=(0,ez.forwardRef)(function(t,o){return(0,tz.jsx)(GR,{ref:o,...t})})});var nz,gm,rz,iz=c(()=>{"use strict";rn();Se();nz=a(I(),1);lt();_t();Mn();gi();gm=a(C(),1),rz=(0,nz.forwardRef)(function({className:t,value:o,size:n,children:r=o,...i},s){return(0,gm.jsxs)(tt.Item,{className:K(No["box-sizing"],ft.item,ft["is-default"],ft[`is-size-${n}`],t),value:o,ref:s,...i,children:[(0,gm.jsx)(Qe,{icon:Ha,className:K(ft["item-indicator-icon"]),size:n==="small"?20:24}),(0,gm.jsx)(tt.ItemText,{children:r})]})})});var sz,az=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='8328fb9d4c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","8328fb9d4c"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .wLaC4W-positioner {
    z-index: var(--wp-ui-select-z-index, initial);
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}sz={positioner:"wLaC4W-positioner"}});var cz,lz,bc,dz,pz=c(()=>{"use strict";rn();Se();cz=a(I(),1),lz=a(gs(),1);Mn();gi();az();wy();bc=a(C(),1),dz=(0,cz.forwardRef)(function({className:t,children:o,style:n,...r},i){return(0,bc.jsx)(tt.Portal,{children:(0,bc.jsx)(tt.Positioner,{...cd,alignItemWithTrigger:!1,style:n,className:K(No["box-sizing"],sz.positioner,t),children:(0,bc.jsx)(lz.ThemeProvider,{children:(0,bc.jsx)(tt.Popup,{ref:i,className:ft.popup,...r,children:(0,bc.jsx)(tt.List,{className:ft.list,children:(0,bc.jsx)("div",{className:ft["list-scrollable-container"],children:o})})})})})})})});function uz(e){return(0,mz.jsx)(tt.Root,{...e})}var mz,fz=c(()=>{"use strict";rn();mz=a(C(),1)});var gz,dd,hz,bz=c(()=>{"use strict";rn();Se();gz=a(I(),1);lt();_t();Ju();G_();uc();dd=a(C(),1),hz=(0,gz.forwardRef)(function({className:t,size:o,variant:n,children:r,...i},s){return(0,dd.jsx)(hi,{className:K(Ks["outset-ring--focus-within-except-active"],Yn["trigger-wrapper"],n==="minimal"&&Yn["is-minimal"],t),size:o,isBorderless:n==="minimal",children:(0,dd.jsxs)(tt.Trigger,{...i,className:K(Yn.trigger,n==="minimal"&&Yn["is-minimal"]),"data-can-disable-input-layout":!0,ref:s,children:[(0,dd.jsx)(tt.Value,{className:l=>K(Yn["trigger-value"],l.value===""&&Yn["is-placeholder"]),children:r}),(0,dd.jsx)(Qe,{className:Yn["trigger-caret"],icon:ji,size:18})]})})})});var Qs={};Mt(Qs,{Item:()=>rz,Popup:()=>dz,Root:()=>uz,Trigger:()=>hz});var xz=c(()=>{"use strict";iz();pz();fz();bz()});var yz=c(()=>{"use strict"});var Z_,vz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ebd663f12b']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ebd663f12b"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .kPFboG-wrapper {
    --wp-ui-textarea-min-height: 40px;
  }

  .kPFboG-textarea {
    min-height: calc(var(--wp-ui-textarea-min-height) - 2px);
    resize: vertical;
  }
}

@layer wp-ui-compositions {
  .kPFboG-wrapper {
    --wp-ui-input-padding-block: 9.9px;
    height: auto;
    line-height: 1.4;
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}Z_={textarea:"kPFboG-textarea",wrapper:"kPFboG-wrapper"}});var Iy,Q_,bte,yje,wz=c(()=>{"use strict";Se();Iy=a(I(),1);mr();vz();tm();Q_=a(C(),1),bte=(e,t)=>{if(e)return function(n){return typeof e=="function"?e(Je(n,t)):(0,Iy.cloneElement)(e,Je(n,t))}},yje=(0,Iy.forwardRef)(function({className:t,defaultValue:o,disabled:n,onValueChange:r,render:i,rows:s=4,style:l,value:d,...p},u){return(0,Q_.jsx)(mc,{className:K(Z_.wrapper,t),style:l,render:bte(i||(m=>(0,Q_.jsx)("textarea",{...m})),{className:Z_.textarea,ref:u,rows:s,...p}),value:d,defaultValue:o,onValueChange:r,disabled:n})})});var Js=c(()=>{"use strict";AH();MH();LH();_y();FB();HB();GB();QB();tm();uc();JB();oz();xz();yz();wz()});var Cz,Rz,hm,J_=c(()=>{"use strict";Cz=a(I(),1);Js();Rz=a(C(),1),hm=(0,Cz.forwardRef)(function(t,o){return(0,Rz.jsx)(hr.Item,{ref:o,...t})})});var eE,Sz=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='eb93bbfb90']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","eb93bbfb90"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities, wp-ui-components;

@layer wp-ui-compositions {
  .kb1auG-popup {
    &.kb1auG-hide-when-empty[data-empty] {
      display: none;
    }
  }
}

@layer wp-ui-overrides;
`)),document.head.appendChild(e)}eE={"hide-when-empty":"kb1auG-hide-when-empty",popup:"kb1auG-popup"}});var _z,Ez,Kn,kz,Iz=c(()=>{"use strict";Se();_z=a(I(),1),Ez=a(Xe(),1);Js();J_();Sz();Kn=a(C(),1),kz=(0,_z.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,placeholder:s,emptyContent:l=(0,Ez.__)("No results found.","wpds"),render:d,...p},u){return(0,Kn.jsxs)(bo.Root,{className:t,children:[(0,Kn.jsx)(bo.Label,{children:r}),(0,Kn.jsxs)(hr.Root,{items:n,...p,children:[(0,Kn.jsx)(hr.Input,{ref:u,placeholder:s,render:d}),(0,Kn.jsxs)(hr.Popup,{className:K(eE.popup,l===!1&&eE["hide-when-empty"]),children:[l!==!1&&(0,Kn.jsx)(hr.Empty,{children:l}),(0,Kn.jsx)(hr.List,{children:(0,Kn.jsx)(hr.ListBody,{children:(0,Kn.jsx)(hr.Collection,{children:o||(m=>(0,Kn.jsx)(hm,{value:m,disabled:m.disabled,children:m.label},m.value))})})})]})]}),i&&(0,Kn.jsx)(bo.Description,{children:i})]})})});var zje,Pz=c(()=>{"use strict";Iz();J_();hm.displayName="AutocompleteControl.Item";zje=Object.assign(kz,{Item:hm})});var Tz=c(()=>{"use strict"});var Az=c(()=>{"use strict"});var Mz=c(()=>{"use strict"});var Nz,xc,Dz,Oz=c(()=>{"use strict";Nz=a(I(),1);Js();xc=a(C(),1),Dz=(0,Nz.forwardRef)(function({className:t,label:o,description:n,...r},i){return(0,xc.jsxs)(bo.Root,{className:t,children:[(0,xc.jsx)(bo.Label,{children:o}),(0,xc.jsx)(bo.Control,{render:(0,xc.jsx)(WB,{ref:i,...r})}),n&&(0,xc.jsx)(bo.Description,{children:n})]})})});var Zje,Lz=c(()=>{"use strict";Oz();ld();Sy();Ro.displayName="SearchableChipSelectControl.Item";is.displayName="SearchableChipSelectControl.ChipWithRemove";Zje=Object.assign(Dz,{Item:Ro,ChipWithRemove:is})});var Vz,yc,Fz,Hz=c(()=>{"use strict";Vz=a(I(),1);Js();yc=a(C(),1),Fz=(0,Vz.forwardRef)(function({className:t,label:o,description:n,...r},i){return(0,yc.jsxs)(bo.Root,{className:t,children:[(0,yc.jsx)(bo.Label,{children:o}),(0,yc.jsx)(bo.Control,{render:(0,yc.jsx)(ZB,{ref:i,...r})}),n&&(0,yc.jsx)(bo.Description,{children:n})]})})});var nWe,Bz=c(()=>{"use strict";Hz();ld();Ro.displayName="SearchableSelectControl.Item";nWe=Object.assign(Fz,{Item:Ro})});var Py,tE,zz,oE=c(()=>{"use strict";Py=a(I(),1),tE=(0,Py.createContext)(void 0),zz=()=>(0,Py.useContext)(tE)});var Uz,jz,bm,nE=c(()=>{"use strict";Uz=a(I(),1);Js();oE();jz=a(C(),1),bm=(0,Uz.forwardRef)(function({size:t,...o},n){let r=zz(),i=t??r;return(0,jz.jsx)(Qs.Item,{size:i,ref:n,...o})})});var Wz,bi,Gz,$z=c(()=>{"use strict";Wz=a(I(),1);Js();oE();nE();bi=a(C(),1),Gz=(0,Wz.forwardRef)(function({className:t,children:o,items:n,label:r,description:i,size:s="default",triggerContent:l,...d},p){return(0,bi.jsxs)(bo.Root,{className:t,children:[(0,bi.jsx)(bo.Label,{children:r}),(0,bi.jsxs)(Qs.Root,{items:n,inputRef:p,...d,children:[(0,bi.jsx)(Qs.Trigger,{size:s,children:l}),(0,bi.jsx)(Qs.Popup,{children:(0,bi.jsx)(tE.Provider,{value:s,children:o||n?.map(u=>(0,bi.jsx)(bm,{value:u.value,label:u.label,disabled:u.disabled,children:u.label},u.value))})})]}),i&&(0,bi.jsx)(bo.Description,{children:i})]})})});var gWe,qz=c(()=>{"use strict";$z();nE();bm.displayName="SelectControl.Item";gWe=Object.assign(Gz,{Item:bm})});var Yz=c(()=>{"use strict"});var Xz=Ct((xWe,Kz)=>{"use strict";Kz.exports=window.wp.htmlEntities});var Zz=c(()=>{"use strict"});var Qz=c(()=>{"use strict";Js();Pz();Tz();Az();Mz();Lz();Bz();qz();Yz();Zz()});var Jz=c(()=>{"use strict"});var eU=c(()=>{"use strict"});var tU=c(()=>{"use strict"});var rE,oU=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='ab484dd156']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","ab484dd156"),e.appendChild(document.createTextNode(`@layer wp-ui-utilities;

@layer wp-ui-components {
  .xytQ5q-positioner {
    z-index: var(--wp-ui-tooltip-z-index, initial);
  }

  .xytQ5q-popup {
    background-color: var(--wpds-color-background-surface-neutral-strong);
    padding: var(--wpds-dimension-gap-xs)
			calc(2 * var(--wpds-dimension-gap-xs));
    border-radius: var(--wpds-border-radius-sm);
    font-family: var(--wpds-typography-font-family-body);
    font-size: var(--wpds-typography-font-size-sm);
    color: var(--wpds-color-foreground-content-neutral);
    line-height: 1.4;
    box-shadow: 0 1px 2px #0000000d, 0 2px 3px #0000000a, 0 6px 6px #00000008, 0 8px 8px #00000005;
  }
}

@layer wp-ui-compositions, wp-ui-overrides;
`)),document.head.appendChild(e)}rE={popup:"xytQ5q-popup",positioner:"xytQ5q-positioner"}});var nU,rU,xm,iU,sU=c(()=>{"use strict";nU=a(I(),1);Se();Lr();rU=a(gs(),1);gi();oU();xm=a(C(),1),iU=(0,nU.forwardRef)(function({align:t="center",side:o="bottom",sideOffset:n=4,children:r,className:i,style:s,...l},d){return(0,xm.jsx)(to.Portal,{children:(0,xm.jsx)(to.Positioner,{align:t,side:o,sideOffset:n,style:s,className:K(No["box-sizing"],i,rE.positioner),children:(0,xm.jsx)(rU.ThemeProvider,{color:{background:"#1e1e1e"},children:(0,xm.jsx)(to.Popup,{ref:d,className:rE.popup,...l,children:r})})})})})});var aU,lU,cU,dU=c(()=>{"use strict";aU=a(I(),1);Lr();lU=a(C(),1),cU=(0,aU.forwardRef)(function({children:t,...o},n){return(0,lU.jsx)(to.Trigger,{ref:n,...o,children:t})})});function pU(e){return(0,uU.jsx)(to.Root,{...e})}var uU,mU=c(()=>{"use strict";Lr();uU=a(C(),1)});function fU({children:e,...t}){return(0,gU.jsx)(to.Provider,{...t,children:e})}var gU,hU=c(()=>{"use strict";Lr();gU=a(C(),1)});var vc={};Mt(vc,{Popup:()=>iU,Provider:()=>fU,Root:()=>pU,Trigger:()=>cU});var bU=c(()=>{"use strict";sU();dU();mU();hU()});var br=c(()=>{"use strict";NF();MF();DF();Qz();Jz();eU();Ry();tU();bU()});var oo=Ct((QWe,xU)=>{"use strict";xU.exports=window.wp.components});var Ty=Ct((JWe,yU)=>{"use strict";yU.exports=window.wp.commands});var Ay=Ct((eGe,vU)=>{"use strict";vU.exports=window.wp.notices});var iE=Ct((tGe,wU)=>{"use strict";wU.exports=window.wp.plugins});function vte(e=[],t){switch(t.type){case"REGISTER_ROUTE":return[...e,t.route];case"UNREGISTER_ROUTE":return e.filter(o=>o.path!==t.path)}return e}function wte(e=[],t){switch(t.type){case"REGISTER_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_MENU_ITEM":return e.filter(o=>o.id!==t.id);case"UPDATE_MENU_ITEM":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function Cte(e=[],t){switch(t.type){case"REGISTER_SITE_HUB_HELP_MENU_ITEM":return[...e,t.menuItem];case"UNREGISTER_SITE_HUB_HELP_MENU_ITEM":return e.filter(o=>o.id!==t.id)}return e}function Rte(e=[],t){switch(t.type){case"SET_DASHBOARD_WIDGET_TYPES":return t.widgets}return e}function Ste(e=[],t){switch(t.type){case"SET_DASHBOARD_DEFAULT_LAYOUT":return t.widgets}return e}function _te(e=CU,t){switch(t.type){case"SET_DASHBOARD_CONTEXT":return{...CU,...t.context}}return e}function Ete(e=[],t){switch(t.type){case"SET_NUDGES":return t.nudges}return e}function kte(e=[],t){switch(t.type){case"REGISTER_DASHBOARD_NOTICE":return e.find(n=>n.id===t.notice.id)?e.map(n=>n.id===t.notice.id?t.notice:n):[...e,t.notice];case"UNREGISTER_DASHBOARD_NOTICE":return e.filter(o=>o.id!==t.id);case"UPDATE_DASHBOARD_NOTICE":return e.map(o=>o.id===t.id?{...o,...t.changes}:o)}return e}function Ite(e=[],t){switch(t.type){case"REGISTER_MODAL":return[...e,t.modal];case"UNREGISTER_MODAL":return e.filter(o=>o.id!==t.id)}return e}var RU,CU,SU,_U=c(()=>{"use strict";RU=a(st(),1);CU={logout_url:"/wp-login.php?action=logout",partner:{slug:"",dashboard_url:"",dashboard_name:""}};SU=(0,RU.combineReducers)({routes:vte,menuItems:wte,metaMenuItems:Cte,dashboardWidgetTypes:Rte,dashboardDefaultLayout:Ste,dashboardContext:_te,nudges:Ete,dashboardNotices:kte,modals:Ite})});var sE={};Mt(sE,{registerDashboardNotice:()=>Hte,registerMenuItem:()=>Ate,registerModal:()=>jte,registerRoute:()=>Pte,registerSiteHubHelpMenuItem:()=>Mte,setDashboardContext:()=>Vte,setDashboardDefaultLayout:()=>Ute,setDashboardWidgetTypes:()=>Lte,setNudges:()=>Fte,unregisterDashboardNotice:()=>Bte,unregisterMenuItem:()=>Dte,unregisterModal:()=>Wte,unregisterRoute:()=>Tte,unregisterSiteHubHelpMenuItem:()=>Nte,updateDashboardNotice:()=>zte,updateMenuItem:()=>Ote});function Pte(e){return{type:"REGISTER_ROUTE",route:e}}function Tte(e){return{type:"UNREGISTER_ROUTE",path:e}}function Ate(e,t){return{type:"REGISTER_MENU_ITEM",menuItem:{id:e,...t}}}function Mte(e,t){return{type:"REGISTER_SITE_HUB_HELP_MENU_ITEM",menuItem:{id:e,...t}}}function Nte(e){return{type:"UNREGISTER_SITE_HUB_HELP_MENU_ITEM",id:e}}function Dte(e){return{type:"UNREGISTER_MENU_ITEM",id:e}}function Ote(e,t){return{type:"UPDATE_MENU_ITEM",id:e,changes:t}}function Lte(e){return{type:"SET_DASHBOARD_WIDGET_TYPES",widgets:e}}function Vte(e){return{type:"SET_DASHBOARD_CONTEXT",context:e}}function Fte(e){return{type:"SET_NUDGES",nudges:e}}function Hte(e){return{type:"REGISTER_DASHBOARD_NOTICE",notice:e}}function Bte(e){return{type:"UNREGISTER_DASHBOARD_NOTICE",id:e}}function zte(e,t){return{type:"UPDATE_DASHBOARD_NOTICE",id:e,changes:t}}function Ute(e){return{type:"SET_DASHBOARD_DEFAULT_LAYOUT",widgets:e}}function jte(e){return{type:"REGISTER_MODAL",modal:e}}function Wte(e){return{type:"UNREGISTER_MODAL",id:e}}var EU=c(()=>{"use strict"});function kU(e){let t=new Map,o=[];e.forEach(r=>{t.set(r.id,{id:r.id,to:r.to,icon:r.icon,label:r.label,badge:r.badge,parent_type:r.parent_type,section:r.section,sectionLabel:r.sectionLabel,children:[],callback:r.callback})}),e.forEach(r=>{let i=t.get(r.id);if(i)if(r.parent){let s=t.get(r.parent);s&&(s.children=s.children||[],s.children.push(i))}else o.push(i)});let n=r=>(r.children&&r.children.length>0&&(r.children=r.children.map(n)),r.children&&r.children.length===0&&delete r.children,r);return o.map(n)}var IU=c(()=>{"use strict"});var aE={};Mt(aE,{getCurrentNudge:()=>Zte,getDashboardContext:()=>Yte,getDashboardDefaultLayout:()=>Kte,getDashboardNotices:()=>ooe,getDashboardWidgetTypes:()=>qte,getMenuItems:()=>$te,getMetaMenuItems:()=>eoe,getModals:()=>noe,getNudgeByType:()=>Qte,getNudges:()=>Xte,getRoutes:()=>Gte,getSettingsRoute:()=>toe});function Gte(e){return e.routes}function $te(e){return e.menuItems}function qte(e){return e.dashboardWidgetTypes}function Yte(e){return e.dashboardContext}function Kte(e){return e.dashboardDefaultLayout}function Xte(e){return e.nudges}function Zte(e){return e.nudges?.[0]??null}function Qte(e,t){return e.nudges?.find(n=>n.type===t)??null}function toe(e){return e.metaMenuItems.find(o=>o.id==="settings")?.to}function ooe(e){return e.dashboardNotices}function noe(e){return e.modals}var PU,Jte,eoe,TU=c(()=>{"use strict";PU=a(st(),1);IU();Jte=[],eoe=(0,PU.createSelector)((e,t)=>kU(e.metaMenuItems).find(({id:r})=>r===t)?.children??Jte,e=>[e.metaMenuItems])});var My,roe,ioe,Ve,Xn=c(()=>{"use strict";My=a(st(),1);_U();EU();TU();roe="spacepress-admin",ioe={reducer:SU,actions:sE,selectors:aE},Ve=(0,My.createReduxStore)(roe,ioe);(0,My.register)(Ve)});var JU=Ct((d$e,QU)=>{"use strict";QU.exports=window.wp.keycodes});function uE(){let e=document.createElement("div");e.hidden=!0;let t=["bg","card","popover","fg","field","muted","muted-hover","muted-fg","ring","primary","primary-fg","primary-hover","destructive","destructive-fg","destructive-text","destructive-soft","warning-text","warning-soft","destructive-hover","error-text","error-soft"];for(let n of t){let r=document.createElement("span"),i=n==="destructive-hover"?"var(--wpds-color-background-interactive-error-strong-active)":`var(--sp-${n})`;r.style.color=`color(from ${i} srgb r g b)`,e.append(r)}document.body.append(e);let o={};for(let[n,r]of t.entries()){let{color:i}=getComputedStyle(e.children[n]),s=/^color\(srgb (.+)\)$/.exec(i)?.[1];s&&(o[r]=s.split(/[ /]+/).map(Number))}return e.remove(),t.every(n=>o[n]?.every(Number.isFinite))?o:null}function mE(e,t){let o=e[3]??1;return e.slice(0,3).map((n,r)=>n*o+t[r]*(1-o))}function ej(e){let[t,o,n]=e.map(r=>{let i=Math.max(0,Math.min(1,r));return i<=.04045?i/12.92:((i+.055)/1.055)**2.4});return .2126*t+.7152*o+.0722*n}function as(e,t,o=4.5){let n=ej(mE(e,t)),r=ej(t);return(Math.max(n,r)+.05)/(Math.min(n,r)+.05)>=o}function tj(e){let t=uE();if(!t){e();return}let o=!1;for(let m of["primary","destructive"]){let g=t[m+"-fg"],h=t[m];((h[3]??1)<1||!as(g,h)||!as(g,t[m+"-hover"]))&&(e(m,m+"-foreground"),m==="destructive"&&(o=!0))}let n=o?uE():t;if(!n){e();return}let r=[n.bg,n.card,n.popover],i=m=>["field","muted","muted-hover"].filter(g=>r.some(h=>{let b=mE(m[g],h);return!as(m.fg,b)||!as(m["muted-fg"],b)})),s=i(n),l=m=>r.every(g=>as(m["muted-fg"],g)),d=r.every(m=>(m[3]??1)===1&&as(n.fg,m)&&as(n.ring,m,3));if(d&&(s.length||!l(n))){e("muted-foreground",...s);let m=uE();d=!!m&&l(m)&&!i(m).length}let p=m=>r.every(g=>{let h=n[m+"-text"];return as(h,g)&&as(h,mE(n[m+"-soft"],g))}),u=!p("destructive");u&&e("destructive-text","destructive-soft"),(!d||!p("warning")||u&&!p("error"))&&e("background","foreground","card","popover","field","muted","muted-hover","muted-foreground","ring","destructive-text","destructive-soft")}var oj=c(()=>{"use strict"});import{HOST_THEME_PRESETS as yoe,setHostThemeColorSettings as voe}from"@spacepress-admin/admin-toolkit";function So(){return oa}function rj(e){return e==="light"||e==="dark"?e:void 0}function Coe(e){return typeof e=="string"&&e.length<=256&&/^[a-z0-9#(),.%+/\s-]+$/i.test(e)&&!/\b(?:url|var|attr|env|light-dark|currentcolor|inherit|initial|revert|unset)\b/i.test(e)&&CSS.supports("color",e)}function ij(e,t){fE=e,voe(e?yoe[e]:void 0);let o=document.documentElement;o.classList.toggle("sp-admin-theme-dark",e==="dark"),o.classList.toggle("sp-admin-theme-light",e==="light"),o.style.colorScheme=e??"";for(let n of nj){let r=`--sp-admin-${n}`,i=t&&typeof t=="object"&&Object.hasOwn(t,n)?Reflect.get(t,n):void 0;Coe(i)?(o.style.setProperty(r,i),Fy.add(r)):Fy.delete(r)&&o.style.removeProperty(r)}Fy.size&&tj((...n)=>{for(let r of n.length?n:nj){let i=`--sp-admin-${r}`;Fy.delete(i)&&o.style.removeProperty(i)}})}function gE(){let e=new URLSearchParams;return oa&&(e.set("embed","1"),fE&&e.set("theme",fE)),e}function aj(e){if(!oa)return e;let t=new URL(e,window.location.origin);for(let[o,n]of gE())t.searchParams.set(o,n);return`${t.pathname}${t.search}${t.hash}`}function hE(e){let t=new URL(e,window.location.origin);for(let o of woe)t.searchParams.delete(o);return`${t.pathname}${t.search}${t.hash}`}function bE(e){window.parent!==window&&window.parent.postMessage(e,"*")}function cj(e){oa&&(bE({type:sj?"spacepress:route":"spacepress:ready",route:e}),sj=!0)}function lj(e){oa&&bE({type:"spacepress:title",title:e})}function dj(e){oa&&bE({type:"spacepress:dirty",dirty:e})}function pj(e){oa=e.embed===!0,oa&&(document.documentElement.classList.add("is-embedded"),ij(rj(e.theme)),window.addEventListener("message",t=>{if(t.source!==window.parent||window.parent===window)return;let o=t.data;if(!o||typeof o!="object"||o.type!=="spacepress:theme")return;let{theme:n,colors:r}=o,i=rj(n);i&&ij(i,r)}))}var woe,nj,oa,fE,Fy,sj,vi=c(()=>{"use strict";oj();woe=["embed","theme"],nj=["background","foreground","muted","muted-hover","muted-foreground","card","popover","field","border","input","ring","primary","primary-foreground","destructive","destructive-foreground","destructive-text","destructive-soft"],oa=!1,Fy=new Set;sj=!1});function mj(){return{mountPath:"/wp-admin/new",adminUrl:`${window.location.origin}/wp-admin/`}}function Roe(e){let t=new URL(e,window.location.origin).pathname;return t.length>1?t.replace(/\/+$/,""):"/"}function fj(e){let t=mj();if(typeof e.mount_url=="string"&&e.mount_url&&(t.mountPath=Roe(e.mount_url)),typeof e.admin_url=="string"&&e.admin_url){let o=new URL(e.admin_url,window.location.origin);t.adminUrl=o.href.endsWith("/")?o.href:`${o.href}/`}uj=t}function Cm(){return uj??mj()}var uj,Rm=c(()=>{"use strict"});function xE(e){let t=[];for(let o of e.split("/"))if(!(!o||o===".")){if(o===".."){t.pop();continue}t.push(o)}return`/${t.join("/")}`}function bj(e){try{return decodeURIComponent(e)}catch{return e}}function xj(e,t){let o=xE(bj(t)).toLowerCase().replace(/\/+$/,"");if(!o)return!1;let n=e.toLowerCase();return n===o||n.startsWith(`${o}/`)}function yj(){let e=["/wp-admin"],{mountPath:t,adminUrl:o}=Cm();t&&e.push(t);try{let n=new URL(o,window.location.origin).pathname;n&&e.push(n)}catch{}return e}function Sm(e){if(typeof e!="string")return null;let t=e.trim();if(!t||t.length>Soe||!t.startsWith("/")||t.startsWith("//")||gj.test(t))return null;let o=t.split(/[?#]/,1)[0]??"";if(_oe.test(o))return null;let n;try{n=decodeURIComponent(o)}catch{return null}if(hj.test(o)||hj.test(n)||gj.test(n))return null;let r=xE(n);for(let i of yj())if(xj(r,i))return null;return t}function Eoe(e){let t=new URLSearchParams(e),o=Sm(t.get("return"));if(o)return o;let n=t.get("p");if(n)try{let r=new URL(n,"http://localhost");return Sm(r.searchParams.get("return"))}catch{return null}return null}function koe(){let e=window.history.state;return!e||typeof e!="object"?null:Sm(e[Hy])}function yE(e,t=ud){return!t||So()?e:{...e&&typeof e=="object"?e:{},[Hy]:t}}function Ioe(e=ud){if(!(!e||So()))try{let t=window.history.state&&typeof window.history.state=="object"?window.history.state:{};if(t[Hy]===e)return;window.history.replaceState({...t,[Hy]:e},"")}catch{}}function vj(e={}){if(So()){ud=null;return}let t=Sm(e.return_path)??Eoe(window.location.search);if(t){ud=t,Ioe(t);return}ud=koe()}function Sc(){return ud}function wj(e,t){let o=e??"/",n=Sm(t);if(!n)return o;try{let r=new URL(o,window.location.origin),i=new URL(n,r.origin);if(i.origin!==r.origin)return o;let s=xE(bj(i.pathname));for(let l of yj())if(xj(s,l))return o;return i.href}catch{return o}}function vE(e){let t=new URL(e,window.location.origin);return t.searchParams.has("return")?(t.searchParams.delete("return"),`${t.pathname}${t.search}${t.hash}`):e}var Hy,Soe,gj,_oe,hj,ud,_m=c(()=>{"use strict";vi();Rm();Hy="spAdminReturnPath",Soe=1024,gj=/[\\\x00-\x20\x7f]/,_oe=/%(?![0-9a-fA-F]{2})/,hj=/(?:^|\/)\.\.(?:\/|$)/,ud=null});function Joe(e){return PE.add(e),()=>PE.delete(e)}function Gy(){return(0,Hj.useSyncExternalStore)(Joe,()=>sa)}function Im(e){sa&&window.parent.postMessage({type:"spacepress:navigate",action:e},sa.origin)}function TE(e){sa&&window.parent.postMessage({type:"spacepress:editor",active:e},sa.origin)}function Bj(e){if(!So()||window.parent===window)return;let t=o=>{if(o.source!==window.parent||!o.origin||o.origin==="null")return;let n=o.data;if(!(!n||typeof n!="object"||!("type"in n)))if(n.type==="spacepress:shell"&&"compact"in n&&typeof n.compact=="boolean"){sa={origin:o.origin,compact:n.compact};for(let r of PE)r();window.parent.postMessage({type:"spacepress:shell-ready"},o.origin)}else n.type==="spacepress:editor-commands"&&sa?.origin===o.origin&&e()};return window.addEventListener("message",t),()=>{window.removeEventListener("message",t),sa=void 0}}var Hj,sa,PE,AE=c(()=>{"use strict";Hj=a(I(),1);vi();PE=new Set});var Yy=Ct((Cqe,$j)=>{"use strict";$j.exports=window.wp.hooks});var aa=Ct((Pqe,Kj)=>{"use strict";Kj.exports=window.wp.editor});var Zj=Ct((Tqe,Xj)=>{"use strict";Xj.exports=window.wp.mediaUtils});var Qj=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='3a55a5ed54']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","3a55a5ed54"),e.appendChild(document.createTextNode(`.post-picker__drop-zone .components-drop-zone__content {
  color: #2f2f2f;
  background-color: #f0f0f0e6;
}
`)),document.head.appendChild(e)}});import{unlock as wne,viewToQuery as Cne}from"@spacepress-admin/admin-toolkit";function Rne(e){return typeof e=="object"&&e!==null&&"default"in e&&typeof e.default=="function"}function kne({currentSelection:e,postType:t,queryParams:o,onSelect:n,multiple:r,itemListLabel:i=(0,Ky.__)("Posts list","spacepress-admin"),usePostFields:s,DataViewsPicker:l}){let[d,p]=(0,Qn.useState)(e),u=(0,Xy.useRegistry)(),{record:m,hasResolved:g}=(0,Tc.useEntityRecord)("root","postType",t),h=(0,Xy.useSelect)(T=>T(Tc.store).canUser("create",{kind:"postType",name:t}),[t]),[b,y]=(0,Qn.useState)();(0,Qn.useEffect)(()=>{if(g&&!b){let T=m?.default_view??Jj;y({...T,type:"pickerGrid",layout:{}})}},[m?.default_view,g,b]);let f=(0,Qn.useMemo)(()=>b?Cne(b,t):{},[t,b]),v=(0,Qn.useMemo)(()=>({...f,...o}),[f,o]),{isLoading:x,fields:S}=s({postType:t}),{records:w,totalItems:R,totalPages:_,hasResolved:E}=_ne("postType",t,v,{enabled:g&&!!b}),P=(0,Qn.useMemo)(()=>[{id:"select",label:(0,Ky.__)("Select","spacepress-admin"),isPrimary:!0,async callback(){if(d.length===0)return;let T={...o,context:"edit",status:t==="attachment"?"inherit":"any",include:d,per_page:d.length,page:1},L=await u.resolveSelect(Tc.store).getEntityRecords("postType",t,T),k=r?L:L?.[0];k&&n(k)},supportsBulk:!!r}],[r,n,u,d,t,o]),M=(0,Qn.useCallback)(T=>{g&&y(T)},[y,g]);return(0,ca.jsxs)(ca.Fragment,{children:[h&&m&&"import_handler"in m&&(0,ca.jsx)(eW.DropZone,{onFilesDrop:T=>{let D=T,L=o?.media_type;if(L){let k=Array.isArray(L)?L:L.split(",");D=T.filter(A=>k.some(O=>A.type===O||A.type.startsWith(O.replace("*",""))))}D.length>0&&typeof m.import_handler=="string"&&import(m.import_handler).then(k=>{Rne(k)&&k.default(u,D)}).catch(k=>{console.error("Error loading import handler:",k)})},label:(0,Ky.__)("Drop files to upload","spacepress-admin"),className:"post-picker__drop-zone"}),(0,ca.jsx)(l,{data:w??[],fields:S,view:b??Jj,actions:P,defaultLayouts:{pickerGrid:{}},onChangeView:M,isLoading:!g||!E||x,paginationInfo:{totalItems:R??0,totalPages:_??0},selection:d,onChangeSelection:p,getItemId:Ene,itemListLabel:i})]})}var Qn,Tc,Ky,eW,Xy,ca,Sne,_ne,Ene,Jj,Ine,tW,oW=c(()=>{"use strict";Qn=a(I(),1),Tc=a(Fo(),1),Ky=a(Xe(),1),eW=a(oo(),1),Xy=a(st(),1);Qj();ca=a(C(),1);Sne=wne(Tc.privateApis),_ne=Sne.useEntityRecordsWithPermissions,Ene=e=>e.id.toString(),Jj={type:"pickerGrid",page:1,search:""};Ine=(0,Qn.lazy)(async()=>{let[{usePostFields:e},{DataViewsPicker:t}]=await Promise.all([import("@spacepress-admin/fields-next"),import("@spacepress-admin/dataviews")]);return{default:function(n){return(0,ca.jsx)(kne,{...n,usePostFields:e,DataViewsPicker:t})}}}),tW=Ine});var nW=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='451add02cc']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","451add02cc"),e.appendChild(document.createTextNode(`.components-popover__content:has(.dataviews-media-field__attached-to) {
  margin-bottom: 96px;
}

.components-popover__content:has(.dataviews-media-field__attached-to):has(.components-form-token-field__suggestions-list) {
  margin-bottom: 0;
}

.components-popover__content:has(.dataviews-media-field__attached-to) .components-form-token-field__suggestions-list {
  height: 96px;
  max-height: none;
}

.media-author-field__avatar {
  flex-shrink: 0;
  justify-content: left;
  align-items: center;
  width: 24px;
  height: 24px;
  display: flex;
  overflow: hidden;
}

.media-author-field__avatar img {
  object-fit: cover;
  opacity: 1;
  border-radius: 100%;
  width: 16px;
  height: 16px;
}

@media not (prefers-reduced-motion) {
  .media-author-field__avatar.is-loading img, .media-author-field__avatar.is-loaded img {
    transition: opacity .1s linear;
  }
}

.media-author-field__avatar.is-loading img {
  opacity: 0;
}

.media-author-field__avatar.is-loaded img {
  opacity: 1;
}

.media-author-field__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
  display: flex;
}

.media-author-field__icon svg {
  fill: currentColor;
  margin-left: -4px;
}

.media-author-field__name {
  text-overflow: ellipsis;
  overflow: hidden;
}

.dataviews-view-table .dataviews-media-field__filename, .dataviews-view-grid .dataviews-media-field__filename, .dataviews-view-list .dataviews-media-field__filename {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: top;
  max-inline-size: 15ch;
  display: inline-block;
  overflow: hidden;
}

.dataviews-media-field__media-thumbnail {
  align-items: center;
  height: 100%;
  display: flex;
  position: relative;
}

@media not (prefers-reduced-motion) {
  .dataviews-media-field__media-thumbnail.is-loading img, .dataviews-media-field__media-thumbnail.is-loaded img {
    transition: opacity .1s linear;
  }
}

.dataviews-media-field__media-thumbnail.is-loading img {
  opacity: 0;
}

.dataviews-media-field__media-thumbnail.is-loaded img {
  opacity: 1;
}

.dataviews-media-field__media-thumbnail--image {
  object-fit: cover;
  width: 100%;
  height: 100%;
  display: block;
}

.dataviews-media-field__media-thumbnail__stack {
  color: #757575;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
}

.dataviews-media-field__media-thumbnail--icon {
  color: #757575;
  fill: currentColor;
}

.dataviews-media-field__media-thumbnail__filename {
  box-sizing: border-box;
  text-align: center;
  width: 100%;
  font-family: var(--wpds-typography-font-family-body, -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", sans-serif);
  font-weight: var(--wpds-typography-font-weight-default, 400);
  font-size: var(--wpds-typography-font-size-sm, 12px);
  line-height: var(--wpds-typography-line-height-xs, 16px);
  padding: 0 16px;
  container-type: inline-size;
}

.dataviews-media-field__media-thumbnail__filename__truncate {
  margin-top: 4px;
}

@container (width <= 90px) {
  .dataviews-media-field__media-thumbnail__filename__truncate {
    display: none !important;
  }
}

fieldset.media-edit {
  border: 0;
  width: 100%;
  margin: 0;
  padding: 0;
}

fieldset.media-edit .components-base-control__label {
  color: #1e1e1e;
}

fieldset.media-edit .media-edit__description {
  font-size: 12px;
  line-height: 1.5;
}

fieldset.media-edit {
  container-type: inline-size;
}

fieldset.media-edit .media-edit__compact-group {
  border-radius: var(--wpds-border-radius-md, 4px);
  border: 1px dashed #949494;
}

fieldset.media-edit .media-edit__compact-group.is-single {
  border-radius: var(--wpds-border-radius-sm, 2px);
}

fieldset.media-edit .media-edit__compact-group.is-single .media-edit__picker-button {
  min-height: 38px;
}

fieldset.media-edit .media-edit__compact-group .media-edit__picker-button {
  border: 0;
}

fieldset.media-edit .media-edit__compact-group .media-edit__picker-button:focus-visible {
  outline: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) solid var(--focus-color, var(--wpds-color-stroke-focus, var(--wp-admin-theme-color, #3858e9)));
  outline-offset: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px));
  outline-offset: calc(var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) + 1px);
}

fieldset.media-edit .media-edit__compact-group .media-edit__compact:not(:last-child) {
  border-bottom: 1px solid #f0f0f0;
}

fieldset.media-edit .media-edit__compact .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__compact .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__compact {
  min-width: 0;
  position: relative;
}

fieldset.media-edit .media-edit__compact:hover .media-edit__compact-movers, fieldset.media-edit .media-edit__compact:focus-within .media-edit__compact-movers {
  opacity: 1;
}

fieldset.media-edit .media-edit__compact .media-edit__compact-movers {
  opacity: 0;
  pointer-events: none;
  z-index: 1;
  border-radius: var(--wpds-border-radius-sm, 2px);
  background: #fff;
  position: absolute;
  top: 50%;
  right: 8px;
  transform: translateY(-50%);
}

fieldset.media-edit .media-edit__compact .media-edit__compact-movers * {
  pointer-events: auto;
}

fieldset.media-edit .media-edit__picker-button:has(.media-edit__placeholder):not(.media-edit__expanded *) .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__picker-button:has(.media-edit__placeholder):not(.media-edit__expanded *) .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-sm, 2px);
  box-sizing: border-box;
  min-height: 40px;
  cursor: var(--wpds-cursor-control, pointer);
  border: 1px dashed #949494;
  align-items: center;
  gap: 8px;
  min-width: 0;
  padding: 4px 8px;
  display: flex;
  position: relative;
}

fieldset.media-edit .media-edit__picker-button:not(.has-attachment) {
  border-color: var(--wp-admin-theme-color);
  color: var(--wp-admin-theme-color);
}

fieldset.media-edit .media-edit__picker-button:not(.has-attachment):hover {
  background-color: color-mix(in srgb, var(--wp-admin-theme-color, #3858e9) 4%, transparent);
  color: var(--wp-admin-theme-color-darker-20);
  border-color: var(--wp-admin-theme-color-darker-20);
}

fieldset.media-edit .media-edit__picker-button:hover {
  color: var(--wp-admin-theme-color);
}

fieldset.media-edit .media-edit__picker-button[aria-disabled="true"] {
  opacity: .6;
  cursor: default;
}

fieldset.media-edit .media-edit__picker-button:focus-visible {
  outline: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px)) solid var(--focus-color, var(--wpds-color-stroke-focus, var(--wp-admin-theme-color, #3858e9)));
  outline-offset: var(--wpds-border-width-focus, var(--wp-admin-border-width-focus, 2px));
}

fieldset.media-edit .media-edit__picker-button .media-edit__picker-button-spinner {
  z-index: 1;
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

fieldset.media-edit .media-edit__filename, fieldset.media-edit .media-edit__placeholder {
  flex: 1;
  width: 100%;
  min-width: 0;
}

fieldset.media-edit .media-edit__placeholder {
  text-align: center;
}

fieldset.media-edit .media-edit__thumbnail {
  aspect-ratio: 1;
  border-radius: var(--wpds-border-radius-sm, 2px);
  background-image: repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0), repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0);
  background-position: 0 0, 4px 4px;
  background-size: 8px 8px;
  flex-shrink: 0;
  width: 24px;
}

fieldset.media-edit .media-edit__expanded {
  gap: 8px;
  display: grid;
}

fieldset.media-edit .media-edit__expanded.is-empty .components-drop-zone .components-drop-zone__content-inner {
  align-items: center;
  gap: 8px;
  display: flex;
}

fieldset.media-edit .media-edit__expanded.is-empty .components-drop-zone .components-drop-zone__content-inner .components-drop-zone__content-icon {
  margin: 0;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-preview {
  width: 100%;
  aspect-ratio: var(--media-edit-expanded-multiple-aspect-ratio, 3/2);
  border-radius: var(--wpds-border-radius-sm, 2px);
  justify-content: center;
  align-items: center;
  padding: 4px;
  display: flex;
  position: relative;
  overflow: hidden;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-preview .media-edit__expanded-preview-stack {
  width: 100%;
  height: 100%;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-overlay {
  opacity: 0;
  pointer-events: none;
  position: absolute;
  inset: 0;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-overlay * {
  pointer-events: auto;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-actions {
  border-radius: var(--wpds-border-radius-sm, 2px);
  background: #fff;
  position: absolute;
  top: 4px;
  right: 4px;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item {
  border-radius: var(--wpds-border-radius-md, 4px);
  min-width: 0;
  position: relative;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:hover .media-edit__expanded-overlay, fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:focus-within .media-edit__expanded-overlay {
  opacity: 1;
}

fieldset.media-edit .media-edit__expanded .media-edit__expanded-item:not(.has-preview-image) .media-edit__expanded-preview-stack {
  padding: 8px;
}

fieldset.media-edit .media-edit__expanded .media-edit__thumbnail {
  object-fit: cover;
  object-position: 50% 50%;
  background-image: repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0), repeating-linear-gradient(45deg, #e0e0e0 25%, #0000 25% 75%, #e0e0e0 75%, #e0e0e0);
  background-position: 0 0, 12px 12px;
  background-size: 24px 24px;
  width: 100%;
  height: 100%;
}

fieldset.media-edit .media-edit__expanded .media-edit__filename {
  text-align: center;
  flex: none;
}

fieldset.media-edit .media-edit__expanded .media-edit__picker-button-spinner svg {
  margin: 0;
}

fieldset.media-edit .media-edit__expanded.is-single {
  grid-template-columns: 1fr;
}

fieldset.media-edit .media-edit__expanded.is-single .media-edit__expanded-preview {
  aspect-ratio: 2;
}

fieldset.media-edit .media-edit__expanded .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-md, 4px);
}

fieldset.media-edit .media-edit__expanded.is-empty .media-edit__picker-button {
  border-radius: var(--wpds-border-radius-sm, 2px);
}

fieldset.media-edit .media-edit__expanded.is-multiple:not(.is-empty) {
  grid-template-columns: repeat(auto-fill, minmax(150px, 1fr));
}

@container (width <= 500px) {
  fieldset.media-edit .media-edit__expanded.is-multiple:not(.is-empty) {
    grid-template-columns: repeat(auto-fill, minmax(105px, 1fr));
  }
}

fieldset.media-edit .media-edit__expanded:not(.is-empty) .media-edit__picker-button {
  padding: 0;
}

fieldset.media-edit .media-edit__expanded:not(.is-empty) .media-edit__placeholder {
  aspect-ratio: var(--media-edit-expanded-multiple-aspect-ratio, 3/2);
  justify-content: center;
  align-items: center;
  display: flex;
}

.media-upload-modal .components-modal__header {
  padding-bottom: 8px;
}

.media-upload-modal .components-modal__frame.is-full-screen .components-modal__content {
  margin-bottom: 0;
}

.media-upload-modal .components-modal__content {
  padding: 0;
}

.media-upload-modal .dataviews-picker-wrapper > .dataviews__view-actions {
  padding-top: 8px;
}

.media-upload-modal .media-upload-modal__footer {
  background-color: inherit;
  z-index: 2;
  position: sticky;
  bottom: 0;
}

.media-upload-modal .media-upload-modal__footer.is-uploading .dataviews-picker-footer__bulk-selection {
  visibility: hidden;
}

.media-upload-modal .media-upload-modal__footer .dataviews-footer {
  z-index: auto;
  position: static;
}

.media-upload-modal .media-upload-modal__upload-status {
  background-color: var(--wp-dataviews-color-background, #fff);
  z-index: 1;
  align-items: center;
  gap: 8px;
  display: flex;
  position: absolute;
  top: 1px;
  bottom: 1px;
  left: 24px;
}

.media-upload-modal .media-upload-modal__upload-status .components-spinner {
  width: 16px;
  height: 16px;
  margin: 0;
}

.media-upload-modal__snackbar {
  bottom: var(--wpds-dimension-size-md, 32px);
  box-sizing: border-box;
  pointer-events: none;
  flex-direction: column;
  padding-inline: 16px;
  display: flex;
  position: fixed;
  left: 0;
  right: 0;
}

.media-upload-modal__snackbar .components-snackbar {
  margin-inline: auto;
}

.media-upload-modal__snackbar {
  z-index: 200000;
}

.media-upload-modal__snackbar > div {
  transform-origin: 0 !important;
  transform: none !important;
}

.media-upload-modal__upload-status__popover .components-popover__content {
  width: 320px;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__header {
  justify-content: space-between;
  align-items: center;
  padding: 12px 16px;
  display: flex;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__header h3 {
  font-size: 13px;
  font-weight: var(--wpds-typography-font-weight-emphasis, 600);
  margin: 0;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__list {
  max-height: 200px;
  margin: 0;
  padding: 0 0 4px;
  list-style: none;
  overflow-y: auto;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__item {
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
  margin-bottom: 0;
  padding: 8px 16px;
  display: flex;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__item .components-spinner {
  flex-shrink: 0;
  width: 16px;
  height: 16px;
  margin: 0;
}

.media-upload-modal__upload-status__popover .media-upload-modal__upload-status__filename {
  text-overflow: ellipsis;
  white-space: nowrap;
  flex: 1;
  min-width: 0;
  font-size: 12px;
  overflow: hidden;
}

.spacepress-admin-media-modal .components-modal__content > div:not(.components-modal__header) {
  height: 100%;
}
`)),document.head.appendChild(e)}});function zE({render:e,onSelect:t,allowedTypes:o,multiple:n,value:r}){let[i,s]=(0,Zy.useState)(!1),l=(0,cW.useRegistry)(),d=(0,Zy.useMemo)(()=>r?Array.isArray(r)?r.map(p=>p.toString()):[r.toString()]:[],[r]);return(0,wi.jsxs)(wi.Fragment,{children:[e({open:()=>s(!0)}),i&&(0,wi.jsx)(hd.Modal,{size:"fill",className:"spacepress-admin-media-modal",title:(0,Pm.__)("Media Library","spacepress-admin"),onRequestClose:()=>s(!1),headerActions:(0,wi.jsx)(hd.FormFileUpload,{accept:o?o.map(p=>`${p}/*`).join(","):"*",onChange:p=>{let u=p.target.files;if(u){let m=Array.from(u);import("@spacepress-admin/attachment-importer").then(({default:g})=>g(l,m)).catch(g=>{let h=g instanceof Error&&g.message?g.message:(0,Pm.__)("Failed to load media uploader.","spacepress-admin");l.dispatch(lW.store).createErrorNotice(h,{type:"snackbar",id:"media-upload-notice"})})}},multiple:!0,render:({openFileDialog:p})=>(0,wi.jsx)(hd.Button,{icon:z0,onClick:p,children:(0,Pm.__)("Upload","spacepress-admin")})}),children:(0,wi.jsx)(iW.Suspense,{fallback:null,children:(0,wi.jsx)(tW,{currentSelection:d,onSelect:p=>{Array.isArray(p)?t(p.map(u=>rW(u))):t(rW(p)),s(!1)},multiple:n,postType:"attachment",queryParams:{media_type:o},itemListLabel:(0,Pm.__)("Media list","spacepress-admin")})})})]})}var iW,sW,hd,Zy,aW,Pm,cW,lW,wi,rW,Qy=c(()=>{"use strict";iW=a(I(),1),sW=a(Yy(),1),hd=a(oo(),1),Zy=a(De(),1),aW=a(Zj(),1),Pm=a(Xe(),1);lt();cW=a(st(),1),lW=a(Ay(),1);oW();nW();wi=a(C(),1),rW=e=>({...(0,aW.transformAttachment)(e),type:e.media_type});(0,sW.addFilter)("editor.MediaUpload","core/editor/components/media-upload",()=>zE,10)});import{useEntityValidity as Pne}from"@spacepress-admin/admin-toolkit";import{useParams as dW}from"@wordpress/route";function Tne(){let e=dW({from:"/collections/$collection/$slug",shouldThrow:!1}),t=dW({from:"/types/$type/new",shouldThrow:!1}),{postId:o,postType:n,creating:r}=(0,bd.useSelect)(i=>{let s=i(Tm.store),l=s.getCurrentPostId(),d=s.getCurrentPostType();return{postId:l,postType:d,creating:!!l&&d===t?.type&&s.isEditedPostNew()}},[t?.type]);return!o||!n||!r&&(!e?.collection||String(o)!==e.slug)?null:(0,Ac.jsx)(la.Suspense,{fallback:null,children:(0,Ac.jsx)(Mne,{collection:e?.collection,postType:n,id:String(o),editing:!r},`${n}/${o}`)})}function Ane({collection:e,postType:t,id:o,editing:n,schemaMod:r}){let{EditingObjects:i,Fields:s,useFieldDrafts:l,Loading:d,allowed:p,bootstrap:u,collectionSpec:m,defaults:g,fromNative:h,toNative:b,useLoad:y,object:f,map:v}=r,[x]=(0,la.useState)(()=>new i),{setIsEntityValid:S}=Pne(),{lockPostSaving:w,unlockPostSaving:R,lockPostAutosaving:_,unlockPostAutosaving:E}=(0,bd.useDispatch)(Tm.store),P=y(()=>m(e),[e]),{base:M,edited:T,pending:D}=(0,bd.useSelect)(z=>{let F=z(UE.store);return{base:F.getEntityRecord("postType",t,o),edited:F.getEditedEntityRecord("postType",t,o),pending:F.getEntityRecordEdits("postType",t,o)}},[t,o]),L=M&&T&&{...T,meta:{...v(f(M).meta??{}),...v(f(T).meta??{})}},{editEntityRecord:k}=(0,bd.useDispatch)(UE.store),A=P.kind==="ready"&&L?h(P.value,L):void 0;if(!n&&P.kind==="ready"&&A){let{role:z}=u(),F=g(P.value.columns,X=>p(X.create,z)),B=h(P.value,D??{});for(let[X,q]of Object.entries(F))A[X]==null&&!(X in B)&&(A[X]=q)}let O=P.kind==="ready"?[P.value.primaryKey,P.value.title??"",P.value.content??"",P.value.slug??"","status","publishedAt"]:[],V=l(P.kind==="ready"&&A?{fields:P.value.columns,values:A,objects:x,omit:O,editing:n}:void 0),Q=V.valid;return(0,la.useEffect)(()=>{let z=`spacepress-fields:${e}/${o}`;return S(Q),Q||(w(z),_(z)),()=>{R(z),E(z),S(!0)}},[Q,e,o,S,w,R,_,E]),L?(0,Ac.jsx)(Tm.PluginDocumentSettingPanel,{name:"spacepress-admin-content-fields",title:"Fields",children:P.kind!=="ready"?(0,Ac.jsx)(d,{state:P}):(0,Ac.jsx)(s,{fields:P.value.columns,editing:n,values:A??{},objects:x,jsonDrafts:V,omit:O,onChange:(z,F)=>{let B=b(P.value,{[z]:F});k("postType",t,o,{...B,...B.meta?{meta:{...v(f(D??{}).meta??{}),...f(B.meta??{})}}:{}})}})}):null}var la,pW,Tm,bd,UE,Ac,Mne,uW=c(()=>{"use strict";la=a(I(),1),pW=a(iE(),1),Tm=a(aa(),1),bd=a(st(),1),UE=a(Fo(),1),Ac=a(C(),1);Mne=(0,la.lazy)(async()=>{let e=await import("@spacepress-admin/schema");return{default:function(o){let n=o.collection??e.collectionForPostType(o.postType);return e.native(n)?.postType!==o.postType?null:(0,Ac.jsx)(Ane,{...o,collection:n,schemaMod:e})}}});(0,pW.registerPlugin)("spacepress-admin-content-fields",{render:Tne})});import{unlock as Nne}from"@spacepress-admin/admin-toolkit";var mW,fW=c(()=>{"use strict";mW=a(Yy(),1);(0,mW.addFilter)("spacepress.fieldBindingRevision","spacepress/editor",(e,t)=>{let o=Nne(t);return o.isRevisionsMode()?(o.getShownVersion??o.getCurrentRevision)()??null:void 0})});function One(e,t){let o="http://www.w3.org/2000/svg",n=e.createElementNS(o,"svg");n.setAttribute("aria-hidden","true");for(let r of["viewBox","width","height","class"]){let i=t.getAttribute(r);i&&n.setAttribute(r,i)}n.setAttribute("fill",t.getAttribute("fill")==="none"?"none":"currentColor");for(let r of t.children){if(r.localName!=="path")continue;let i=e.createElementNS(o,"path");i.setAttribute("d",r.getAttribute("d")??""),r.getAttribute("fill-rule")==="evenodd"&&i.setAttribute("fill-rule","evenodd"),n.append(i)}return n}function Jy(e){if(typeof e!="string"||!e||!URL.canParse(e,window.location.origin))return null;let t=new URL(e,window.location.origin);return t.origin===window.location.origin&&/^https?:$/.test(t.protocol)?t.href:null}function gW(e,t){if(t.nodeType===Node.TEXT_NODE)return e.createTextNode(t.textContent??"");if(t.nodeType!==Node.ELEMENT_NODE)return null;let o=t,n=o.localName;if(n==="svg")return One(e,o);if(!Dne.has(n))return null;let r=e.createElement(n);if(r.className=o.getAttribute("class")??"",n==="img"){let s=Jy(o.getAttribute("src"));if(!s&&!o.hasAttribute("data-sp-image-field"))return null;s?r.setAttribute("src",s):r.hidden=!0;for(let l of["alt","width","height"]){let d=o.getAttribute(l);d&&r.setAttribute(l,d)}}n==="h1"&&o.hasAttribute("data-sp-title")&&(r.dataset.spTitle="");let i=o.getAttribute("data-sp-image-field");i&&(n==="img"||n==="div"&&o.hasAttribute("hidden"))&&(r.dataset.spImageField=i,n==="div"&&(r.hidden=!0));for(let s of Array.from(o.childNodes)){let l=gW(e,s);l&&r.append(l)}return r}function Lne(e,t){let o=t.querySelectorAll("h1[data-sp-title]");if(o.length!==1)return;let n=o[0],r=e.ownerDocument.createRange();r.selectNodeContents(t),r.setStartAfter(n);let i=e.ownerDocument.createElement("div");i.dataset.spLayout="middle",e.dataset.spPostLayout="",i.style.display="contents",i.inert=!0,i.append(r.extractContents()),n.remove(),t.after(i);let s=null,l=[];function d(){if(s)for(let g of l)s.classList.contains(g)||s.classList.add(g)}let p=new MutationObserver(d);function u(){if(s?.isConnected&&i.isConnected)return;let g=e.querySelector(".editor-visual-editor__post-title-wrapper > h1");g&&(s!==g&&(p.disconnect(),s?.classList.remove(...l),s=g,l=Array.from(n.classList).filter(h=>!g.classList.contains(h)),d(),p.observe(g,{attributeFilter:["class"]})),g.parentElement?.after(i))}let m=new MutationObserver(u);return m.observe(e,{childList:!0,subtree:!0}),u(),{middle:i,dispose(){m.disconnect(),p.disconnect(),s?.classList.remove(...l),delete e.dataset.spPostLayout,i.remove()}}}function Vne(e,t){let o=[];for(let n of e){let r=new Set;for(let i of n.querySelectorAll("[data-sp-image-field]")){let s=i.dataset.spImageField;if(!s||!Object.hasOwn(t,s))continue;let l=i.ownerDocument.createElement("span");l.style.display="contents",i.replaceWith(l),o.push({target:l,field:s,kind:t[s],original:{src:i.getAttribute("src"),alt:i.getAttribute("alt")??"",className:i.className}});for(let d=l;d&&(r.add(d),d!==n);d=d.parentElement);}r.size&&(n.inert=!1);for(let i of r)for(let s of i.children)r.has(s)||s.setAttribute("inert","")}return o}function Fne(e,t,o,n){let r=e.ownerDocument,i=r.createElement("template");i.innerHTML=t;let s=i.content.querySelectorAll("[data-sp-page-slot]");if(s.length!==1)return;let l=[],d=[],p=new Set(["spacepress-app"]);for(let y=s[0];y;y=y.parentElement){y!==s[0]&&y.classList.forEach(f=>p.add(f));for(let f=y.previousSibling;f;f=f.previousSibling)l.unshift(f);for(let f=y.nextSibling;f;f=f.nextSibling)d.push(f)}let u=Array.from(p).filter(y=>!e.classList.contains(y));if(e.classList.add(...u),o)return()=>e.classList.remove(...u);let m=(y,f)=>{let v=r.createElement("div");v.dataset.spLayout=f,v.inert=!0,v.style.display="contents";for(let x of y){let S=gW(r,x);S&&v.append(S)}return v},g=m(l,"before"),h=m(d,"after");e.prepend(g),e.append(h);let b=Lne(e,g);return n&&n.mount(Vne(b?[g,b.middle,h]:[g,h],n.fields)),()=>{b?.dispose(),g.remove(),h.remove(),e.classList.remove(...u)}}function ev(e,t,o,n=!1,r){let i=jE(e,o);return i?.render(t,n,r),i?.dispose}function jE(e,t){let o=e.ownerDocument;if(o===document)return;let n,r=t.length,i;function s(g,h=!1,b){i=()=>{n?.(),n=g?Fne(e,g,h,b):void 0},r||i()}function l(){--r===0&&i?.()}let d=o.createElement("style");d.textContent=`
		[data-sp-layout] button[data-sp-image] {
			display: block; position: relative; width: 100%; color: inherit; background: none;
			padding: 0; border: 0; cursor: pointer; font: inherit;
		}
		[data-sp-layout] button[data-sp-image="replace"] { height: 100% }
		[data-sp-layout] button[data-sp-image="add"] { border: 1px dashed currentColor; padding: 1rem }
		[data-sp-layout] button[data-sp-image]:is(:focus-visible, :hover) {
			outline: 2px solid var(--wp-admin-theme-color, currentColor); outline-offset: -3px;
		}
		.is-root-container > :is(.sp-inline-block, .sp-react-island-block) { max-width: none }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit] { cursor: text }
		.is-root-container:not(.is-preview-mode) :is(.sp-inline-preview, .sp-react-island-canvas) [data-sp-edit]:is(:focus-visible, :hover) {
			outline: 1px dashed currentColor;
			outline-offset: 3px;
		}
	`,o.head.append(d);let p=t.map(g=>{let h=o.createElement("link");return h.rel="stylesheet",h.href=g,h.onload=h.onerror=l,o.head.append(h),h});function u(){n?.(),d.remove();for(let g of p)g.onload=g.onerror=null,g.remove()}function m(g,h){return g===e&&h.length===t.length&&h.every((b,y)=>b===t[y])}return{matches:m,render:s,dispose:u}}function tv(e,t,o){let n;function r(){let s=e.querySelector(t)?.contentDocument;if(n?.(),n=void 0,!s)return;let l=new MutationObserver(d);function d(){let p=s?.querySelector("body.editor-styles-wrapper");p&&(l.disconnect(),n=o(p))}n=()=>l.disconnect(),l.observe(s,{childList:!0,subtree:!0}),d()}function i(s){s.target instanceof HTMLIFrameElement&&s.target.matches(t)&&r()}return e.addEventListener("load",i,!0),r(),()=>{e.removeEventListener("load",i,!0),n?.()}}var Dne,ov=c(()=>{"use strict";Dne=new Set("header footer main nav aside article section div span p a ul ol li h1 h2 h3 h4 h5 h6 strong em small b i time figure figcaption picture img hr br address blockquote".split(" "))});function GE(e){return!!e&&typeof e=="object"&&!Array.isArray(e)}function Am(e){return GE(e)?{src:typeof e.src=="string"?e.src:void 0,alt:typeof e.alt=="string"?e.alt:void 0,width:typeof e.width=="number"?e.width:void 0,height:typeof e.height=="number"?e.height:void 0}:{}}function Hne(e){return GE(e)?Am({...Am(e.media_details),src:e.source_url,alt:e.alt_text}):{}}function bW({postType:e,postId:t,slot:o,interact:n}){let r=(0,sv.useRegistry)(),{field:i,kind:s,target:l,original:d}=o,{value:p,attachment:u,writable:m,loaded:g}=(0,sv.useSelect)(f=>{let v=f(nv.store),x=v.getEntityRecord("postType",e,t),S=v.getEntityRecordEdits("postType",e,t)?.meta,w=x&&"meta"in x&&GE(x.meta)?x.meta:void 0,R=S&&Object.hasOwn(S,i)?S[i]:w?.[i],_=s==="media"&&typeof R=="number"&&R>0?v.getEntityRecord("postType","attachment",R):null;return{loaded:!!w,value:R,attachment:_,writable:!!w&&Object.hasOwn(w,i)&&v.canUser("update",{kind:"postType",name:e,id:t})===!0}},[e,t,i,s]),h=g?s==="media"?Hne(u):Am(p):Am(d),b=Jy(h.src),y=b&&(0,iv.jsx)("img",{className:d.className,src:b,alt:h.alt??"",width:h.width,height:h.height});return!m||n?(0,WE.createPortal)(y,l):(0,iv.jsx)(zE,{allowedTypes:["image"],render:({open:f})=>(0,WE.createPortal)((0,iv.jsx)("button",{type:"button","data-sp-image":b?"replace":"add",onClick:f,"aria-label":b?(0,rv.__)("Replace image","spacepress-admin"):(0,rv.__)("Add image","spacepress-admin"),children:y||(0,rv.__)("Add image","spacepress-admin")}),l),onSelect:f=>{let v=Array.isArray(f)?f[0]:f;if(!v||v.media_type!=="image"||!Jy(v.url))return;let x=r.select(hW.store),S=r.select(nv.store);if(!l.isConnected||x.getCurrentPostType()!==e||String(x.getCurrentPostId())!==t||S.canUser("update",{kind:"postType",name:e,id:t})!==!0)return;let w=S.getEntityRecordEdits("postType",e,t)?.meta,{width:R,height:_}=Am(v.media_details),E=s==="media"?v.id:{src:v.url,alt:v.alt??"",...typeof R=="number"&&{width:R},...typeof _=="number"&&{height:_}};r.dispatch(nv.store).editEntityRecord("postType",e,t,{meta:{...w,[i]:E}})}})}var WE,sv,nv,hW,rv,iv,xW=c(()=>{"use strict";WE=a(De(),1),sv=a(st(),1),nv=a(Fo(),1),hW=a(aa(),1),rv=a(Xe(),1);Qy();ov();iv=a(C(),1)});var xd=Ct((Gqe,yW)=>{"use strict";yW.exports=window.wp.blockEditor});import{speak as CW}from"@wordpress/a11y";function $E(e,t){return e.getBlockRootClientId(t)!==null&&e.getBlockEditingMode(t)==="default"&&!e.getBlockParents(t).some(o=>e.areInnerBlocksControlled(o))&&e.canMoveBlock(t)}function vW(e,t,o,n){let r=n==="inside"?t:e.getBlockRootClientId(t);if(r===null||e.getBlockEditingMode(t)!=="default"||e.getBlockEditingMode(r)!=="default"||[r,...e.getBlockParents(r)].some(p=>p&&e.areInnerBlocksControlled(p)))return null;let i=n==="inside"?e.getBlockOrder(t).length:e.getBlockIndex(t)+ +(n==="after");if(!o)return e.hasInserterItems(r)?{root:r,marker:i,index:i}:null;if(o===t||e.getBlockParents(t).includes(o)||!$E(e,o))return null;if(e.getBlockRootClientId(o)!==r)return!e.canRemoveBlock(o)||!e.canInsertBlocks([o],r)?null:{root:r,marker:i,index:i};let l=e.getBlockIndex(o),d=i>l?i-1:i;return d===l?null:{root:r,marker:i,index:d}}function Bne({target:e,source:t,position:o,finish:n}){let r=(0,yr.useSelect)(Ci.store),{hideInsertionPoint:i,showInsertionPoint:s,moveBlocksToPosition:l,selectBlock:d}=(0,yr.useDispatch)(Ci.store),{setIsInserterOpened:p}=(0,yr.useDispatch)(av.store),u=(0,yr.useSelect)(y=>vW(y(Ci.store),e,t,o),[e,t,o]);if(!u)return null;function m(){let y=vW(r,e,t,o);y&&(n(),t?(l([t],r.getBlockRootClientId(t),y.root,y.index),d(t),CW((0,Oo.__)("Block moved.","spacepress-admin"))):p({rootClientId:y.root,insertionIndex:y.index}))}let g=()=>void s(u.root,u.marker),h=()=>void i(),b={before:t?(0,Oo.__)("Move before","spacepress-admin"):(0,Oo.__)("Insert before","spacepress-admin"),inside:t?(0,Oo.__)("Move inside","spacepress-admin"):(0,Oo.__)("Insert inside","spacepress-admin"),after:t?(0,Oo.__)("Move after","spacepress-admin"):(0,Oo.__)("Insert after","spacepress-admin")};return(0,Yo.jsx)(Ur.MenuItem,{icon:{before:R1,inside:o0,after:x1}[o],onFocus:g,onBlur:h,onMouseEnter:g,onMouseLeave:h,onClick:m,children:b[o]})}function wW({id:e,index:t,choose:o}){let{toggleBlockHighlight:n,hideInsertionPoint:r}=(0,yr.useDispatch)(Ci.store),i=(0,yr.useSelect)(d=>d(Ci.store).getBlockEditingMode(e)!=="disabled",[e]);if((0,yd.useEffect)(()=>()=>{n(e,!1)},[e,n]),!i)return null;function s(){r(),n(e,!0)}let l=()=>void n(e,!1);return(0,Yo.jsxs)(Ur.MenuItem,{onClick:()=>o(e),onFocus:s,onBlur:l,onMouseEnter:s,onMouseLeave:l,children:[t===void 0?(0,Oo.__)("Parent","spacepress-admin")+" \xB7 ":`${t+1}. `,(0,Yo.jsx)(Ci.BlockTitle,{clientId:e,maximumLength:32,context:"list-view"})]})}function RW(){let[e,t]=(0,yd.useState)(null),[o,n]=(0,yd.useState)(!1),{selectBlock:r,hideInsertionPoint:i}=(0,yr.useDispatch)(Ci.store),{setIsListViewOpened:s,setIsInserterOpened:l}=(0,yr.useDispatch)(av.store),d=(0,yr.useSelect)(v=>v(av.store).isInserterOpened(),[]),{target:p,parent:u,children:m,canMove:g,validSource:h}=(0,yr.useSelect)(v=>{let x=v(Ci.store),S=x.getSelectedBlockClientId(),w=_=>x.getBlockEditingMode(_)!=="disabled",R=S&&w(S)?S:null;return{target:R,parent:R&&x.getBlockParents(R,!0).find(w),children:R&&o&&!x.areInnerBlocksControlled(R)?x.getBlockOrder(R):null,canMove:o&&R&&$E(x,R),validSource:!e||$E(x,e)}},[e,o]);(0,yd.useEffect)(()=>{h?e&&p&&p!==e&&n(!0):t(null)},[e,p,h]);function b(){i(),n(!1)}function y(){t(null),b()}function f(v){b(),r(v)}return(0,Yo.jsx)(Ur.DropdownMenu,{label:e?(0,Oo.__)("Place block","spacepress-admin"):(0,Oo.__)("Block placement","spacepress-admin"),text:e?(0,Oo.__)("Place","spacepress-admin"):void 0,icon:kh,toggleProps:{isPressed:!!e,size:"compact"},open:o,onToggle:v=>{if(!v)return b();d&&l(!1),n(!0)},children:()=>(0,Yo.jsxs)(Yo.Fragment,{children:[p&&p!==e&&(0,Yo.jsxs)(Ur.MenuGroup,{children:[["before","inside","after"].map(v=>(0,Yo.jsx)(Bne,{target:p,source:e,position:v,finish:y},v)),!e&&g&&(0,Yo.jsx)(Ur.MenuItem,{icon:kh,info:(0,Oo.__)("Choose a destination on the page or in List View.","spacepress-admin"),onClick:()=>{b(),t(p),CW((0,Oo.__)("Select a destination block on the page or in List View.","spacepress-admin"))},children:(0,Oo.__)("Move block\u2026","spacepress-admin")})]}),e&&(0,Yo.jsx)(Ur.MenuItem,{onClick:()=>{y(),r(e)},children:(0,Oo.__)("Cancel move","spacepress-admin")}),(0,Yo.jsxs)(Ur.MenuGroup,{label:(0,Oo.__)("Select","spacepress-admin"),children:[u&&(0,Yo.jsx)(wW,{id:u,choose:f}),m?.map((v,x)=>(0,Yo.jsx)(wW,{id:v,index:x,choose:f},v)),(0,Yo.jsx)(Ur.MenuItem,{onClick:()=>{b(),s(!0)},children:(0,Oo.__)("Open List View","spacepress-admin")})]})]})})}var yd,Ci,Ur,yr,av,Oo,Yo,SW=c(()=>{"use strict";yd=a(I(),1),Ci=a(xd(),1),Ur=a(oo(),1),yr=a(st(),1),av=a(aa(),1),Oo=a(Xe(),1);lt();Yo=a(C(),1)});var cv=Ct((Kqe,_W)=>{"use strict";_W.exports=window.wp.blocks});function zne(e,t){let o=e.getSelection();if(!o?.isCollapsed||!o.anchorNode)return;let n=o.anchorNode,r=(n.nodeType===Node.ELEMENT_NODE?n:n.parentElement)?.closest(".block-editor-rich-text__editable");if(!r)return;let i=e.createRange();if(i.selectNodeContents(r),t?i.setEnd(n,o.anchorOffset):i.setStart(n,o.anchorOffset),i.toString().replaceAll("\uFEFF",""))return;let s=r.querySelectorAll('img, br[data-rich-text-line-break], [contenteditable="false"]');if(!Array.from(s).some(l=>i.intersectsNode(l)))return r.closest("[data-block]")?.getAttribute("data-block")}function EW({body:e,deck:t,initial:o,design:n}){let[r,i]=(0,vd.useState)(null),[s,l]=(0,vd.useState)(null),d=(0,wd.useSelect)(lv.store),{selectBlock:p,duplicateBlocks:u,mergeBlocks:m}=(0,wd.useDispatch)(lv.store),{setIsListViewOpened:g}=(0,wd.useDispatch)(qE.store),{order:h,current:b,multiple:y,canDuplicate:f,listOpen:v}=(0,wd.useSelect)(w=>{let R=w(lv.store),_=R.getBlockOrder(),E=R.getSelectedBlockClientId(),M=[E&&R.getBlockHierarchyRootClientId(E),s,_[o??0],_[0]].find(D=>D!=null&&_.includes(D)),T=M&&R.getBlockName(M);return{order:_,current:M,multiple:R.hasMultiSelection(),canDuplicate:T&&R.getBlockEditingMode(M)==="default"&&(0,dv.hasBlockSupport)(T,"multiple",!0)&&R.canInsertBlockType(T,""),listOpen:w(qE.store).isListViewOpened()}},[s,o]),x=(r??t)&&!y;if((0,vd.useLayoutEffect)(()=>{b&&l(b)},[b]),(0,vd.useLayoutEffect)(()=>{if(!x||!b)return;let w=e.ownerDocument,R=w.createElement("style"),_='[data-block="'+CSS.escape(b)+'"]';R.textContent=`
			body.editor-styles-wrapper::after,
			.editor-visual-editor__post-title-wrapper,
			[data-sp-layout],
			.is-root-container:has(> ${_}) > [data-block]:not(${_}) { display: none !important }
			.is-root-container > ${_} { margin-block: 0 !important }
		`,t&&(R.textContent+=`
				body.editor-styles-wrapper:has( .is-root-container > ${_} ),
				.is-root-container:has(> ${_}) { margin: 0 !important; padding: 0 !important }
				.is-root-container > ${_} { max-width: none !important; width: 100% }
				.is-root-container:has(> ${_}) { min-height: 100dvh; align-content: center }
				.is-root-container > ${_} > :is(.sp-inline-preview, .sp-react-island-canvas) > .slide {
					min-height: 100dvh;
					border-bottom: 0;
				}
			`),w.head.append(R);let E=P=>{if(P.defaultPrevented||P.isComposing||P.key!=="Backspace"&&P.key!=="Delete")return;let M=P.key==="Backspace",T=M?-1:1;if(!d.getAdjacentBlockClientId(b,T))return;let D=zne(w,M);if(!D||D!==b&&d.getBlockRootClientId(D)!==b)return;let L=D!==b&&d.getAdjacentBlockClientId(D,T);if(L&&M)return;P.preventDefault();let k=d.getBlockName(D);L&&k&&d.canRemoveBlock(D)&&d.canRemoveBlock(L)&&(0,dv.getBlockType)(k)?.merge&&m(D,L)};return e.addEventListener("keydown",E,!0),w.scrollingElement?.scrollTo(0,0),()=>{e.removeEventListener("keydown",E,!0),R.remove(),e.querySelector(".is-root-container > "+_)?.scrollIntoView({block:"center"})}},[e,b,x,t,d,m]),!b||h.length<2&&!x&&!t)return null;let S=h.indexOf(b);return(0,vr.jsxs)("div",{className:"spacepress-section-focus",children:[(0,vr.jsx)(mt,{variant:"minimal",tone:"neutral",icon:J1,label:t?(0,Ri.__)("Focus slide","spacepress-admin"):(0,Ri.__)("Focus section","spacepress-admin"),"aria-pressed":x,disabled:y,onClick:()=>i(!x)}),x&&(0,vr.jsxs)(vr.Fragment,{children:[(0,vr.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Op,label:t?(0,Ri.__)("Previous slide","spacepress-admin"):(0,Ri.__)("Previous section","spacepress-admin"),disabled:S===0,onClick:()=>void p(h[S-1],null)}),(0,vr.jsx)("button",{type:"button",className:"spacepress-section-focus__position","aria-label":(0,Ri.__)("Toggle List View","spacepress-admin"),"aria-pressed":v,onClick:()=>void g(!v),children:(0,vr.jsxs)("span",{"aria-live":"polite",children:[S+1," / ",h.length]})}),(0,vr.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Vp,label:t?(0,Ri.__)("Next slide","spacepress-admin"):(0,Ri.__)("Next section","spacepress-admin"),disabled:S===h.length-1,onClick:()=>void p(h[S+1],null)}),n&&f&&(0,vr.jsx)(mt,{variant:"minimal",tone:"neutral",icon:R0,label:t?(0,Ri.__)("Duplicate slide","spacepress-admin"):(0,Ri.__)("Duplicate section","spacepress-admin"),onClick:()=>void u([b])})]})]})}var vd,lv,dv,wd,qE,Ri,vr,kW=c(()=>{"use strict";vd=a(I(),1),lv=a(xd(),1),dv=a(cv(),1),wd=a(st(),1),qE=a(aa(),1),Ri=a(Xe(),1);lt();_t();vr=a(C(),1)});function IW(e,t,o,n){let[r,i]=(0,Mc.useState)("design"),[s,l]=(0,Mc.useState)(!1);(0,Mc.useLayoutEffect)(()=>{i("design"),l(!1)},[t,o,n]);let d=s?"interact":r;function p(u){u!=="interact"&&i(u),l(u==="interact")}return(0,Mc.useLayoutEffect)(()=>{if(!(!e||n))return e.dataset.spEditorMode=d,()=>{delete e.dataset.spEditorMode}},[e,n,d]),{mode:d,choose:p,exit:()=>l(!1)}}function PW({mode:e,choose:t}){let o={content:{icon:H0,title:(0,ds.__)("Content","spacepress-admin"),info:(0,ds.__)("Edit fields and keep the layout in place.","spacepress-admin")},design:{icon:Ui,title:(0,ds.__)("Design","spacepress-admin"),info:(0,ds.__)("Insert, move and style blocks.","spacepress-admin")},interact:{icon:w0,title:(0,ds.__)("Interact","spacepress-admin"),info:(0,ds.__)("Try live components. App actions can affect real data.","spacepress-admin")}};return(0,Cd.jsx)(da.DropdownMenu,{label:(0,ds.__)("Editing mode","spacepress-admin"),text:o[e].title,icon:ji,toggleProps:{size:"compact",iconPosition:"right"},children:({onClose:n})=>(0,Cd.jsx)(da.MenuGroup,{children:["content","design","interact"].map(r=>(0,Cd.jsx)(da.MenuItem,{role:"menuitemradio","aria-label":o[r].title,isSelected:r===e,icon:o[r].icon,info:o[r].info,onClick:()=>{n(),t(r)},children:o[r].title},r))})})}function TW({body:e,exit:t}){return(0,Mc.useLayoutEffect)(()=>{let o=e?.ownerDocument,n=o?.createElement("style");o&&n&&(n.textContent=`
				body[data-sp-editor-mode="interact"] .is-preview-mode .sp-react-island-block > .sp-react-island-canvas {
					pointer-events: auto;
				}
			`,o.head.append(n));function r(s){s.key==="Escape"&&!s.isComposing&&!s.defaultPrevented&&(s.preventDefault(),t())}function i(s){let l=s.target;(s.type==="submit"||l?.closest("a[href], area[href]"))&&s.preventDefault()}return document.addEventListener("keydown",r),o?.addEventListener("keydown",r),o?.addEventListener("click",i,!0),o?.addEventListener("auxclick",i,!0),o?.addEventListener("submit",i,!0),()=>{n?.remove(),document.removeEventListener("keydown",r),o?.removeEventListener("keydown",r),o?.removeEventListener("click",i,!0),o?.removeEventListener("auxclick",i,!0),o?.removeEventListener("submit",i,!0)}},[e,t]),(0,Cd.jsx)("div",{className:"spacepress-interact-exit",children:(0,Cd.jsx)(da.Button,{variant:"primary",size:"compact",onClick:t,shortcut:"Esc",children:(0,ds.__)("Back to editing","spacepress-admin")})})}var Mc,da,ds,Cd,YE=c(()=>{"use strict";Mc=a(I(),1),da=a(oo(),1),ds=a(Xe(),1);lt();Cd=a(C(),1)});function KE(e,t){return e.getBlockEditingMode(t)==="default"&&!e.areInnerBlocksControlled(t)}function DW(e,t){return t.isValid&&KE(e,t.clientId)&&(0,On.hasBlockSupport)(t.name,"multiple",!0)&&t.innerBlocks.every(o=>DW(e,o))}function AW(e,t){let{rootClientId:o=""}=e.getBlockInsertionPoint();if(o&&![o,...e.getBlockParents(o)].every(i=>KE(e,i)))return{};let n=new Set(t.filter(i=>(0,On.hasBlockSupport)(i,"inserter",!0)&&e.canInsertBlockType(i,o)&&((0,On.hasBlockSupport)(i,"multiple",!0)||!e.getGlobalBlockCount(i)))),r={};for(let i of e.getBlocksByName(t)){let s=e.getBlock(i);s&&n.has(s.name)&&DW(e,s)&&e.getBlockParents(i).every(l=>KE(e,l))&&(r[s.name]=s,n.delete(s.name))}for(let i of n)r[i]=null;return r}function MW(e,t){if(t)return t;let o=window.spContentBlocks?.[e],n=o&&window.spInline?.empty({...o,kind:"object"});return(0,On.createBlock)(e,n)}function OW(e){let[t,o]=(0,Sd.useState)(!1),n=Object.keys(window.spContentBlocks??{});return n.length?(0,_o.jsxs)(_o.Fragment,{children:[(0,_o.jsx)(mt,{variant:"minimal",tone:"neutral",icon:hl,label:(0,ps.__)("Component library","spacepress-admin"),onClick:()=>o(!0)}),t&&(0,_o.jsx)(Une,{names:n,...e,close:()=>o(!1)})]}):null}function Une({names:e,layout:t,styles:o,close:n}){let[r,i]=(0,Sd.useState)(""),[s,l]=(0,Sd.useState)(),d=(0,Mm.useSelect)(Rd.store),{insertBlocks:p}=(0,Mm.useDispatch)(Rd.store),u=(0,Mm.useSelect)(f=>AW(f(Rd.store),e),[e]),m=Object.entries(u).flatMap(([f,v])=>{let x=(0,On.getBlockType)(f);if(!x)return[];let S=v&&(On.getBlockLabel??On.__experimentalGetBlockLabel)(x,v.attributes,"list-view"),w=x.title;return[w,S].join(" ").toLowerCase().includes(r.trim().toLowerCase())?[{name:f,title:w,label:S,block:v}]:[]}),g=m.find(f=>f.name===s)??m[0],h=(0,Sd.useMemo)(()=>g&&MW(g.name,g.block),[g?.name,g?.block]),b=(0,NW.useRefEffect)(f=>tv(f,".block-editor-block-preview__content iframe",v=>ev(v,t,o,!0)),[t,o]);function y(){let f=AW(d,e);if(!g||!Object.hasOwn(f,g.name))return;let{index:v,rootClientId:x}=d.getBlockInsertionPoint(),S=MW(g.name,f[g.name]);n(),p([(0,On.cloneSanitizedBlock)(S)],v,x,!0,null)}return(0,_o.jsx)(_d.Modal,{title:(0,ps.__)("Component library","spacepress-admin"),size:"large",onRequestClose:n,focusOnMount:"firstInputElement",children:(0,_o.jsxs)("div",{className:"spacepress-components",children:[(0,_o.jsxs)("div",{className:"spacepress-components__browse",children:[(0,_o.jsx)(_d.SearchControl,{label:(0,ps.__)("Search components","spacepress-admin"),value:r,onChange:i}),(0,_o.jsx)("div",{className:"spacepress-components__list",children:m.map(({name:f,title:v,label:x})=>(0,_o.jsxs)("button",{type:"button","aria-pressed":g.name===f,onClick:()=>l(f),children:[v,x&&x!==v&&(0,_o.jsx)("span",{children:x})]},f))})]}),h?(0,_o.jsxs)("div",{className:"spacepress-components__detail",children:[(0,_o.jsx)("div",{ref:b,className:"spacepress-components__preview","aria-hidden":"true",children:(0,_o.jsx)(Rd.BlockPreview,{blocks:h},g.name)}),(0,_o.jsx)(_d.Button,{variant:"primary",onClick:y,children:(0,ps.sprintf)((0,ps.__)("Insert %s","spacepress-admin"),g.title)})]}):(0,_o.jsx)("p",{role:"status",children:r?(0,ps.__)("No matching components.","spacepress-admin"):(0,ps.__)("No components can be inserted here.","spacepress-admin")})]})})}var Sd,Rd,On,NW,_d,Mm,ps,_o,LW=c(()=>{"use strict";Sd=a(I(),1),Rd=a(xd(),1),On=a(cv(),1),NW=a(nc(),1);ov();_d=a(oo(),1),Mm=a(st(),1),ps=a(Xe(),1);lt();_t();_o=a(C(),1)});import{unlock as jne}from"@spacepress-admin/admin-toolkit";function FW({postId:e,current:t}){return(0,jr.jsx)(_i.DropdownMenu,{icon:j1,label:(0,Si.__)("Spacefast version history","spacepress-admin"),children:({onClose:o})=>(0,jr.jsx)(_i.MenuGroup,{label:(0,Si.sprintf)((0,Si.__)("Current build %s","spacepress-admin"),t),children:(0,jr.jsx)(Wne,{postId:e,onClose:o})})})}function Wne({postId:e,onClose:t}){let[o,n]=(0,Nm.useState)(null),[r,i]=(0,Nm.useState)(!1),s=(0,pv.useSelect)(d=>{let p=d(XE.store).getEditorSettings();return"disableVisualRevisions"in p&&!!p.disableVisualRevisions},[]),{setCurrentRevisionId:l}=jne((0,pv.useDispatch)(XE.store));return(0,Nm.useEffect)(()=>{let d=new AbortController;return(0,VW.default)({path:"/spacepress-admin/v1/page-canvas/"+e+"?history=1",signal:d.signal}).then(p=>{d.signal.aborted||(Array.isArray(p)?n(p):i(!0))}).catch(()=>{d.signal.aborted||i(!0)}),()=>d.abort()},[e]),r?(0,jr.jsx)(_i.MenuItem,{disabled:!0,children:(0,Si.__)("Could not load revisions.","spacepress-admin")}):o?o.length?(0,jr.jsx)(jr.Fragment,{children:o.map(d=>(0,jr.jsx)(_i.MenuItem,{disabled:s,info:d.versionId?(0,Si.sprintf)((0,Si.__)("Build %s","spacepress-admin"),d.versionId):(0,Si.__)("Build unknown","spacepress-admin"),onClick:()=>{t(),l(d.id)},children:new Date(d.date).toLocaleString()},d.id))}):(0,jr.jsx)(_i.MenuItem,{disabled:!0,children:(0,Si.__)("No saved revisions yet.","spacepress-admin")}):(0,jr.jsx)(_i.Spinner,{})}var Nm,VW,_i,pv,XE,Si,jr,HW=c(()=>{"use strict";Nm=a(I(),1),VW=a(Od(),1),_i=a(oo(),1),pv=a(st(),1),XE=a(aa(),1),Si=a(Xe(),1);lt();jr=a(C(),1)});function zW({postId:e,postType:t}){let[o,n]=(0,Nc.useState)(!1);return t!=="page"?null:(0,Lo.jsxs)(Lo.Fragment,{children:[(0,Lo.jsx)(mt,{variant:"minimal",tone:"neutral",icon:q1,label:(0,wr.__)("Create page from this","spacepress-admin"),onClick:()=>n(!0)}),o&&(0,Lo.jsx)(Gne,{postId:e,close:()=>n(!1)},e)]})}function Gne({postId:e,close:t}){let[o,n]=(0,Nc.useState)(""),[r,i]=(0,Nc.useState)(""),[s,l]=(0,Nc.useState)(!1),[d,p]=(0,Nc.useState)(""),[u,m]=(0,Nc.useState)("");async function g(){if(!(s||!o.trim())){l(!0),p("");try{let h=await(0,BW.default)({path:"/spacepress-admin/v1/pages/"+e+"/copy",method:"POST",data:{title:o.trim(),slug:r.trim()}});m(h.edit)}catch(h){p(h&&typeof h=="object"&&"message"in h&&typeof h.message=="string"?h.message:(0,wr.__)("Unable to create the draft. Try again.","spacepress-admin"))}finally{l(!1)}}}return(0,Lo.jsx)(Ei.Modal,{title:u?(0,wr.__)("Draft created","spacepress-admin"):(0,wr.__)("Create page from this","spacepress-admin"),onRequestClose:()=>{s||t()},isDismissible:!s,children:u?(0,Lo.jsxs)(Lo.Fragment,{children:[(0,Lo.jsx)("p",{children:(0,wr.__)("Your new page is a draft. The original page is unchanged.","spacepress-admin")}),(0,Lo.jsx)(Ei.Button,{variant:"primary",href:u,target:"_blank",rel:"noopener noreferrer",onClick:t,children:(0,wr.__)("Open draft in a new tab","spacepress-admin")})]}):(0,Lo.jsxs)("form",{onSubmit:h=>{h.preventDefault(),g()},children:[(0,Lo.jsx)("p",{children:(0,wr.__)("Start a WordPress draft with this page\u2019s saved blocks and layout. Unsaved edits stay here.","spacepress-admin")}),d&&(0,Lo.jsx)(Ei.Notice,{status:"error",isDismissible:!1,children:d}),(0,Lo.jsx)(Ei.TextControl,{label:(0,wr.__)("Page title","spacepress-admin"),required:!0,disabled:s,__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:o,onChange:n}),(0,Lo.jsx)(Ei.TextControl,{label:(0,wr.__)("Slug","spacepress-admin"),disabled:s,help:(0,wr.__)("Leave blank to use the page title.","spacepress-admin"),__next40pxDefaultSize:!0,__nextHasNoMarginBottom:!0,value:r,onChange:i}),(0,Lo.jsx)(Ei.Button,{type:"submit",variant:"primary",isBusy:s,disabled:s||!o.trim(),children:(0,wr.__)("Create draft","spacepress-admin")})]})})}var Nc,BW,Ei,wr,Lo,UW=c(()=>{"use strict";Nc=a(I(),1),BW=a(Od(),1),Ei=a(oo(),1);lt();wr=a(Xe(),1);_t();Lo=a(C(),1)});function $W(e,t,o,n){let r=new MutationObserver(i);function i(){let d=t();if(d){for(let p of e.querySelectorAll(".sp-inline-block .components-spinner"))if(d.contains(p)||p.compareDocumentPosition(d)&Node.DOCUMENT_POSITION_FOLLOWING)return;l(),o?.(d),d.scrollIntoView({block:"center"})}}function s(){l(),n?.()}function l(){r.disconnect(),e.removeEventListener("pointerdown",s),e.removeEventListener("keydown",s)}return e.addEventListener("pointerdown",s),e.addEventListener("keydown",s),r.observe(e,{childList:!0,subtree:!0}),i(),l}function jW(e,t){return $W(e,()=>e.querySelectorAll(".is-root-container > [data-block]:not(.is-revision-removed)")[t]??null)}function qW(e,t,o){let n=(0,Ed.useSelect)(L=>L(Ve).getDashboardContext().inplace,[]),r=!o&&n?.postType===e&&n.postId===t?n:null,[i,s]=(0,vn.useState)(null),[l,d]=(0,vn.useState)(null),[p,u]=(0,vn.useState)(!0),[m,g]=(0,vn.useState)(null),h=!o&&!e.startsWith("wp_")&&/^[1-9][0-9]*$/.test(t),{status:b,slug:y}=(0,Ed.useSelect)(L=>{let k=h&&L(GW.store).getEntityRecord("postType",e,t);return{status:k&&"status"in k?k.status:void 0,slug:k&&"slug"in k?k.slug:void 0}},[h,e,t]),f=h&&m?.postId===t&&m.postType===e?m:null;(0,vn.useEffect)(()=>{if(!h)return;let L=new AbortController;return(0,WW.default)({path:"/spacepress-admin/v1/page-canvas/"+t,signal:L.signal}).then(k=>{L.signal.aborted||g(k)}).catch(()=>{L.signal.aborted||g({postId:t,postType:e,styles:[],layout:null,canCopyPage:!1})}),()=>L.abort()},[t,e,h,b,y]);let v=(0,vn.useRef)(null),x=(0,Ed.useSelect)(L=>{if(r?.block==null||v.current===r)return null;let k=L(fv.store);return k.getCurrentPostType()!==e||String(k.getCurrentPostId())!==t?null:L(ZE.store).getBlockOrder()[r.block]??null},[r,e,t]),{selectBlock:S}=(0,Ed.useDispatch)(ZE.store),[w,R]=(0,vn.useState)([]),_=(0,vn.useRef)(void 0);(0,vn.useLayoutEffect)(()=>{if(R([]),!i||!p||!f&&!r){_.current?.dispose(),_.current=void 0;return}let L=f?.styles.length?f.styles:r?.styles??[];_.current?.matches(i,L)||(_.current?.dispose(),_.current=jE(i,L)),_.current?.render(f?.layout,!1,f?.imageFields?{fields:f.imageFields,mount:R}:void 0)},[i,r,f,p]);let E=(0,vn.useRef)(null),P=(0,vn.useRef)(null),M=(0,uv.useRefEffect)(L=>()=>{_.current?.dispose(),_.current=void 0;let A=Array.from(L.querySelectorAll(".is-root-container > [data-block]")).findIndex(O=>O.matches(".is-selected, .has-child-selected"));P.current=A<0?null:A},[]),T=(0,uv.useRefEffect)(L=>{if(!(!f&&!r))return tv(L,'.editor-revisions-canvas__content iframe[name="editor-canvas"]',k=>{let A=p?ev(k,f?.layout,f?.styles.length?f.styles:r?.styles??[]):void 0,O=P.current??r?.block??null;E.current=O;let V=O===null?void 0:jW(k,O);return()=>{V?.(),A?.()}})},[p,r,f]),D=(0,uv.useRefEffect)(L=>{let k=E.current;if(k!=null)return E.current=null,jW(L,k);if(r?.block==null||v.current===r)return;let A=()=>{v.current=r};return $W(L,()=>f&&x?L.querySelector('[data-block="'+x+'"]'):null,O=>{O.querySelector(':scope > :is(.sp-inline-preview, .sp-react-island-canvas) > :is(.slide[data-slug], [aria-roledescription="slide"])')&&d(r),A(),x&&S(x,null)},A)},[r,f,x,S]);return{page:r,site:f,images:w,body:i,setBody:s,deck:l===r,styleRef:M,focusRef:D,revisionsRef:T,styled:p,setStyled:u}}function YW({page:e,site:t,styled:o,setStyled:n,body:r,deck:i,canvas:s,children:l}){function d(){if(So()&&window.parent!==window)window.parent.postMessage({type:"spacepress:close-editor"},window.location.origin);else{try{window.sessionStorage.setItem("spacepress:back-to-page","1")}catch{}window.location.assign(Sc()??"/")}}return(0,yn.jsxs)("nav",{className:"spacepress-page-navigation","data-sp-page-exit":e?"":void 0,"aria-label":(0,mv.__)("Page editing","spacepress-admin"),children:[e?(0,yn.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Ip,label:(0,mv.__)("Back to page","spacepress-admin"),onClick:d}):l,r&&(0,yn.jsx)(PW,{...s}),t?.layout||t?.styles.length||e?.styles.length?(0,yn.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Wa,label:(0,mv.__)("Use page styles","spacepress-admin"),"aria-pressed":o,onClick:()=>n(!o)}):null,e&&r&&(0,yn.jsx)(EW,{body:r,deck:i,initial:e.block,design:s.mode==="design"},e.postId),s.mode==="design"&&(0,yn.jsxs)(yn.Fragment,{children:[r&&(0,yn.jsx)(OW,{layout:t?.layout,styles:t?.styles.length?t.styles:e?.styles??[]}),(0,yn.jsx)(RW,{})]}),t?.canCopyPage&&(0,yn.jsx)(zW,{postId:t.postId,postType:t.postType}),t?.versionId&&(0,yn.jsx)(FW,{postId:t.postId,current:t.versionId},t.postId),e?.history&&(0,yn.jsx)(fv.PostLastRevision,{})]})}var vn,WW,fv,ZE,Ed,GW,uv,mv,yn,KW=c(()=>{"use strict";vn=a(I(),1),WW=a(Od(),1);ov();SW();kW();YE();LW();HW();UW();_t();lt();fv=a(aa(),1),ZE=a(xd(),1),Ed=a(st(),1),GW=a(Fo(),1),uv=a(nc(),1),mv=a(Xe(),1);Xn();vi();_m();yn=a(C(),1)});var XW=c(()=>{"use strict";if(!document.head.querySelector("style[data-wp-hash='bd8686de8c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","bd8686de8c"),e.appendChild(document.createTextNode(`.spacepress-admin-site-editor {
  width: 100%;
  height: 100%;
  position: relative;
}

.spacepress-admin-site-editor .interface-interface-skeleton {
  height: 100%;
  position: relative;
  top: 0;
  left: 0;
}

.spacepress-admin-layout__canvas:not(.is-full-canvas) .interface-interface-skeleton__header {
  display: none;
}

.interface-interface-skeleton__header {
  margin-top: 0 !important;
}

.spacepress-admin-site-editor__hyperlink {
  pointer-events: none;
  inset: calc(2 * var(--wpds-border-width-focus));
  border-radius: calc(var(--wpds-border-radius-sm) + var(--wpds-border-width-focus));
  position: absolute;
}

.spacepress-admin-site-editor__hyperlink:focus-visible {
  outline: calc(3 * var(--wpds-border-width-focus)) solid var(--wpds-color-stroke-focus);
}

.spacepress-page-navigation {
  white-space: nowrap;
  align-items: center;
  gap: 4px;
  padding-inline: 8px;
  display: flex;
}

@media (width <= 782px) {
  .spacepress-page-navigation .editor-post-last-revision__title {
    display: none;
  }
}

.spacepress-section-focus {
  border-inline: 1px solid var(--sp-border);
  align-items: center;
  padding-inline: 4px;
  display: flex;
}

.spacepress-section-focus:dir(rtl) svg {
  transform: scaleX(-1);
}

.spacepress-section-focus__position {
  font: var(--wpds-typography-font-weight-emphasis) 13px/32px var(--sp-font-sans);
  font-variant-numeric: tabular-nums;
  color: var(--sp-fg);
  border-radius: var(--sp-radius-md);
  cursor: pointer;
  background: none;
  border: none;
  padding-inline: 6px;
}

.spacepress-section-focus__position:hover, .spacepress-section-focus__position[aria-pressed="true"] {
  background: var(--sp-muted-hover);
}

@media (width <= 1220px) {
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) {
    grid-template: auto auto / auto 1fr auto;
    gap: 0;
    height: auto;
    padding: 4px;
    display: grid;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__toolbar {
    grid-area: 1 / 1;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__center {
    grid-area: 1 / 2;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__settings {
    grid-area: 1 / 3;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__back-button {
    grid-area: 2 / 1 / 3 / -1;
    min-width: 0;
    margin: 0;
    overflow-x: auto;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-page-navigation {
    width: max-content;
    margin-inline: auto;
    padding: 4px;
  }
}

@media (width <= 1220px) and (width <= 450px) {
  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .editor-header__center {
    display: none;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-page-navigation {
    gap: 0;
  }

  body.spacepress-admin .editor-header:has(.spacepress-page-navigation) .spacepress-section-focus {
    padding: 0;
  }
}

.spacepress-interact-exit {
  z-index: 1;
  border-radius: var(--sp-button-radius);
  box-shadow: 0 0 0 2px var(--sp-bg);
  position: absolute;
  inset-block-start: 16px;
  inset-inline-end: 16px;
}

.spacepress-components {
  grid-template-columns: minmax(180px, 1fr) minmax(0, 2fr);
  gap: 20px;
  height: min(52vh, 480px);
  display: grid;
}

.spacepress-components__browse, .spacepress-components__detail {
  flex-direction: column;
  gap: 12px;
  min-height: 0;
  display: flex;
}

.spacepress-components__detail {
  align-items: flex-end;
}

.spacepress-components__list {
  padding: 2px;
  overflow-y: auto;
}

.spacepress-components__list button {
  text-align: start;
  width: 100%;
  color: var(--sp-fg);
  border-radius: var(--sp-radius-md);
  font: inherit;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 10px 12px;
  display: block;
}

.spacepress-components__list button:hover {
  background: var(--sp-muted-hover);
}

.spacepress-components__list button[aria-pressed="true"] {
  background: var(--sp-muted);
  font-weight: 600;
}

.spacepress-components__list button:focus-visible {
  outline: 2px solid;
}

.spacepress-components__list span {
  color: var(--sp-muted-fg);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 400;
  display: block;
  overflow: hidden;
}

.spacepress-components__preview {
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  pointer-events: none;
  flex: 1;
  align-content: center;
  width: 100%;
  overflow: auto;
}

@media (width <= 600px) {
  .spacepress-components {
    grid-template-rows: 1fr 1fr;
    grid-template-columns: minmax(0, 1fr);
    height: 70dvh;
  }
}
`)),document.head.appendChild(e)}});import{useNavigate as $ne,privateApis as qne}from"@wordpress/route";import{unlock as Yne}from"@spacepress-admin/admin-toolkit";function ZW(e,t,o){let n=$ne(),r=Kne(),i=Xne(),s=(0,pa.useRef)(t?null:e??null);(0,pa.useEffect)(()=>{t||!e?s.current=null:!s.current&&e&&(s.current=e)},[e,t]);let l=(0,pa.useCallback)(u=>{n({to:o(u.postType,u.postId)})},[n,o]),d=e&&s.current&&(e.postType!==s.current.postType||e.postId!==s.current.postId),p=i&&d;return(0,pa.useMemo)(()=>({onNavigateToEntityRecord:l,onNavigateToPreviousEntityRecord:p?r.history.back:void 0}),[l,p,r.history.back])}var pa,Kne,Xne,QW=c(()=>{"use strict";pa=a(I(),1),{useRouter:Kne,useCanGoBack:Xne}=Yne(qne)});var eG=Ct((kYe,JW)=>{"use strict";JW.exports=window.wp.preferences});function Zne(){let e=(0,oG.useSelect)(t=>t(nG.store).get("core","showIconLabels"),[]);(0,tG.useEffect)(()=>{e?document.body.classList.add("show-icon-labels"):document.body.classList.remove("show-icon-labels")},[e])}var tG,oG,nG,rG,iG=c(()=>{"use strict";tG=a(I(),1),oG=a(st(),1),nG=a(eG(),1);rG=Zne});import{useNavigate as Qne}from"@wordpress/route";function cG(e,t,o){let n=Qne(),r=(0,gv.useRef)(null),i=(0,sG.useSelect)(s=>{let l=s(aG.store).getEntityRecord("postType",e,t);return!l||!("status"in l)?null:String(l.status)},[e,t]);(0,gv.useEffect)(()=>{let s=e+"/"+t;i==="auto-draft"?r.current=s:i&&r.current===s&&(r.current=null,n({to:o(e,t),replace:!0}))},[i,e,t,n,o])}var gv,sG,aG,lG=c(()=>{"use strict";gv=a(I(),1),sG=a(st(),1),aG=a(Fo(),1)});import{useNavigate as Jne,useLinkProps as ere}from"@wordpress/route";import{unlock as tre,SiteIconBackButton as ore}from"@spacepress-admin/admin-toolkit";function dG(){let{permalink:e,label:t}=(0,Dm.useSelect)(n=>{let r=n(us.store),i=r.getCurrentPostType(),s=i?n(pG.store).getPostType(i):void 0;return{permalink:s&&r.isCurrentPostPublished()&&r.getPermalink(),label:s?.labels?.view_item}},[]);return e?(0,Xt.jsx)(us.PluginMoreMenuItem,{icon:Z1,...{href:e,target:"_blank",rel:"noopener noreferrer"},children:t||(0,kd.__)("View post","spacepress-admin")}):null}function are({to:e}){let t=Gy(),o=(0,ua.useMediaQuery)(t?.compact?"(max-width: 600px)":"(max-width: 360px)");return(0,Cr.useEffect)(()=>{if(t)return TE(!0),()=>TE(!1)},[t]),t?.compact?(0,Xt.jsxs)("nav",{className:"spacepress-editor-navigation","aria-label":(0,kd.__)("Dashboard","spacepress-admin"),children:[(0,Xt.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Ip,label:(0,kd.__)("Go back","spacepress-admin"),onClick:()=>Im("admin")}),(0,Xt.jsx)(us.PluginMoreMenuItem,{icon:Ua,onClick:()=>Im("palette"),children:(0,kd.__)("Search","spacepress-admin")}),o&&(0,Xt.jsx)(dG,{})]}):(0,Xt.jsxs)(Xt.Fragment,{children:[!t&&(0,Xt.jsx)(ore,{to:e}),o&&(0,Xt.jsx)(dG,{})]})}function cre(e,t,o){return e==="wp_template_part"?t.endsWith("//header")?"/design/navigation/list":"/":e==="wp_navigation"?"/design/navigation/list":o.startsWith("/types/")?`/types/${encodeURIComponent(e)}`:o.slice(0,o.lastIndexOf("/"))||"/"}function lre({settings:e,postType:t,postId:o,templateId:n,isPreview:r=!1,editLink:i,entityEditorPath:s}){let l=i??s(t,o);rG(),cG(t,o,s);let d=Jne(),p=(0,Cr.useRef)(),u=(0,ua.useRefEffect)(V=>{V.inert=!0;function Q(){i!==null&&d({to:l})}return V.parentElement?.addEventListener("click",Q),()=>{V.parentElement?.removeEventListener("click",Q),V.inert=!1}},[d,l,i]),{page:m,site:g,images:h,body:b,setBody:y,deck:f,styleRef:v,focusRef:x,revisionsRef:S,styled:w,setStyled:R}=qW(t,o,r),_=IW(b,t,o,r),E=(0,ua.useMergeRefs)([v,x,r?u:null,p,y]),P=(0,Cr.useRef)(null),M=ere({to:l}),T=(0,ua.usePrevious)(r)??r;(0,Cr.useEffect)(()=>{r!==T&&(r?P.current?.focus():p.current?.focus())},[r,T]);let D=ZW({postType:t,postId:o},r,s),L=!!(t&&o&&!r&&t!=="wp_template"),k=(0,Dm.useSelect)(V=>L&&V(us.store).getRenderingMode()==="template-locked",[L]),{setRenderingMode:A}=(0,Dm.useDispatch)(us.store);(0,Cr.useLayoutEffect)(()=>{k&&A("post-only")},[k,A]);let O=(0,Cr.useMemo)(()=>({...e,...D,...L&&{supportsTemplateMode:!1,availableTemplates:{},defaultRenderingMode:"post-only"},templateLock:_.mode==="content"&&e.templateLock!=="contentOnly"?"all":e.templateLock,canLockBlocks:_.mode==="content"?!1:e.canLockBlocks??!0,codeEditingEnabled:_.mode==="content"?!1:e.codeEditingEnabled??!0,isPreviewMode:r||_.mode==="interact"}),[e,r,L,D,_.mode]);return!t||!o?null:(0,Xt.jsxs)("div",{ref:S,className:"spacepress-admin-site-editor",children:[(0,Xt.jsxs)(nre,{postType:t,postId:o,templateId:L?void 0:n,settings:O,styles:e.styles,forceDisableBlockTools:r,contentRef:E,iframeProps:{tabIndex:r?-1:0},children:[!r&&(0,Xt.jsx)(ire,{children:(0,Xt.jsx)(YW,{canvas:_,page:m,site:g,body:b,deck:f,styled:w,setStyled:R,children:(0,Xt.jsx)(are,{to:cre(t,o,l)})})}),g&&h.map((V,Q)=>(0,Xt.jsx)(bW,{postId:o,postType:t,slot:V,interact:_.mode==="interact"},o+":"+Q)),(0,Xt.jsx)(sre,{})]}),_.mode==="interact"&&(0,Xt.jsx)(TW,{body:b,exit:_.exit}),(0,Xt.jsx)(rre,{isActive:!r}),r&&i!==null&&(0,Xt.jsx)("a",{...M,className:K("spacepress-admin-site-editor__hyperlink",M.className),"aria-label":(0,kd.__)("Edit","spacepress-admin"),ref:P})]})}var Cr,pG,Dm,us,kd,ua,Xt,nre,rre,ire,sre,dre,uG,mG=c(()=>{"use strict";Se();_t();lt();AE();Cr=a(I(),1),pG=a(Fo(),1),Dm=a(st(),1),us=a(aa(),1),kd=a(Xe(),1),ua=a(nc(),1);Qy();uW();fW();xW();KW();YE();XW();QW();iG();lG();Xt=a(C(),1),{Editor:nre,FullscreenMode:rre,BackButton:ire,PreferencesModal:sre}=tre(us.privateApis);dre=(0,Cr.lazy)(async()=>{let[{withEditor:e,withStylesId:t},{entityEditorPath:o}]=await Promise.all([import("@spacepress-admin/lazy-editor"),import("@spacepress-admin/schema")]);function n(r){return(0,Xt.jsx)(lre,{...r,entityEditorPath:o})}return{default:t(e(n))}}),uG=dre});import{unlock as pre}from"@spacepress-admin/admin-toolkit";function mre({settings:e,template:t,postType:o,postId:n}){let r=(0,hv.useRef)(null);return(0,ms.jsx)("div",{className:"spacepress-admin-site-editor",children:(0,ms.jsx)(ki.BlockContextProvider,{value:{postId:n,postType:o},children:(0,ms.jsx)(ure,{value:t,settings:e,children:(0,ms.jsx)(ki.__unstableIframe,{onLoad:()=>{r.current&&(r.current.style.height="100%",r.current.style.width="100%")},ref:r,children:(0,ms.jsxs)(fG.Disabled,{children:[(0,ms.jsx)(ki.__unstableEditorStyles,{styles:e.styles}),(0,ms.jsx)(ki.BlockList,{renderAppender:!1})]})})})})})}var hv,fG,ki,ms,ure,fre,gG,hG=c(()=>{"use strict";hv=a(I(),1),fG=a(oo(),1),ki=a(xd(),1);Qy();ms=a(C(),1),{ExperimentalBlockEditorProvider:ure}=pre(ki.privateApis);fre=(0,hv.lazy)(async()=>{let{withEditor:e,withStylesId:t}=await import("@spacepress-admin/lazy-editor");return{default:t(e(mre))}}),gG=fre});function QE({url:e}){let t=new URL(e,window.origin);return t.searchParams.set("na_site_preview","1"),(0,xG.jsx)("iframe",{src:t.toString(),title:(0,bG.__)("Preview","spacepress-admin"),style:{display:"block",border:"none",width:"100%",height:"100%",backgroundColor:"#fff"}})}var bG,xG,yG=c(()=>{"use strict";bG=a(Xe(),1),xG=a(C(),1)});var wG=Ct((QYe,vG)=>{"use strict";vG.exports=window.wp.blockSerializationDefaultParser});function gre(e){let t=(0,fs.rawHandler)({HTML:e}),o=e;for(let r of t){let i=(0,fs.getBlockContent)(r);if(t.length===1&&i===`<p>${e}</p>`)return t;let s=o.startsWith(i)?i:i.replace(/^(<h[1-6]) class="wp-block-heading">/,"$1>");if(!s||!o.startsWith(s))break;o=o.slice(s.length).trimStart()}if(!o)return t;let n=(0,fs.createBlock)("core/html",{},[],[e]);return[n.innerContent?n:(0,fs.createBlock)("core/html",{content:e})]}function CG(e,t,o){if(e.startsWith("wp_")||e==="attachment")return;let n=(0,bv.select)(JE.store),r=n.getEntityConfig("postType",e);if(!r?.transientEdits?.blocks||r.syncConfig&&(window._wpCollaborationEnabled||window.__experimentalEnableRealTimeCollaboration)||n.getEntityRecordEdits("postType",e,t))return;let i=(0,fs.parse)(o).flatMap(s=>s.name==="core/missing"&&!s.attributes.originalName&&s.originalContent?gre(s.originalContent):[s]);(0,bv.dispatch)(JE.store).editEntityRecord("postType",e,t,{blocks:i},{undoIgnore:!0})}var fs,JE,bv,RG=c(()=>{"use strict";fs=a(cv(),1),JE=a(Fo(),1),bv=a(st(),1)});import{unlock as hre}from"@spacepress-admin/admin-toolkit";function EG(e){let t=[];return e.forEach(o=>{t.push(o),o.innerBlocks&&t.push(...EG(o.innerBlocks))}),t}function xv(e){if(e&&typeof e=="object"&&"content"in e){let{content:t}=e;if(t&&typeof t=="object"&&"raw"in t)return typeof t.raw=="string"?t.raw:void 0}}function bre(e){if(e&&typeof e=="object"&&"styles_post_id"in e)return typeof e.styles_post_id=="string"?e.styles_post_id:void 0}async function yv(e,t){if(!e)return;let o=[],n=(0,_G.parse)(e);t&&n.some(r=>!r.blockName&&r.innerHTML.trim())&&CG(t.postType,t.postId,e);for(let r of EG(n))if(r.blockName==="core/template-part"&&r.attrs){let i=r.attrs.theme,s=r.attrs.slug;typeof i=="string"&&typeof s=="string"&&o.push((0,Eo.resolveSelect)(ko.store).getEntityRecord("postType","wp_template_part",`${i}//${s}`).then(l=>yv(xv(l))))}else if(r.blockName==="core/navigation"){o.push((0,Eo.resolveSelect)(ko.store).getEntityRecords("root","menu",{per_page:-1,context:"view"})),o.push((0,Eo.resolveSelect)(ko.store).getEntityRecords("postType","page",{parent:0,order:"asc",orderby:"id",per_page:-1,context:"view"})),o.push((0,Eo.resolveSelect)(ko.store).getEntityRecords("postType","wp_navigation",{per_page:100,status:["publish","draft"],order:"desc",orderby:"date"}));let i=r.attrs?.ref;typeof i=="string"||typeof i=="number"?o.push((0,Eo.resolveSelect)(ko.store).getEntityRecord("postType","wp_navigation",i,{context:"edit"}).then(s=>yv(xv(s)))):o.push(hre((0,Eo.resolveSelect)(ko.store)).getNavigationFallbackId().then(s=>(0,Eo.resolveSelect)(ko.store).getEntityRecord("postType","wp_navigation",s,{context:"edit"}).then(l=>yv(xv(l)))))}else r.blockName==="core/page-list"&&o.push((0,Eo.resolveSelect)(ko.store).getEntityRecords("postType","page",{per_page:100,_fields:["id","link","menu_order","parent","title","type"],orderby:"menu_order",order:"asc"}));return await Promise.all(o)}async function SG(e){if(e)return Promise.allSettled([(0,Eo.resolveSelect)(ko.store).canUser("update",{kind:"root",name:"globalStyles",id:e}),(0,Eo.resolveSelect)(ko.store).getEntityRecord("root","globalStyles",e)])}async function xre(e){if(!e||"url"in e||"getTemplate"in e)return null;let t,o,n=[];if("postId"in e){if(!(await(0,Eo.resolveSelect)(ko.store).getCurrentTheme())?.is_block_theme)return null;t=e.postType,o=e.postId}else{let[r,i,s]=await Promise.all([(0,Eo.resolveSelect)(ko.store).getCurrentTheme(),(0,Eo.resolveSelect)(ko.store).canUser("update",{kind:"root",name:"site"}),(0,Eo.resolveSelect)(ko.store).getDefaultTemplateId({slug:"front-page"})]);if(!r?.is_block_theme||!i)return null;s&&n.push({postType:"wp_template",postId:s})}return t&&o&&n.push({postType:t,postId:o}),n}async function Om(e){if(!e||"url"in e)return;try{let{editorPost:o,loadEditorAssets:n}=await import("@spacepress-admin/lazy-editor");await n("postType"in e?o(e.postType,e.postId):void 0)}catch(o){throw new Id("Could not load editor assets",{cause:o})}let t;if("getTemplate"in e)e.postType&&e.postId?t=[{postType:e.postType,postId:e.postId}]:t=[];else{let o=await xre(e);if(o===null)return;t=o}await Promise.allSettled([...t.map(async({postType:o,postId:n})=>(0,Eo.resolveSelect)(ko.store).getEntityRecord("postType",o,n).then(r=>Promise.all([yv(xv(r),{postType:o,postId:n}),SG(bre(r))]))),(0,Eo.resolveSelect)(ko.store).canUser("update",{kind:"root",name:"site"}),(0,Eo.resolveSelect)(ko.store).__experimentalGetCurrentGlobalStylesId().then(SG),(0,Eo.resolveSelect)(ko.store).__experimentalGetCurrentThemeBaseGlobalStyles()])}var Eo,ko,_G,Id,ek=c(()=>{"use strict";Eo=a(st(),1),ko=a(Fo(),1),_G=a(wG(),1);RG();Id=class extends Error{}});var PG={};Mt(PG,{default:()=>IG});import{privateApis as yre}from"@wordpress/route";import{unlock as nk}from"@spacepress-admin/admin-toolkit";function wre(e){let t="postType"in e?e.postType:void 0,o="postId"in e?e.postId:void 0,n=(0,tk.useSelect)(l=>{if(t||o)return null;let{getHomePage:d}=nk(l(ok.store));return d()},[t,o]),r=t||n?.postType,i=o||n?.postId,s=(0,tk.useSelect)(l=>{if(!(!r||!i))return r==="wp_template"?i:nk(l(ok.store)).getTemplateId(r,i)},[r,i]);return(0,ma.jsx)(uG,{postType:r,postId:i,templateId:s,isPreview:e.isPreview,editLink:e.editLink})}function Cre(e){return"url"in e?(0,ma.jsx)(QE,{url:e.url}):e.template&&e.template.length>0&&"postType"in e&&"postId"in e?(0,ma.jsx)(gG,{template:e.template,postType:e.postType,postId:e.postId}):(0,ma.jsx)(wre,{...e})}function IG({currentRouteId:e}){let{canvas:t,canvasLoaded:o}=vre({from:e})??{},[n,r]=(0,Lm.useState)(),[i,s]=(0,Lm.useState)({isLoaded:!1,template:[]});if((0,Lm.useEffect)(()=>{let u=!1;return t&&Rre(t,o).then(m=>{u||s({isLoaded:!0,template:m.template})}).catch(m=>{if(m instanceof Id){u||r(m);return}u||s({isLoaded:!0,template:void 0})}),()=>{u=!0}},[t,o]),n)throw n;let{component:l,...d}=t??{},p=l??Cre;return i.isLoaded?(0,ma.jsx)(p,{...d,template:i.template??[]}):(0,ma.jsx)(Lt,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:(0,ma.jsx)(kG.ProgressBar,{})})}var tk,ok,Lm,kG,ma,vre,Rre,TG=c(()=>{"use strict";tk=a(st(),1),ok=a(Fo(),1),Lm=a(De(),1),kG=a(oo(),1);br();mG();hG();yG();ek();ma=a(C(),1),{useLoaderData:vre}=nk(yre);Rre=async(e,t)=>{try{await(t??Om(e))}catch(n){if(!t||!(n instanceof Id))throw n;await Om(e)}return{template:e&&"getTemplate"in e?await e.getTemplate?.():void 0}}});var ZG=a(Vk(),1),QG=a(Od(),1);var Uk=a(Fo(),1),jk=a(st(),1),Wk=a(Ev(),1),Gk=(e,t)=>{let{path:o,method:n="GET"}=e;if(n!=="GET"||!o)return t(e);let r=o.match(/^(\/[^?]+)\/\d+\?context=edit$/);if(!r)return t(e);let i=(0,jk.select)(Uk.store);if(!i.hasFinishedResolution("getEntitiesConfig",["postType"]))return t(e);let l=i.getEntitiesConfig("postType").some(({baseURL:d,name:p})=>d===r[1]&&p!=="attachment"&&!p.startsWith("wp_"));return t(l?{...e,path:(0,Wk.addQueryArgs)(o,{_embed:"author"})}:e)};var Ad=a(I(),1),er=a(st(),1),YKe=a(gs(),1);import{privateApis as Yre}from"@wordpress/route";import{unlock as Kre}from"@spacepress-admin/admin-toolkit";var dk=a(I(),1);br();var UG=a(gs(),1);Se();var jG=a(Xe(),1),ak=a(st(),1),ck=a(Fo(),1);import{privateApis as Lre}from"@wordpress/route";import{Page as Vre,useColorPreference as Fre,unlock as Hre}from"@spacepress-admin/admin-toolkit";Se();var yo=a(I(),1);_t();var vv=a(gs(),1);lt();var Ii=a(oo(),1),MG=a(Fo(),1),Dc=a(Xe(),1),wv=a(nc(),1),NG=a(Ty(),1),Wr=a(st(),1),Cv=a(Ay(),1),DG=a(iE(),1);import{NavigableRegion as Sre,useColorPreference as _re,Page as Ere,unlock as kre,EntityValidityProvider as Ire,useSiteName as Pre}from"@spacepress-admin/admin-toolkit";import{speak as Tre}from"@wordpress/a11y";import{privateApis as Are}from"@wordpress/route";var Ec=a(I(),1);br();var ia=a(Xe(),1),kE=a(st(),1);lt();Xn();Se();_t();br();var Oy=a(oo(),1);lt();var AU=a(I(),1),MU=a(oo(),1),NU=a(C(),1);import{privateApis as soe}from"@wordpress/route";import{unlock as aoe}from"@spacepress-admin/admin-toolkit";var{createLink:coe}=aoe(soe);function loe(e,t){return(0,NU.jsx)(MU.__experimentalItem,{as:"a",ref:t,...e})}var doe=(0,AU.forwardRef)(loe),poe=coe(doe),Ny=poe;var VU=a(I(),1);_t();var FU=a(oo(),1),HU=a(ge(),1);lt();var Dy={home:bl,dashboard:bl,page:xl,pages:xl,post:_l,verse:_l,book:wl,docs:wl,postContent:wl,postList:Hh,list:Hh,listView:wh,table:su,database:su,grid:hl,image:za,media:za,brush:Ui,calendar:k1,design:Ui,settings:$i,cog:$i,gear:$i,clock:Yh,location:Rh,star:Wh,person:Lh,mail:ah,people:As,pin:y0,users:As,plugins:vl,postAuthor:Lh,comment:Wi,comments:Wi,commentContent:Wi,envelope:ah,store:ja,commerce:ja,cart:ja,products:ja,globe:Gi,globals:Gi,shield:Cl,starEmpty:Wh,identity:Cl,lock:m0,mapMarker:Rh,key:c0,tool:Ms,tools:Ms,chartBar:Ts,analytics:Ts,layout:d0,box:_1,archive:kp,bell:Ap,tag:V0,time:Yh,category:Wg,code:rh,file:ph,wordpress:mu,styles:Wa,navigation:Zp,payment:yl,paragraph:Ph,"admin-home":bl,"admin-page":xl,"admin-post":_l,"admin-media":za,"admin-comments":Wi,"admin-appearance":Ui,"admin-plugins":vl,"admin-users":As,"admin-tools":Ms,"admin-settings":$i,"admin-generic":$i,"admin-site":Gi,"admin-site-alt3":Gi,"admin-network":Gi,"admin-customizer":Wa,"admin-links":Zp,"book-alt":wl,"chart-bar":Ts,"chart-area":Ts,"chart-line":Ts,"chart-pie":Ts,"editor-code":rh,"editor-table":su,"grid-view":hl,"list-view":wh,"media-document":ph,"media-archive":kp,"shield-alt":Cl,"wordpress-alt":mu,groups:As,networking:Gi,"products-alt":ja,money:yl,"money-alt":yl,art:Ui,category_icon:Wg};function DU(e){let t=e.trim();if(t){if(Object.hasOwn(Dy,t))return Dy[t];if(t.startsWith("dashicons-")){let o=t.slice(10);if(Object.hasOwn(Dy,o))return Dy[o]}}}function OU(e){e("dashboard",{icon:bl}),e("settings",{icon:$i}),e("settings-general",{icon:$i}),e("settings-users",{icon:As}),e("settings-reading",{icon:Ph}),e("settings-discussion",{icon:Wi}),e("settings-plugins",{icon:vl}),e("settings-tools",{icon:Ms}),e("settings-deployments",{icon:kp}),e("settings-experiments",{icon:Ms}),e("design",{icon:Ui}),e("design-styles",{icon:Wa}),e("design-navigation",{icon:Zp}),e("page",{icon:xl}),e("post",{icon:_l}),e("plugins",{icon:vl}),e("attachment",{icon:za}),e("media",{icon:za}),e("comment",{icon:Wi}),e("comments",{icon:Wi}),e("globals",{icon:Gi}),e("tools",{icon:Ms}),e("users",{icon:As}),e("users-identity",{icon:Cl}),e("classic",{icon:mu}),e("finance",{icon:yl})}var ym=a(C(),1);function LU(e){return(0,VU.isValidElement)(e)&&(e.type===HU.SVG||e.type==="svg")}function xi(e){if(LU(e))return(0,ym.jsx)(Qe,{icon:e});if(typeof e=="string"){if(e.startsWith("data:"))return(0,ym.jsx)("img",{src:e,alt:"","aria-hidden":"true",style:{width:"20px",height:"20px",display:"block",padding:"2px"}});let t=DU(e);if(LU(t))return(0,ym.jsx)(Qe,{icon:t});if(e.startsWith("dashicons-")){let o=e.replace(/^dashicons-/,"");return(0,ym.jsx)(FU.Dashicon,{style:{padding:"2px"},icon:o,"aria-hidden":"true"})}return null}return e??null}_t();var BU=a(C(),1);function ss({badge:e}){return e==null||e===""?null:(0,BU.jsx)(a_,{children:String(e)})}if(!document.head.querySelector("style[data-wp-hash='23cb1774b1']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","23cb1774b1"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-item.components-item {
  color: var(--wpds-color-foreground-interactive-neutral-weak);
  width: calc(100% - 24px);
  min-height: 32px;
  font-family: var(--wpds-typography-font-family-body, -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu", "Cantarell", "Helvetica Neue", sans-serif);
  font-weight: var(--wpds-typography-font-weight-default, 400);
  font-size: var(--wpds-typography-font-size-md, 13px);
  line-height: var(--wpds-typography-line-height-sm, 20px);
  border: none;
  align-items: center;
  margin-block-end: 4px;
  margin-inline: 12px;
  padding-block: 0;
  padding-inline: 4px;
  display: flex;
}

.spacepress-admin-sidebar-dropdown-item__children .spacepress-admin-sidebar-navigation-item.components-item {
  min-height: 32px;
}

.spacepress-admin-sidebar-navigation-item.components-item {
  border-radius: var(--wpds-border-radius-sm);
}

.spacepress-admin-sidebar-navigation-item.components-item.active, .spacepress-admin-sidebar-navigation-item.components-item:hover, .spacepress-admin-sidebar-navigation-item.components-item:focus, .spacepress-admin-sidebar-navigation-item.components-item[aria-current="true"] {
  color: var(--wpds-color-foreground-interactive-neutral-active);
}

.spacepress-admin-sidebar-navigation-item.components-item:has(.active) {
  color: var(--wpds-color-foreground-interactive-neutral-active);
  background: var(--wpds-color-background-interactive-neutral-weak-active);
}

.spacepress-admin-sidebar-navigation-item.components-item.active {
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
  color: var(--wpds-color-foreground-interactive-neutral-active);
  background: var(--wpds-color-background-interactive-neutral-weak-active);
}

.spacepress-admin-sidebar-navigation-item.components-item svg:last-child {
  padding: 4px;
}

.spacepress-admin-sidebar-navigation-item.components-item[aria-current="true"] {
  color: var(--wpds-color-foreground-interactive-brand-active);
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
}

.spacepress-admin-sidebar-navigation-item.components-item:focus-visible {
  transform: translateZ(0);
}

.spacepress-admin-sidebar-navigation-item.components-item.with-suffix {
  padding-right: 16px;
}
`)),document.head.appendChild(e)}var ea=a(C(),1);function vm({className:e,icon:t,children:o,badge:n,to:r}){let i=new URL(r,window.origin).origin!==window.origin,s=i||/^(?:[a-z][a-z\d+.-]*:|\/\/)/i.test(r),l=(0,ea.jsxs)(Lt,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[xi(t),(0,ea.jsx)(Oy.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:o}),(0,ea.jsx)(ss,{badge:n})]});return s?(0,ea.jsxs)(Oy.__experimentalItem,{as:"a",href:r,target:i?"_blank":void 0,rel:i?"noopener noreferrer":void 0,className:K("spacepress-admin-sidebar-navigation-item",e),children:[l,i&&(0,ea.jsx)(Qe,{icon:w1,size:20})]}):(0,ea.jsx)(Ny,{to:r,className:K("spacepress-admin-sidebar-navigation-item",e),children:l})}Se();_t();br();var Ly=a(oo(),1),zU=a(Xe(),1);lt();var wc=a(C(),1);function cE({className:e,id:t,icon:o,children:n,badge:r,onNavigate:i}){let s=l=>{l.preventDefault(),i({id:t,direction:"forward"})};return(0,wc.jsx)(Ly.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:s,children:(0,wc.jsxs)(Lt,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[xi(o),(0,wc.jsx)(Ly.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,wc.jsx)(ss,{badge:r}),(0,wc.jsx)(Qe,{icon:(0,zU.isRTL)()?Dp:Lp})]})})}Se();_t();br();var ta=a(oo(),1);lt();var UU=a(nc(),1),jU=a(st(),1);Xn();if(!document.head.querySelector("style[data-wp-hash='b919e0ed01']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","b919e0ed01"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-dropdown-item__children {
  flex-direction: column;
  margin-block: -2px 2px;
  padding: 2px;
  display: flex;
  overflow: hidden;
}

.spacepress-admin-sidebar-dropdown-item__children .spacepress-admin-sidebar-navigation-item {
  padding-left: 32px;
}

.spacepress-admin-sidebar-dropdown-item__chevron.is-up {
  transform: rotate(180deg);
}
`)),document.head.appendChild(e)}var Hr=a(C(),1),uoe=.2;function lE({className:e,id:t,icon:o,children:n,badge:r,isExpanded:i,onToggle:s}){let d=(0,jU.useSelect)(u=>u(Ve).getMenuItems(),[]).filter(u=>u.parent===t),p=(0,UU.useReducedMotion)();return(0,Hr.jsxs)("div",{className:"spacepress-admin-sidebar-dropdown-item",children:[(0,Hr.jsx)(ta.__experimentalItem,{className:K("spacepress-admin-sidebar-navigation-item",e),onClick:u=>{u.preventDefault(),u.stopPropagation(),s()},onMouseDown:u=>u.preventDefault(),children:(0,Hr.jsxs)(Lt,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[xi(o),(0,Hr.jsx)(ta.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Hr.jsx)(ss,{badge:r}),(0,Hr.jsx)(Qe,{icon:N1,className:K("spacepress-admin-sidebar-dropdown-item__chevron",{"is-up":i})})]})}),(0,Hr.jsx)(ta.__unstableAnimatePresence,{initial:!1,children:i&&(0,Hr.jsx)(ta.__unstableMotion.div,{initial:{height:0},animate:{height:"auto"},exit:{height:0},transition:{type:"tween",duration:p?0:uoe,ease:"easeOut"},className:"spacepress-admin-sidebar-dropdown-item__children",role:"list",children:d.map((u,m)=>(0,Hr.jsx)(vm,{to:u.to,badge:u.badge,icon:u.icon,children:u.label},m))})})]})}_t();br();var WU=a(oo(),1),GU=a(Xe(),1);lt();var Cc=a(C(),1);function dE({className:e,id:t,icon:o,children:n,badge:r,to:i,onNavigate:s}){let l=p=>{s({id:t,direction:"forward"})},d=(0,Cc.jsxs)(Lt,{direction:"row",justify:"flex-start",gap:2,align:"center",style:{flexGrow:"1"},children:[xi(o),(0,Cc.jsx)(WU.FlexBlock,{className:"spacepress-admin-sidebar__item-label",children:n}),(0,Cc.jsx)(ss,{badge:r}),(0,Cc.jsx)(Qe,{icon:(0,GU.isRTL)()?Dp:Lp})]});return(0,Cc.jsx)(Ny,{to:i,className:e,onClick:l,children:d})}_t();br();var pd=a(oo(),1),Vy=a(Xe(),1);lt();var $U=a(nc(),1);if(!document.head.querySelector("style[data-wp-hash='e42331c218']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e42331c218"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar-navigation-screen {
  padding-block-end: 4px;
}

.spacepress-admin-sidebar-navigation-screen .components-text {
  color: var(--wpds-color-foreground-content-neutral);
}

.spacepress-admin-sidebar-navigation-screen__title-icon {
  padding: 12px 16px 8px;
  position: sticky;
  top: 0;
}

.spacepress-admin-sidebar-navigation-screen__title {
  overflow-wrap: break-word;
  flex-grow: 1;
}

.spacepress-admin-sidebar-navigation-screen__title.spacepress-admin-sidebar-navigation-screen__title, .spacepress-admin-sidebar-navigation-screen__title.spacepress-admin-sidebar-navigation-screen__title .spacepress-admin-sidebar-navigation-screen__title {
  color: var(--wpds-color-foreground-content-neutral);
  line-height: 32px;
}

.spacepress-admin-sidebar-navigation-screen__actions {
  flex-shrink: 0;
  display: flex;
}

.spacepress-admin-sidebar-navigation-screen__content .block-editor-list-view-block-select-button {
  cursor: grab;
  padding: 8px 8px 8px 0;
}
`)),document.head.appendChild(e)}var yi=a(C(),1);import{useNavigate as moe}from"@wordpress/route";var foe=.3,goe={initial:e=>({x:e==="forward"?100:-100,opacity:0}),animate:{x:0,opacity:1},exit:e=>({x:e==="forward"?100:-100,opacity:0})};function pE({isRoot:e,title:t,actions:o,content:n,description:r,animationDirection:i,backMenuItem:s,navigationKey:l,onNavigate:d}){let p=(0,Vy.isRTL)()?Vp:Op,u=(0,$U.useReducedMotion)(),m=moe(),g=async h=>{h.preventDefault(),await m({to:s?.to??""}),d({id:s?.id,direction:"backward"})};return(0,yi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen",style:{overflow:"hidden",position:"relative",display:"grid",gridTemplateColumns:"1fr",gridTemplateRows:"1fr"},children:(0,yi.jsx)(pd.__unstableAnimatePresence,{initial:!1,children:(0,yi.jsxs)(pd.__unstableMotion.div,{custom:i,variants:goe,initial:"initial",animate:"animate",exit:"exit",transition:{type:"tween",duration:u?0:foe,ease:[.33,0,0,1]},style:{width:"100%",gridColumn:"1",gridRow:"1"},children:[(0,yi.jsxs)(Lt,{direction:"row",gap:2,align:"center",className:"spacepress-admin-sidebar-navigation-screen__title-icon",children:[!e&&(0,yi.jsx)(mt,{icon:p,onClick:g,label:(0,Vy.__)("Back","spacepress-admin"),size:"small",variant:"minimal",tone:"neutral"}),(0,yi.jsx)(pd.__experimentalHeading,{className:"spacepress-admin-sidebar-navigation-screen__title",level:1,size:"15px",children:t}),o&&(0,yi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen__actions",children:o})]}),r&&(0,yi.jsx)("div",{className:"spacepress-admin-sidebar-navigation-screen__description",children:r}),n]},l)})})}_t();br();var qU=a(oo(),1);lt();var wm=a(Xe(),1),YU=a(De(),1),KU=a(st(),1),XU=a(Fo(),1);Xn();import{Link as hoe}from"@wordpress/route";import{unlock as boe}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='e0760b708c']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","e0760b708c"),e.appendChild(document.createTextNode(`.spacepress-admin-user-menu-button__button {
  --wp-ui-button-aspect-ratio: 1;
  --wp-ui-button-padding-inline: 0;
}
`)),document.head.appendChild(e)}var Do=a(C(),1),{Menu:Rc}=boe(qU.privateApis);function xoe(){let{currentUser:e,logoutUrl:t}=(0,KU.useSelect)(i=>{let{getCurrentUser:s}=i(XU.store),{getDashboardContext:l}=i(Ve);return{currentUser:s(),logoutUrl:l().logout_url}},[]),o=e?.avatar_urls?.["48"],[n,r]=(0,YU.useState)();return(0,Do.jsx)(vc.Provider,{delay:0,children:(0,Do.jsxs)(vc.Root,{children:[(0,Do.jsxs)(Rc,{onOpenChange:()=>{},children:[(0,Do.jsx)(Rc.TriggerButton,{render:(0,Do.jsx)(vc.Trigger,{"aria-label":(0,wm.__)("Account","spacepress-admin"),render:(0,Do.jsx)(Vr,{variant:"minimal",size:"compact",tone:"neutral"}),className:"spacepress-admin-user-menu-button__button",children:o&&o!==n?(0,Do.jsx)("img",{src:o,onError:()=>r(o),alt:"",width:22,height:22,style:{objectFit:"cover",borderRadius:"50%"}}):(0,Do.jsx)(Qe,{size:22,icon:G1})})}),(0,Do.jsxs)(Rc.Popover,{children:[(0,Do.jsx)(Rc.Item,{render:(0,Do.jsx)(hoe,{to:"/profile"}),children:(0,Do.jsx)(Rc.ItemLabel,{children:(0,wm.__)("Profile","spacepress-admin")})}),(0,Do.jsx)(Rc.Item,{render:(0,Do.jsx)("a",{href:t}),children:(0,Do.jsx)(Rc.ItemLabel,{children:(0,wm.__)("Log out","spacepress-admin")})})]})]}),(0,Do.jsx)(vc.Popup,{children:(0,wm.__)("Account","spacepress-admin")})]})})}var ZU=xoe;_t();var By=a(st(),1),na=a(Xe(),1),Cj=a(Fo(),1),wE=a(Xz(),1);lt();var md=a(JU(),1),Rj=a(Ty(),1),CE=a(Ev(),1);vi();_m();import{SiteIconLink as Poe}from"@spacepress-admin/admin-toolkit";if(!document.head.querySelector("style[data-wp-hash='f2141add23']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","f2141add23"),e.appendChild(document.createTextNode(`.spacepress-admin-site-hub {
  background-color: var(--wpds-color-background-surface-neutral-weak);
  z-index: 1;
  flex-shrink: 0;
  grid-template-columns: 60px 1fr auto;
  align-items: center;
  padding-right: 16px;
  display: grid;
  position: sticky;
  top: 0;
}

.spacepress-admin-site-hub__actions {
  flex-shrink: 0;
}

.spacepress-admin-site-hub__title {
  align-items: center;
  display: flex;
}

.spacepress-admin-site-hub__title > span:first-child {
  max-width: 140px;
  margin-inline-start: 4px;
  text-decoration: none;
  overflow: hidden;
}

.spacepress-admin-site-hub__title:not(.spacepress-admin-site-hub__title--return) > span:last-child {
  opacity: 0;
  color: var(--wpds-color-foreground-content-neutral);
  transition: opacity .1s ease-out;
}

.spacepress-admin-site-hub__title:not(.spacepress-admin-site-hub__title--return):hover > span:last-child {
  opacity: 1;
}

@media not (prefers-reduced-motion) {
  .spacepress-admin-site-hub__title {
    transition: outline .1s ease-out;
  }
}

.spacepress-admin-site-hub__title:focus:not(:active) {
  outline: var(--wpds-border-width-focus) solid var(--wpds-color-stroke-focus);
  outline-offset: calc(-1 * var(--wpds-border-width-focus));
}

.spacepress-admin-site-hub__title-text {
  color: var(--wpds-color-foreground-content-neutral);
  font-size: 13px;
  font-weight: var(--wpds-typography-font-weight-emphasis, 499);
  text-overflow: ellipsis;
  white-space: nowrap;
  overflow: hidden;
}

.spacepress-admin-site-hub__url {
  color: var(--wpds-color-foreground-content-neutral-weak);
  text-overflow: ellipsis;
  white-space: nowrap;
  font-size: 12px;
  overflow: hidden;
}
`)),document.head.appendChild(e)}var Dn=a(C(),1),Toe={displayShortcut:md.displayShortcut.primary("k"),ariaKeyShortcut:md.rawShortcut.primary("k"),label:md.shortcutAriaLabel.primary("k")};function Aoe(){let{homeUrl:e,siteTitle:t}=(0,By.useSelect)(i=>{let{getEntityRecord:s}=i(Cj.store),l=s("root","__unstableBase");return{homeUrl:l?.home,siteTitle:!l?.name&&l?.url?(0,CE.filterURLForDisplay)(l?.url):l?.name}},[]),{open:o}=(0,By.useDispatch)(Rj.store),n=(0,na.__)("Open command palette","spacepress-admin"),r=So()?null:Sc();return(0,Dn.jsxs)("div",{className:"spacepress-admin-site-hub",children:[(0,Dn.jsx)(Poe,{to:"/","aria-label":(0,na.__)("Go to the Dashboard","spacepress-admin")}),r?(0,Dn.jsx)(rd,{href:wj(e,r),className:"spacepress-admin-site-hub__title spacepress-admin-site-hub__title--return","aria-label":r==="/"?(0,na.__)("Back to site","spacepress-admin"):(0,na.sprintf)((0,na.__)("Back to %s","spacepress-admin"),r),children:(0,Dn.jsxs)("span",{children:[(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,wE.decodeEntities)(t)}),(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__url",children:r==="/"?(0,na.__)("\u2190 Back to site","spacepress-admin"):`\u2190 ${r}`})]})}):(0,Dn.jsx)(rd,{href:e??"/",openInNewTab:!0,className:"spacepress-admin-site-hub__title",children:(0,Dn.jsxs)("span",{children:[(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__title-text",children:t&&(0,wE.decodeEntities)(t)}),(0,Dn.jsx)("div",{className:"spacepress-admin-site-hub__url",children:e?(0,CE.filterURLForDisplay)(e):"/"})]})}),(0,Dn.jsx)(os,{direction:"row",className:"spacepress-admin-site-hub__actions",children:(0,Dn.jsx)(mt,{variant:"minimal",tone:"neutral",icon:Ua,onClick:()=>o(),size:"compact",label:n,shortcut:Toe})})]})}var Sj=Aoe;var km=a(I(),1),Ej=a(st(),1);Xn();import{privateApis as Noe}from"@wordpress/route";import{unlock as Doe}from"@spacepress-admin/admin-toolkit";var Moe=(e,t)=>{if(!t||t===e)return!1;let o=i=>{let s=i.startsWith("/")?i:"/"+i;return s.endsWith("/")&&s.length>1?s.slice(0,-1):s},n=o(e),r=o(t);return n.startsWith(r)&&(n[r.length]==="/"||r==="/")},Em=(e,t)=>{let o=t.find(i=>i.to===e);if(o)return o;let n=null,r=0;for(let i of t)i.to&&Moe(e,i.to)&&i.to.length>r&&(n=i,r=i.to.length);return n},RE=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o&&o.parent){let n=t.find(r=>r.id===o.parent);if(n?.parent_type==="drilldown")return n.id;if(n)return RE(n.id,t)}},SE=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o&&o.parent){let n=t.find(r=>r.id===o.parent);if(n?.parent_type==="dropdown")return n.id}},_E=(e,t)=>{if(!e)return;let o=t.find(n=>n.id===e);if(o){if(o.parent_type==="submenu")return o.id;if(o.parent){let n=t.find(r=>r.id===o.parent);return _E(n?.id,t)}}};var{useMatches:Ooe}=Doe(Noe),_j=(e,t)=>{if(e)return e.parent_type==="drilldown"?RE(e?.id,t):_E(e?.id,t)};function kj(){let e=Ooe(),t=(0,Ej.useSelect)(d=>d(Ve).getMenuItems(),[]),o=e[e.length-1]?.pathname??"",n=Em(o,t),[r,i]=(0,km.useState)(_j(n,t)),[s,l]=(0,km.useState)(SE(n?.id,t));return(0,km.useEffect)(()=>{let d=Em(o,t),p=_j(d,t),u=SE(d?.id,t);i(p),l(u)},[o,t]),[r,i,s,l]}_t();var Pj=a(oo(),1);lt();var ra=a(Xe(),1);import{Link as Loe}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='864b9ecd68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","864b9ecd68"),e.appendChild(document.createTextNode(`.spacepress-admin-nudge.components-notice {
  margin: 0 calc(4 * var(--wpds-dimension-gap-xs)) calc(4 * var(--wpds-dimension-gap-xs));
  padding: calc(2 * var(--wpds-dimension-gap-xs)) calc(3 * var(--wpds-dimension-gap-xs)) calc(3 * var(--wpds-dimension-gap-xs));
  background: var(--nudge-bg);
  border-radius: var(--wpds-border-radius-lg);
  border: 1px var(--nudge-border) solid;
  align-self: stretch;
}

.spacepress-admin-nudge__content {
  align-items: flex-start;
}

.spacepress-admin-nudge__title {
  color: var(--nudge-title-color);
  font-size: var(--wpds-typography-font-size-md);
  font-weight: 500;
  line-height: var(--wpds-typography-line-height-sm);
  opacity: .99;
  margin: 0;
}

.spacepress-admin-nudge__context {
  color: var(--nudge-context-color);
  line-height: var(--wpds-typography-line-height-sm);
}

.spacepress-admin-nudge__button {
  padding: var(--wpds-dimension-gap-xs) calc(2 * var(--wpds-dimension-gap-xs));
  --wp-ui-button-font-weight: 400;
  --wp-ui-button-font-size: var(--wpds-typography-font-size-md);
  --wp-ui-button-foreground-color: var(--nudge-button-color);
  --wp-ui-button-border-color: var(--nudge-button-color);
}

.spacepress-admin-nudge--info {
  --nudge-border: var(--wpds-color-foreground-interactive-neutral-disabled);
  --nudge-title-color: var(--wpds-color-foreground-content-neutral);
  --nudge-context-color: var(--wpds-color-foreground-content-neutral-weak);
  --nudge-bg: var(--wpds-color-background-surface-neutral);
  --nudge-button-color: var(--wpds-color-foreground-content-neutral);
}

.spacepress-admin-nudge--warning {
  --nudge-border: var(--wpds-color-foreground-content-caution-weak);
  --nudge-title-color: var(--wpds-color-foreground-content-caution);
  --nudge-context-color: var(--wpds-color-foreground-content-caution-weak);
  --nudge-bg: var(--wpds-color-background-surface-caution-weak);
  --nudge-button-color: var(--wpds-color-foreground-content-caution);
}

.spacepress-admin-nudge--error, .spacepress-admin-nudge--urgent {
  --nudge-border: var(--wpds-color-foreground-content-error-weak);
  --nudge-title-color: var(--wpds-color-foreground-content-error);
  --nudge-context-color: var(--wpds-color-foreground-content-error-weak);
  --nudge-bg: var(--wpds-color-background-surface-error-weak);
  --nudge-button-color: var(--wpds-color-foreground-content-error);
}
`)),document.head.appendChild(e)}var Br=a(C(),1),Voe={info:s0,warning:P1,star:D0,bell:Ap},Ij={primary:"solid",secondary:"outline",link:"minimal"},Foe={info:(0,ra.__)("Information","spacepress-admin"),warning:(0,ra.__)("Warning","spacepress-admin"),urgent:(0,ra.__)("Urgent","spacepress-admin"),error:(0,ra.__)("Error","spacepress-admin")},Hoe={info:"info",warning:"warning",urgent:"error",error:"error"};function Tj({nudge:e}){if(!e?.id||!e?.type||!e?.severity||!e?.title)return null;let t=e.icon?Voe[e.icon]:void 0,o=e.action?.style&&Ij[e.action.style]?Ij[e.action.style]:"outline";return(0,Br.jsx)(Pj.Notice,{status:Hoe[e.severity],isDismissible:!1,className:`spacepress-admin-nudge spacepress-admin-nudge--${e.severity}`,children:(0,Br.jsxs)(os,{direction:"row",gap:"sm",align:"flex-start",children:[t&&(0,Br.jsx)(Qe,{icon:t,size:24,"aria-label":(0,ra.sprintf)((0,ra.__)("%s notification","spacepress-admin"),Foe[e.severity]||e.severity)}),(0,Br.jsxs)(os,{direction:"column",gap:"sm",className:"spacepress-admin-nudge__content",children:[(0,Br.jsxs)(os,{direction:"column",children:[(0,Br.jsx)("h2",{className:"spacepress-admin-nudge__title",children:e.title}),e.content&&(0,Br.jsx)("div",{className:"spacepress-admin-nudge__context",children:e.content})]}),e.action&&(0,Br.jsx)(Vr,{variant:o,tone:"neutral",size:"compact",className:"spacepress-admin-nudge__button",render:(0,Br.jsx)(Loe,{to:e.action.url}),children:e.action.text})]})]})})}var Aj=a(I(),1);br();var zy=a(Xe(),1),Uy=a(oo(),1),_c=a(C(),1);import{Page as Boe}from"@spacepress-admin/admin-toolkit";var cs=class extends Aj.Component{constructor(t){super(t),this.state={hasError:!1}}static getDerivedStateFromError(t){return{hasError:!0,error:t}}componentDidCatch(t,o){console.error("Error in surface:",t,o)}render(){return this.state.hasError?(0,_c.jsx)(Boe,{title:(0,zy.__)("Something went wrong","spacepress-admin"),children:(0,_c.jsxs)(Lt,{direction:"column",gap:4,align:"flex-start",children:[(0,_c.jsx)("div",{style:{width:"100%"},children:(0,_c.jsx)(Uy.Notice,{status:"error",isDismissible:!1,children:(0,zy.__)("An error occurred while loading the content.","spacepress-admin")})}),!1,(0,_c.jsx)(Uy.Button,{variant:"primary",onClick:()=>{this.setState({hasError:!1,error:void 0})},children:(0,zy.__)("Try Again","spacepress-admin")})]})}):this.props.children}};if(!document.head.querySelector("style[data-wp-hash='29408a9679']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","29408a9679"),e.appendChild(document.createTextNode(`.spacepress-admin-sidebar__scrollable {
  flex-direction: column;
  height: 100%;
  display: flex;
  position: relative;
  overflow: auto;
}

.spacepress-admin-sidebar__content {
  contain: content;
  flex-grow: 1;
  position: relative;
}

.spacepress-admin-sidebar__sections {
  flex-direction: column;
  gap: 12px;
  display: flex;
}

.spacepress-admin-sidebar__section-label {
  letter-spacing: .06em;
  text-transform: uppercase;
  color: var(--wpds-color-foreground-content-neutral-weak);
  user-select: none;
  padding: 8px 12px 4px;
  font-size: 11px;
  font-weight: 600;
}

.spacepress-admin-sidebar__footer {
  background-color: var(--wpds-color-background-surface-neutral-weak);
  gap: 0;
  padding: 20px 16px 16px;
  position: sticky;
  bottom: 0;
}

.spacepress-admin-sidebar__section:has(.spacepress-admin-sidebar__item-label:not(:first-child)) .spacepress-admin-sidebar__item-label:first-child {
  padding-inline-start: 32px;
}
`)),document.head.appendChild(e)}var jy=a(I(),1);_t();var Mj=a(st(),1),Wy=a(Xe(),1),Nj=a(oo(),1);Xn();var xo=a(C(),1);import{Link as zoe,useNavigate as Uoe}from"@wordpress/route";import{unlock as joe}from"@spacepress-admin/admin-toolkit";var{Menu:xr}=joe(Nj.privateApis);function Dj(e){return!e.callback&&e.to&&!e.to.startsWith("/")&&e.to.includes("://")}function Oj(e,t){return o=>{if(e.callback)return e.callback(o);if(e.to&&t){if(!Dj(e))return t({to:e.to});window.open(e.to,"_blank","noreferrer")}}}function Woe(e){if(!(e.callback||!e.to))return Dj(e)?(0,xo.jsx)("a",{href:e.to,target:"_blank",rel:"noreferrer"}):(0,xo.jsx)(zoe,{to:e.to})}function Goe(e,t){return(0,xo.jsx)(xr.Item,{className:"spacepress-admin-site-hub_help-menu-item",onClick:Oj(e,t),children:e.label?(0,xo.jsx)(xr.ItemLabel,{children:e.label},`item-label-${e.id}`):null},e.id)}function $oe(e,t){return e.children?(0,xo.jsxs)(jy.default.Fragment,{children:[(0,xo.jsx)(xr.Separator,{}),(0,xo.jsxs)(xr.Group,{children:[e.label&&(0,xo.jsx)(xr.GroupLabel,{children:e.label}),EE(e.children,t)]})]},`group-${e.id}`):null}function qoe(e,t){return e.children?(0,xo.jsxs)(xr,{children:[(0,xo.jsx)(xr.SubmenuTriggerItem,{className:"spacepress-admin-site-hub_help-menu-item",children:(0,xo.jsx)(xr.ItemLabel,{children:e.label})}),(0,xo.jsx)(xr.Popover,{children:EE(e.children,t)})]},`submenu-${e.id}`):null}function EE(e,t){return!e||e.length===0?[]:e.map(o=>o.children&&o.children.length>0?o.parent_type==="dropdown"?$oe(o,t):qoe(o,t):Goe(o,t))}function Yoe({icon:e,item:t}){let[o,n]=(0,jy.useState)(!1),r=Oj(t),i=s=>{let l=r?.(s);if(l instanceof Promise)return n(!0),l.finally(()=>{n(!1)});n(!1)};return(0,xo.jsx)(mt,{size:"compact",variant:"minimal",tone:"neutral",loading:o,disabled:o,loadingAnnouncement:(0,Wy.sprintf)((0,Wy.__)("Loading %s\u2026","spacepress-admin"),t.label),icon:e,label:t.label||"",onClick:i,render:Woe(t)})}function Koe({parent:e,icon:t,label:o}){let n=(0,Mj.useSelect)(s=>s(Ve).getMetaMenuItems(e),[e]),r=n.length,i=Uoe();return r===0?null:r===1&&(!n[0].children||n[0].children.length===0)?(0,xo.jsx)(Yoe,{icon:t,item:n[0]}):(0,xo.jsxs)(xr,{children:[(0,xo.jsx)(xr.TriggerButton,{render:(0,xo.jsx)(mt,{size:"compact",variant:"minimal",tone:"neutral",icon:t,label:o})}),(0,xo.jsx)(xr.Popover,{className:"spacepress-admin-site-hub_help-menu",children:EE(n,i)})]})}var Lj=Koe;var jt=a(C(),1),Vj=["home","content","commerce","data","site","extensions"],Fj={content:(0,ia.__)("Content","spacepress-admin"),commerce:(0,ia.__)("Commerce","spacepress-admin"),data:(0,ia.__)("Data","spacepress-admin"),site:(0,ia.__)("Manage","spacepress-admin"),extensions:(0,ia.__)("Extensions","spacepress-admin"),system:(0,ia.__)("System","spacepress-admin")};function Xoe(e,t){return t||(e in Fj?Fj[e]:e.replace(/[-_]+/g," ").replace(/\b\w/g,o=>o.toUpperCase()))}function Zoe(e){if(!e.some(i=>!!i.section))return[{key:"default",label:null,items:e}];let o=new Map,n=[];for(let i of e){let l=(i.section?.trim()||"home").toLowerCase();if(!o.has(l)){let d=l==="home"?null:Xoe(l,i.sectionLabel);o.set(l,{key:l,label:d,items:[]}),!Vj.includes(l)&&l!=="system"&&n.push(l)}o.get(l).items.push(i)}return[...Vj,...n,"system"].map(i=>o.get(i)).filter(i=>i!==void 0&&i.items.length>0)}function Qoe(){let e=(0,kE.useSelect)(f=>f(Ve).getCurrentNudge(),[]),[t,o]=(0,Ec.useState)(null),[n,r,i,s]=kj(),l=(0,kE.useSelect)(f=>f(Ve).getMenuItems(),[]),d=(0,Ec.useMemo)(()=>l.find(f=>f.id===n),[l,n]),p=d?`${d.parent_type}-${d.id}`:"root",u=({id:f,direction:v})=>{o(v),r(f)},m=f=>{s(i===f?void 0:f)},g=(0,Ec.useMemo)(()=>l.filter(f=>f.parent===n),[l,n]),h=(0,Ec.useMemo)(()=>d?.parent!==void 0?l.find(({id:f})=>f===d.parent):l[0],[d,l]),b=f=>f.parent_type==="dropdown"?(0,jt.jsx)(lE,{id:f.id,className:"spacepress-admin-sidebar-navigation-item",icon:f.icon,badge:f.badge,isExpanded:i===f.id,onToggle:()=>m(f.id),children:f.label},f.id):f.parent_type==="drilldown"?(0,jt.jsx)(cE,{id:f.id,icon:f.icon,badge:f.badge,onNavigate:u,children:f.label},f.id):f.parent_type==="submenu"?(0,jt.jsx)(dE,{id:f.id,to:f.to,icon:f.icon,badge:f.badge,onNavigate:u,className:"spacepress-admin-sidebar-navigation-item",children:f.label},f.id):(0,jt.jsx)(vm,{to:f.to,icon:f.icon,badge:f.badge,children:f.label},f.id),y=(0,Ec.useMemo)(()=>d?null:Zoe(g),[d,g]);return(0,jt.jsx)(jt.Fragment,{children:(0,jt.jsxs)("div",{className:"spacepress-admin-sidebar__scrollable",children:[(0,jt.jsx)(Sj,{}),(0,jt.jsx)("div",{className:"spacepress-admin-sidebar__content",children:(0,jt.jsx)(pE,{isRoot:!d,title:d?d.label:"",backMenuItem:h,animationDirection:t||void 0,navigationKey:p,onNavigate:u,content:y?(0,jt.jsx)("div",{className:"spacepress-admin-sidebar__sections",children:y.map(f=>(0,jt.jsxs)("div",{className:"spacepress-admin-sidebar__section","data-section":f.key,children:[f.label&&(0,jt.jsx)("div",{className:"spacepress-admin-sidebar__section-label",children:f.label}),(0,jt.jsx)("div",{role:"list",children:f.items.map(b)})]},f.key))}):(0,jt.jsx)("div",{role:"list",children:g.map(b)})})}),e&&(0,jt.jsx)(cs,{children:(0,jt.jsx)(Tj,{nudge:e})}),(0,jt.jsx)(Lt,{direction:"column",gap:1,className:"spacepress-admin-sidebar__footer",children:(0,jt.jsxs)(Lt,{direction:"row",align:"center",justify:"space-between",children:[(0,jt.jsx)(ZU,{}),(0,jt.jsx)(Lt,{direction:"row",gap:1,justify:"space-between",align:"center",children:(0,jt.jsx)(Lj,{parent:"wp-logo",icon:$p,label:(0,ia.__)("Help","spacepress-admin")})})]})})]})})}var IE=Qoe;var kc=a(Ty(),1),Ic=a(De(),1),fd=a(Xe(),1);AE();var $y=a(st(),1);import{useNavigate as ene}from"@wordpress/route";Xn();function tne(){let e=ene(),t=(0,$y.useSelect)(n=>n(Ve).getMenuItems(),[]);return{commands:(0,Ic.useMemo)(()=>t.filter(n=>n.parent_type?t.some(r=>r.parent===n.id&&!r.parent_type):!0).map(n=>{let r=s=>{if(!s.parent)return[s.label];let l=t.find(d=>d.id===s.parent);return l?r(l).concat([s.label]):[s.label]},i=r(n);return{name:`spacepress-admin/navigate-${n.id}`,label:(0,fd.sprintf)((0,fd.__)("Go to %s","spacepress-admin"),i.join(" "+(0,fd._x)("\u203A","Hierarchical separator for navigation items","spacepress-admin")+" ")),icon:xi(n.icon)??void 0,callback:({close:s})=>{let l=n.parent_type?t.find(p=>p.parent===n.id&&!p.parent_type):void 0,d=l?l.to:n.to;/^https?:\/\//i.test(d)||d.startsWith("//")?window.location.assign(d):e({to:d}),s()}}}),[t,e])}}function zj(){return(0,kc.useCommandLoader)({name:"spacepress-admin/navigate",hook:tne}),null}function Uj(){let e=(0,$y.useRegistry)(),t=Gy(),o=(0,Ic.useRef)(!1);(0,Ic.useLayoutEffect)(()=>Bj(()=>{o.current=!0,e.dispatch(kc.store).open()}),[e]),(0,Ic.useLayoutEffect)(()=>{if(t)return e.subscribe(()=>{e.select(kc.store).isOpen()?o.current||(e.dispatch(kc.store).close(),Im("palette")):o.current=!1},kc.store)},[t,e])}if(!document.head.querySelector("style[data-wp-hash='c6362bdaff']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6362bdaff"),e.appendChild(document.createTextNode(`:root {
  --wpds-border-radius-lg: 8px;
  --wpds-border-radius-md: 4px;
  --wpds-border-radius-sm: 2px;
  --wpds-border-radius-xl: 12px;
  --wpds-border-radius-xs: 1px;
  --wpds-border-width-focus: 2px;
  --wpds-border-width-lg: 8px;
  --wpds-border-width-md: 4px;
  --wpds-border-width-sm: 2px;
  --wpds-border-width-xs: 1px;
  --wpds-color-background-indicator-brand: #3858e9;
  --wpds-color-background-indicator-error: #9c0000;
  --wpds-color-background-indicator-neutral: #1e1e1e;
  --wpds-color-background-indicator-success: #005e12;
  --wpds-color-background-indicator-warning: #6d4700;
  --wpds-color-background-interactive-brand-strong: #3858e9;
  --wpds-color-background-interactive-brand-strong-active: #2d48d9;
  --wpds-color-background-interactive-brand-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-brand-weak: #0000;
  --wpds-color-background-interactive-brand-weak-active: #e4e9f7;
  --wpds-color-background-interactive-brand-weak-disabled: #0000;
  --wpds-color-background-interactive-error: #0000;
  --wpds-color-background-interactive-error-active: #fff6f5;
  --wpds-color-background-interactive-error-disabled: #0000;
  --wpds-color-background-interactive-error-strong: #cc1818;
  --wpds-color-background-interactive-error-strong-active: #b80000;
  --wpds-color-background-interactive-error-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-error-weak: #0000;
  --wpds-color-background-interactive-error-weak-active: #fae4e0;
  --wpds-color-background-interactive-error-weak-disabled: #0000;
  --wpds-color-background-interactive-neutral: #fff;
  --wpds-color-background-interactive-neutral-active: #fff;
  --wpds-color-background-interactive-neutral-disabled: #fff;
  --wpds-color-background-interactive-neutral-strong: #1e1e1e;
  --wpds-color-background-interactive-neutral-strong-active: #2e2e2e;
  --wpds-color-background-interactive-neutral-strong-disabled: #e5e5e5;
  --wpds-color-background-interactive-neutral-weak: #0000;
  --wpds-color-background-interactive-neutral-weak-active: #ececec;
  --wpds-color-background-interactive-neutral-weak-disabled: #0000;
  --wpds-color-background-surface-brand: #ebeffa;
  --wpds-color-background-surface-caution: #fde893;
  --wpds-color-background-surface-caution-weak: #fff9ca;
  --wpds-color-background-surface-error: #fae4e0;
  --wpds-color-background-surface-error-weak: #fff6f5;
  --wpds-color-background-surface-info: #ddebfa;
  --wpds-color-background-surface-info-weak: #f3f9ff;
  --wpds-color-background-surface-neutral: #fcfcfc;
  --wpds-color-background-surface-neutral-strong: #fff;
  --wpds-color-background-surface-neutral-weak: #f3f3f3;
  --wpds-color-background-surface-success: #c0f8c9;
  --wpds-color-background-surface-success-weak: #ebffed;
  --wpds-color-background-surface-warning: #fde5bd;
  --wpds-color-background-surface-warning-weak: #fff7e1;
  --wpds-color-background-thumb-brand: #3858e9;
  --wpds-color-background-thumb-brand-active: #3858e9;
  --wpds-color-background-thumb-brand-disabled: #dbdbdb;
  --wpds-color-background-thumb-brand-strong: #eff0f2;
  --wpds-color-background-thumb-neutral: #f0f0f0;
  --wpds-color-background-thumb-neutral-disabled: #f0f0f0;
  --wpds-color-background-thumb-neutral-weak: #8b8b8b;
  --wpds-color-background-thumb-neutral-weak-active: #6c6c6c;
  --wpds-color-background-thumb-neutral-weak-disabled: #dbdbdb;
  --wpds-color-background-track-neutral: #dbdbdb;
  --wpds-color-background-track-neutral-disabled: #e5e5e5;
  --wpds-color-background-track-neutral-weak: #f0f0f0;
  --wpds-color-foreground-content-caution: #281d00;
  --wpds-color-foreground-content-caution-weak: #816900;
  --wpds-color-foreground-content-error: #470000;
  --wpds-color-foreground-content-error-weak: #cc1818;
  --wpds-color-foreground-content-info: #001b4f;
  --wpds-color-foreground-content-info-weak: #0069d5;
  --wpds-color-foreground-content-neutral: #1e1e1e;
  --wpds-color-foreground-content-neutral-weak: #6e6e6e;
  --wpds-color-foreground-content-success: #002900;
  --wpds-color-foreground-content-success-weak: #007e2e;
  --wpds-color-foreground-content-warning: #2e1900;
  --wpds-color-foreground-content-warning-weak: #906200;
  --wpds-color-foreground-interactive-brand: #3858e9;
  --wpds-color-foreground-interactive-brand-active: #0b0070;
  --wpds-color-foreground-interactive-brand-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-brand-strong: #eff0f2;
  --wpds-color-foreground-interactive-brand-strong-active: #eff0f2;
  --wpds-color-foreground-interactive-brand-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-error: #cc1818;
  --wpds-color-foreground-interactive-error-active: #470000;
  --wpds-color-foreground-interactive-error-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-error-strong: #f2efef;
  --wpds-color-foreground-interactive-error-strong-active: #f2efef;
  --wpds-color-foreground-interactive-error-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-active: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral-strong: #f0f0f0;
  --wpds-color-foreground-interactive-neutral-strong-active: #f0f0f0;
  --wpds-color-foreground-interactive-neutral-strong-disabled: #8b8b8b;
  --wpds-color-foreground-interactive-neutral-weak: #6e6e6e;
  --wpds-color-foreground-interactive-neutral-weak-active: #1e1e1e;
  --wpds-color-foreground-interactive-neutral-weak-disabled: #8b8b8b;
  --wpds-color-stroke-focus: #3858e9;
  --wpds-color-stroke-interactive-brand: #3858e9;
  --wpds-color-stroke-interactive-brand-active: #2336c7;
  --wpds-color-stroke-interactive-brand-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-error: #cc1818;
  --wpds-color-stroke-interactive-error-active: #9c0000;
  --wpds-color-stroke-interactive-error-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-error-strong: #cc1818;
  --wpds-color-stroke-interactive-neutral: #8b8b8b;
  --wpds-color-stroke-interactive-neutral-active: #6c6c6c;
  --wpds-color-stroke-interactive-neutral-disabled: #dbdbdb;
  --wpds-color-stroke-interactive-neutral-strong: #6c6c6c;
  --wpds-color-stroke-surface-brand: #b0bcdb;
  --wpds-color-stroke-surface-brand-strong: #3858e9;
  --wpds-color-stroke-surface-caution: #cfc18a;
  --wpds-color-stroke-surface-caution-strong: #816900;
  --wpds-color-stroke-surface-error: #e1b1a9;
  --wpds-color-stroke-surface-error-strong: #cc1818;
  --wpds-color-stroke-surface-info: #acc5e2;
  --wpds-color-stroke-surface-info-strong: #0069d5;
  --wpds-color-stroke-surface-neutral: #dbdbdb;
  --wpds-color-stroke-surface-neutral-strong: #8b8b8b;
  --wpds-color-stroke-surface-neutral-weak: #f0f0f0;
  --wpds-color-stroke-surface-success: #91d29c;
  --wpds-color-stroke-surface-success-strong: #007e2e;
  --wpds-color-stroke-surface-warning: #e0bc7d;
  --wpds-color-stroke-surface-warning-strong: #906200;
  --wpds-cursor-control: pointer;
  --wpds-dimension-gap-2xl: 32px;
  --wpds-dimension-gap-3xl: 40px;
  --wpds-dimension-gap-lg: 16px;
  --wpds-dimension-gap-md: 12px;
  --wpds-dimension-gap-sm: 8px;
  --wpds-dimension-gap-xl: 24px;
  --wpds-dimension-gap-xs: 4px;
  --wpds-dimension-padding-2xl: 24px;
  --wpds-dimension-padding-3xl: 32px;
  --wpds-dimension-padding-lg: 16px;
  --wpds-dimension-padding-md: 12px;
  --wpds-dimension-padding-sm: 8px;
  --wpds-dimension-padding-xl: 20px;
  --wpds-dimension-padding-xs: 4px;
  --wpds-dimension-size-2xs: 16px;
  --wpds-dimension-size-3xs: 12px;
  --wpds-dimension-size-4xs: 8px;
  --wpds-dimension-size-5xs: 4px;
  --wpds-dimension-size-lg: 40px;
  --wpds-dimension-size-md: 32px;
  --wpds-dimension-size-sm: 24px;
  --wpds-dimension-size-xs: 20px;
  --wpds-dimension-surface-width-2xl: 960px;
  --wpds-dimension-surface-width-lg: 560px;
  --wpds-dimension-surface-width-md: 400px;
  --wpds-dimension-surface-width-sm: 320px;
  --wpds-dimension-surface-width-xl: 720px;
  --wpds-dimension-surface-width-xs: 240px;
  --wpds-motion-duration-lg: .3s;
  --wpds-motion-duration-md: .2s;
  --wpds-motion-duration-sm: .1s;
  --wpds-motion-duration-xl: .4s;
  --wpds-motion-duration-xs: 50ms;
  --wpds-motion-easing-balanced: cubic-bezier(.4, 0, .2, 1);
  --wpds-motion-easing-expressive: cubic-bezier(.25, 0, 0, 1);
  --wpds-motion-easing-subtle: cubic-bezier(.15, 0, .15, 1);
  --wpds-shadow-outer-lg: 0px 5px 15px #00000014, 0px 15px 27px #00000012,
    0px 30px 36px #0000000a, 0px 50px 43px #00000005;
  --wpds-shadow-outer-md: 0px 2px 3px #0000000d, 0px 4px 5px #0000000a, 0px 12px 12px #00000008,
    0px 16px 16px #00000005;
  --wpds-shadow-outer-sm: 0px 1px 2px #0000000d, 0px 2px 3px #0000000a, 0px 6px 6px #00000008,
    0px 8px 8px #00000005;
  --wpds-shadow-outer-xs: 0px 1px 1px #00000008, 0px 1px 2px #00000005, 0px 3px 3px #00000005,
    0px 4px 4px #00000003;
  --wpds-typography-font-family-body: -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu",
    "Cantarell", "Helvetica Neue", sans-serif;
  --wpds-typography-font-family-heading: -apple-system, system-ui, "Segoe UI", "Roboto", "Oxygen-Sans", "Ubuntu",
    "Cantarell", "Helvetica Neue", sans-serif;
  --wpds-typography-font-family-mono: "Menlo", "Consolas", monaco, monospace;
  --wpds-typography-font-size-2xl: 32px;
  --wpds-typography-font-size-lg: 15px;
  --wpds-typography-font-size-md: 13px;
  --wpds-typography-font-size-sm: 12px;
  --wpds-typography-font-size-xl: 20px;
  --wpds-typography-font-size-xs: 11px;
  --wpds-typography-font-weight-default: 400;
  --wpds-typography-font-weight-emphasis: 600;
  --wpds-typography-line-height-2xl: 40px;
  --wpds-typography-line-height-lg: 28px;
  --wpds-typography-line-height-md: 24px;
  --wpds-typography-line-height-sm: 20px;
  --wpds-typography-line-height-xl: 32px;
  --wpds-typography-line-height-xs: 16px;
}

@media (-webkit-device-pixel-ratio >= 2), (resolution >= 192dpi) {
  :root {
    --wpds-border-width-focus: 1.5px;
  }
}

[data-wpds-corner-radius="none"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="none"] {
  --wpds-border-radius-lg: 0px;
  --wpds-border-radius-md: 0px;
  --wpds-border-radius-sm: 0px;
  --wpds-border-radius-xl: 0px;
  --wpds-border-radius-xs: 0px;
}

[data-wpds-corner-radius="subtle"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="subtle"] {
  --wpds-border-radius-lg: 8px;
  --wpds-border-radius-md: 4px;
  --wpds-border-radius-sm: 2px;
  --wpds-border-radius-xl: 12px;
  --wpds-border-radius-xs: 1px;
}

[data-wpds-corner-radius="moderate"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="moderate"] {
  --wpds-border-radius-lg: 16px;
  --wpds-border-radius-md: 12px;
  --wpds-border-radius-sm: 8px;
  --wpds-border-radius-xl: 20px;
  --wpds-border-radius-xs: 6px;
}

[data-wpds-corner-radius="pronounced"], :root[data-wpds-root-provider="true"][data-wpds-corner-radius="pronounced"] {
  --wpds-border-radius-lg: 24px;
  --wpds-border-radius-md: 22px;
  --wpds-border-radius-sm: 20px;
  --wpds-border-radius-xl: 26px;
  --wpds-border-radius-xs: 18px;
}

.spacepress-admin-layout {
  height: 100%;
  color: var(--wpds-color-foreground-content-neutral);
  isolation: isolate;
  flex-direction: column;
  display: flex;
}

@media (width >= 782px) {
  .spacepress-admin-layout {
    background: var(--wpds-color-background-surface-neutral-weak);
  }
}

.spacepress-admin-layout .editor-visual-editor:not(.has-padding) {
  background: none;
}

.spacepress-admin-layout__content {
  flex-grow: 1;
  height: 100%;
  display: flex;
}

.spacepress-admin-layout__sidebar-region {
  flex-shrink: 0;
}

@media (width >= 782px) {
  .spacepress-admin-layout__sidebar-region {
    width: 288px;
  }
}

.spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__sidebar-region {
  height: 100vh;
  top: 0;
  left: 0;
  position: fixed !important;
}

.spacepress-admin-layout__sidebar-region .resizable-editor__drag-handle {
  right: 0;
}

.spacepress-admin-layout__sidebar-backdrop {
  z-index: 4;
  background-color: #00000080;
  position: fixed;
  inset: 0;
}

.spacepress-admin-layout__surface {
  width: 100vw;
  height: 100vh;
  color: var(--wpds-color-foreground-content-neutral);
  background: var(--wpds-color-background-surface-neutral);
  border-radius: 0;
  margin: 0;
  position: fixed;
  inset: 0;
  overflow: hidden;
  box-shadow: 0 1px 1px #00000008, 0 1px 2px #00000005, 0 3px 3px #00000005, 0 4px 4px #00000003;
}

.spacepress-admin-layout__surface.is-inspector {
  z-index: 3;
}

.spacepress-admin-layout__surface.is-inspector.ai-agent-inspector {
  order: 10;
}

.spacepress-admin-layout__surface.is-inspector.ai-agent-inspector.is-collapsed {
  display: none;
}

.spacepress-admin-layout__surface.is-stage {
  z-index: 2;
}

@media (width >= 782px) {
  .spacepress-admin-layout__surface {
    border: 1px solid var(--wpds-color-stroke-surface-neutral);
    border-radius: 8px;
    width: auto;
    height: auto;
    margin: 8px 8px 8px 0;
    position: static;
  }

  .spacepress-admin-layout__surface.is-stage {
    flex-grow: 1;
  }

  .spacepress-admin-layout__surface.is-inspector {
    width: 380px;
  }

  .spacepress-admin-layout__content:has(.spacepress-admin-layout__canvas-container) .spacepress-admin-layout__surface.is-stage {
    flex-grow: 0;
    width: 380px;
  }

  .spacepress-admin-layout.is-canvas-compact .spacepress-admin-layout__content:has(.spacepress-admin-layout__canvas-container) .spacepress-admin-layout__surface.is-stage {
    flex-grow: 1;
    width: auto;
  }

  .spacepress-admin-layout.is-canvas-compact .spacepress-admin-layout__canvas-container {
    flex-grow: 0;
    flex-shrink: 0;
    width: 408px;
  }
}

.spacepress-admin-layout__canvas-container {
  z-index: 1;
  position: fixed;
  inset: 0;
  overflow: visible;
}

.spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__canvas-container {
  z-index: 2;
}

@media (width >= 782px) {
  .spacepress-admin-layout__canvas-container {
    z-index: 2;
    flex-grow: 1;
    position: relative;
  }
}

.spacepress-admin-layout__canvas {
  background-color: var(--wpds-color-background-surface-neutral);
  border: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  border-radius: 0;
  justify-content: center;
  align-items: center;
  width: 100%;
  display: flex;
  position: absolute;
  inset: 0;
  overflow: hidden;
}

@media (width >= 782px) {
  .spacepress-admin-layout__canvas {
    border-radius: 8px;
    width: calc(100% - 8px);
    top: 8px;
    bottom: 8px;
    right: auto;
  }
}

.spacepress-admin-layout__canvas.is-full-canvas {
  border: none;
  border-radius: 0;
  width: 100%;
  position: fixed;
  inset: 0;
}

.spacepress-admin-layout__sidebar {
  height: 100%;
  position: relative;
  overflow: hidden;
}

.spacepress-admin-layout__sidebar.is-mobile {
  background: var(--wpds-color-background-surface-neutral-weak);
  z-index: 5;
  width: fit-content;
  min-width: 300px;
  position: fixed;
  top: 0;
  bottom: 0;
}

.spacepress-admin-layout__mobile-sidebar-drawer {
  z-index: 3;
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  background: #fff;
  justify-content: flex-start;
  align-items: center;
  padding: 12px;
  display: flex;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
}

.spacepress-admin-layout__canvas.has-mobile-drawer {
  top: 56px;
}

.spacepress-admin-notices__snackbar {
  bottom: var(--wpds-dimension-size-md, 32px);
  box-sizing: border-box;
  pointer-events: none;
  flex-direction: column;
  padding-inline: 16px;
  display: flex;
  position: fixed;
  left: 0;
  right: 0;
}

.spacepress-admin-notices__snackbar .components-snackbar {
  margin-inline: auto;
}

.ai-agent-bubble__wrapper {
  z-index: 4;
  pointer-events: auto;
  backdrop-filter: blur(30px) brightness(120%) saturate(120%);
  background: #fffffffa;
  justify-content: center;
  align-items: center;
  display: flex;
  position: absolute;
  inset-block-end: 2rem;
  inset-inline-end: 2rem;
  overflow: hidden;
  box-shadow: 0 0 1px #00000040, 0 3px 8px #0000001a, 0 1px 3px #0000001a, inset 0 0 1px #e8e8ed1c;
}

.ai-agent-bubble__wrapper, .ai-agent-bubble {
  border-radius: 50%;
  width: 4rem;
  height: 4rem;
}

.ai-agent-bubble.components-button.is-secondary:hover, .ai-agent-bubble.components-button.is-secondary {
  box-shadow: none;
  outline: none;
}

.ai-agent-bubble svg {
  width: 2.5rem;
  height: 2.5rem;
}

@media (width >= 782px) {
  body:has(.spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-layout__sidebar-region) [data-slot="chat-floating"]:has([data-slot="collapsed-view"]) {
    visibility: hidden;
  }

  body:has(.spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-layout__sidebar-region) .agents-manager-sidebar-fab {
    display: none;
  }

  .spacepress-admin-layout.is-embedded .spacepress-admin-layout__surface {
    margin-left: 8px;
  }
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='752e17ed52']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","752e17ed52"),e.appendChild(document.createTextNode(`:where(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  --sp-bg: var(--sp-admin-background, var(--background, light-dark(#fff, #141414)));
  --sp-fg: var(--sp-admin-foreground, var(--foreground, light-dark(#141414, #fff)));
  --sp-muted: var(--sp-admin-muted, var(--muted, light-dark(#1414140f, #ffffff1a)));
  --sp-muted-hover: var(--sp-admin-muted-hover, var(--muted-hover, light-dark(#1414141a, #ffffff26)));
  --sp-muted-fg: var(--sp-admin-muted-foreground, var(--muted-foreground, light-dark(#606060, #bcbcbc)));
  --sp-card: var(--sp-admin-card, var(--card, light-dark(#f6f6f6, #202020)));
  --sp-popover: var(--sp-admin-popover, var(--popover, light-dark(#fff, #292929)));
  --sp-field: var(--sp-admin-field, var(--field, light-dark(#14141414, #ffffff14)));
  --sp-border: var(--sp-admin-border, var(--border, light-dark(#14141414, #ffffff1a)));
  --sp-input: var(--sp-admin-input, var(--input, light-dark(#1414142e, #fff3)));
  --sp-ring: var(--sp-admin-ring, var(--ring, light-dark(#14141480, #fff9)));
  --sp-primary: var(--sp-admin-primary, var(--primary, #1efe57));
  --sp-primary-fg: var(--sp-admin-primary-foreground, var(--primary-foreground, #141414));
  --sp-primary-hover: color-mix(in srgb, var(--sp-primary) 92%, black);
  --sp-destructive: var(--sp-admin-destructive, var(--destructive, #eb0e00));
  --sp-destructive-fg: var(--sp-admin-destructive-foreground, var(--destructive-foreground, #fff));
  --sp-error-text: light-dark(#c21712, #ffb4a9);
  --sp-error-soft: light-dark(color-mix(in srgb, var(--sp-destructive) 12%, var(--sp-bg)), color-mix(in srgb, var(--sp-destructive) 18%, var(--sp-bg)));
  --sp-destructive-text: var(--sp-admin-destructive-text, var(--destructive-text, var(--sp-error-text)));
  --sp-destructive-soft: var(--sp-admin-destructive-soft, var(--destructive-soft, var(--sp-error-soft)));
  --sp-success-text: var(--success-text, light-dark(#007d26, #8be583));
  --sp-success-soft: var(--success-soft, color-mix(in oklch, #8be583 18%, var(--sp-bg)));
  --sp-warning-text: var(--warning-text, light-dark(#a35b00, #fbb605));
  --sp-warning-soft: var(--warning-soft, color-mix(in oklch, #fbb605 16%, var(--sp-bg)));
  --sp-info-text: var(--info, light-dark(#0065db, #5acdff));
  --sp-info-soft: var(--info-soft, color-mix(in oklch, var(--sp-info-text) 12%, var(--sp-bg)));
  --sp-control-height: var(--sp-admin-control-height, 40px);
  --sp-button-height: var(--sp-admin-button-height, 36px);
  --sp-button-compact-height: var(--sp-admin-button-compact-height, 32px);
  --sp-button-radius: var(--sp-admin-button-radius, 999px);
  --sp-radius: var(--sp-admin-radius, var(--radius, 10px));
  --sp-radius-sm: max(0px, var(--sp-radius) - 4px);
  --sp-radius-md: max(0px, var(--sp-radius) - 2px);
  --sp-radius-lg: var(--sp-radius);
  --sp-font-sans: var(--sp-admin-font, var(--font-sans, "Strichpunkt Sans Variable",
      -apple-system,
      BlinkMacSystemFont,
      "Segoe UI",
      system-ui,
      Roboto,
      "Helvetica Neue",
      Arial,
      sans-serif));
  --sp-font-mono: var(--font-mono, ui-monospace,
    SFMono-Regular,
    "SF Mono",
    Menlo,
    Consolas,
    monospace);
}

:where(.dark, .sp-admin-theme-dark), [data-theme="dark"] {
  --sp-ui-color-scheme: dark;
}

:where(.light, .sp-admin-theme-light), [data-theme="light"] {
  --sp-ui-color-scheme: light;
}

:where(.sp-ui-root), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])) {
  color-scheme: var(--sp-ui-color-scheme, light dark);
}

:where(.sp-ui-root) {
  color: var(--sp-fg);
  background: var(--sp-bg);
  font-family: var(--sp-font-sans);
  box-sizing: border-box;
  font-size: 14px;
  line-height: 1.5;
}

:is(.sp-ui-root, html:has( > body.spacepress-admin)), :where(body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"])), :is(.sp-ui-root, html:has( > body.spacepress-admin)) [data-wpds-corner-radius] {
  --wpds-typography-font-family-body: var(--sp-font-sans);
  --wpds-typography-font-family-heading: var(--sp-font-sans);
  --wpds-typography-font-size-md: 14px;
  --wpds-typography-font-size-sm: 12px;
  --wpds-typography-font-weight-emphasis: 500;
  --wpds-border-radius-sm: var(--sp-radius-sm);
  --wpds-border-radius-md: var(--sp-radius-md);
  --wpds-border-radius-lg: var(--sp-radius-lg);
  --wpds-cursor-control: pointer;
  --wpds-color-stroke-focus: var(--sp-ring) !important;
  --wpds-color-stroke-surface-neutral: var(--sp-border) !important;
  --wpds-color-stroke-surface-neutral-weak: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral: var(--sp-input) !important;
  --wpds-color-stroke-interactive-neutral-active: var(--sp-muted-fg) !important;
  --wpds-color-stroke-interactive-neutral-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand: var(--sp-input) !important;
  --wpds-color-stroke-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-stroke-interactive-brand-disabled: var(--sp-border) !important;
  --wpds-color-stroke-interactive-error: var(--sp-destructive-text) !important;
  --wpds-color-stroke-interactive-error-active: var(--sp-destructive-text) !important;
  --wpds-color-background-surface-neutral: var(--sp-bg) !important;
  --wpds-color-background-surface-neutral-weak: var(--sp-card) !important;
  --wpds-color-background-surface-neutral-strong: var(--sp-popover) !important;
  --wpds-color-foreground-content-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-content-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-active: var(--sp-field) !important;
  --wpds-color-background-interactive-neutral-disabled: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong: var(--sp-muted) !important;
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-neutral-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-neutral: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-neutral-weak: var(--sp-muted-fg) !important;
  --wpds-color-foreground-interactive-neutral-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-strong: var(--sp-primary) !important;
  --wpds-color-background-interactive-brand-strong-active: var(--sp-primary-hover) !important;
  --wpds-color-background-interactive-brand-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand-strong: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-active: var(--sp-primary-fg) !important;
  --wpds-color-foreground-interactive-brand-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-brand-weak-active: var(--sp-muted-hover) !important;
  --wpds-color-background-interactive-brand-weak-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-brand: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-active: var(--sp-fg) !important;
  --wpds-color-foreground-interactive-brand-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-interactive-error-strong: var(--sp-destructive) !important;
  --wpds-color-background-interactive-error-strong-active: color-mix(in srgb, var(--sp-destructive) 92%, black) !important;
  --wpds-color-background-interactive-error-strong-disabled: var(--sp-muted) !important;
  --wpds-color-foreground-interactive-error-strong: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-active: var(--sp-destructive-fg) !important;
  --wpds-color-foreground-interactive-error-strong-disabled: var(--sp-muted-fg) !important;
  --wpds-color-background-surface-success: var(--sp-success-soft) !important;
  --wpds-color-background-surface-success-weak: var(--sp-success-soft) !important;
  --wpds-color-stroke-surface-success: var(--sp-success-soft) !important;
  --wpds-color-foreground-content-success: var(--sp-success-text) !important;
  --wpds-color-foreground-content-success-weak: var(--sp-success-text) !important;
  --wpds-color-background-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-background-surface-warning-weak: var(--sp-warning-soft) !important;
  --wpds-color-stroke-surface-warning: var(--sp-warning-soft) !important;
  --wpds-color-foreground-content-warning: var(--sp-warning-text) !important;
  --wpds-color-foreground-content-warning-weak: var(--sp-warning-text) !important;
  --wpds-color-background-surface-info: var(--sp-info-soft) !important;
  --wpds-color-background-surface-info-weak: var(--sp-info-soft) !important;
  --wpds-color-stroke-surface-info: var(--sp-info-soft) !important;
  --wpds-color-foreground-content-info: var(--sp-info-text) !important;
  --wpds-color-foreground-content-info-weak: var(--sp-info-text) !important;
  --wpds-color-background-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-background-surface-error-weak: var(--sp-destructive-soft) !important;
  --wpds-color-stroke-surface-error: var(--sp-destructive-soft) !important;
  --wpds-color-foreground-content-error: var(--sp-destructive-text) !important;
  --wpds-color-foreground-content-error-weak: var(--sp-destructive-text) !important;
}

.sp-ui-root *, .sp-ui-root :before, .sp-ui-root :after {
  box-sizing: border-box;
}

.sp-ui-page {
  isolation: isolate;
  flex-direction: column;
  width: 100%;
  min-width: 0;
  height: 100%;
  min-height: 0;
  display: flex;
  overflow-y: auto;
  container-type: inline-size;
}

.sp-ui-header {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 16px;
  padding: 20px 24px 16px;
  display: flex;
}

.sp-ui-header-text {
  flex-direction: column;
  gap: 4px;
  min-width: 0;
  display: flex;
}

.sp-ui-title {
  letter-spacing: -.02em;
  color: var(--sp-fg);
  margin: 0;
  font-size: 24px;
  font-weight: 600;
  line-height: 1.25;
}

.sp-ui-subtitle {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-header-actions {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-body {
  padding: 20px 24px 32px;
}

.sp-ui-body.is-flush {
  padding: 0;
}

.sp-ui-body.is-constrained {
  max-width: 780px;
}

.sp-ui-btn, .sp-ui-dialog button {
  --wpds-border-radius-sm: var(--sp-button-radius);
  --wpds-dimension-size-lg: var(--sp-button-height);
  --wpds-typography-font-size-md: 13px;
  --wpds-dimension-padding-md: 16px;
  white-space: nowrap;
}

.sp-ui-btn-sm {
  --wpds-dimension-size-md: var(--sp-button-compact-height);
  --wpds-typography-font-size-md: 12px;
  --wpds-dimension-padding-md: 10px;
}

.sp-ui-btn-ghost {
  --wpds-color-background-interactive-neutral-weak: transparent;
}

.sp-ui-btn-danger {
  --wpds-color-foreground-interactive-neutral: var(--sp-destructive-text);
  --wpds-color-foreground-interactive-neutral-active: var(--sp-destructive-text);
  --wpds-color-background-interactive-neutral-weak: transparent;
  --wpds-color-background-interactive-neutral-weak-active: var(--sp-destructive-soft);
}

.sp-ui-menu, body:has(.sp-ui-chip-select [aria-expanded="true"]) [role="presentation"]:has( > [role="listbox"][aria-multiselectable="true"]) {
  --sp-primary-hover: var(--sp-primary);
}

@media (forced-colors: none) {
  .sp-ui-menu .sp-ui-delete:not([aria-disabled="true"]) {
    --wpds-color-background-interactive-brand-strong-active: var(--sp-destructive-soft);
    color: var(--sp-destructive-text);
  }
}

.sp-ui-notice a.sp-ui-btn-secondary {
  min-height: var(--sp-button-compact-height);
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-radius: var(--sp-button-radius);
  align-items: center;
  padding-inline: 10px;
  display: inline-flex;
}

.sp-ui-view-config-pill:has(:focus-visible) {
  outline: 2px solid var(--sp-ring);
  outline-offset: 2px;
}

.sp-ui-notice {
  border-radius: var(--sp-radius-md);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 16px;
  padding: 10px 14px;
  font-size: 13px;
  display: flex;
}

.sp-ui-notice-error {
  background: var(--sp-destructive-soft);
  color: var(--sp-destructive-text);
}

.sp-ui-notice-warning {
  background: var(--sp-warning-soft);
  color: var(--sp-warning-text);
}

.sp-ui-notice-success {
  background: var(--sp-success-soft);
  color: var(--sp-success-text);
}

.sp-ui-loading {
  color: var(--sp-muted-fg);
  align-items: center;
  gap: 10px;
  padding: 28px 24px;
  font-size: 13px;
  display: flex;
}

.sp-ui-tabs {
  border-bottom: 1px solid var(--sp-border);
  gap: 2px;
  width: 100%;
  padding-inline: 24px;
}

.sp-ui-tab {
  color: var(--sp-muted-fg);
  flex: none;
  padding-inline: 12px;
  font-size: 14px;
  font-weight: 500;
}

.sp-ui-tab[aria-selected="true"], .sp-ui-tab:hover {
  color: var(--sp-fg);
}

.sp-ui-toolbar {
  border-bottom: 1px solid var(--sp-border);
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  display: flex;
}

.sp-ui-search {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  min-width: 0;
  max-width: 320px;
  height: var(--sp-button-height);
  border-radius: var(--sp-radius-md);
  flex: 180px;
}

.sp-ui-toolbar-right {
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  display: flex;
}

.sp-ui-table-wrap {
  width: 100%;
  overflow-x: auto;
}

.sp-ui-placeholder {
  background: var(--sp-muted);
  border-radius: var(--sp-radius-md);
  display: block;
}

.sp-ui-header .sp-ui-header-actions > .sp-ui-btn-primary {
  min-width: 96px;
}

.sp-ui-placeholder-action {
  width: 96px;
  height: var(--sp-button-height);
}

.sp-ui-placeholder-row {
  height: 55px;
}

.sp-ui-placeholder-row .sp-ui-placeholder {
  width: 65%;
  height: 12px;
}

.sp-ui-placeholder-row:nth-child(2n) .sp-ui-placeholder {
  width: 45%;
}

.sp-ui-table {
  --sp-title-width: 180px;
  --sp-column-width: clamp(124px, 16cqi, 180px);
  --sp-selection-width: 52px;
  --sp-action-width: 72px;
  table-layout: fixed;
  border-collapse: collapse;
  text-align: left;
  width: 100%;
  font-size: 13px;
}

.sp-ui-table th {
  text-overflow: ellipsis;
  color: var(--sp-muted-fg);
  border-bottom: 1px solid var(--sp-border);
  white-space: nowrap;
  user-select: none;
  padding: 10px 16px;
  font-size: 12px;
  font-weight: 500;
  overflow: hidden;
}

.sp-ui-table th:first-child, .sp-ui-table td:first-child {
  padding-left: 24px;
}

.sp-ui-table .sp-ui-selection {
  width: var(--sp-selection-width);
  padding-right: 4px;
}

.sp-ui-table .sp-ui-secondary {
  width: var(--sp-column-width);
}

.sp-ui-table .sp-ui-actions-column {
  width: var(--sp-action-width);
}

.sp-ui-table :is(th, td):last-child {
  text-align: end;
}

.sp-ui-table th:last-child, .sp-ui-table td:last-child {
  padding-right: 24px;
}

.sp-ui-sort-btn {
  appearance: none;
  font: inherit;
  color: inherit;
  cursor: pointer;
  background: none;
  border: none;
  align-items: center;
  gap: 4px;
  padding: 0;
  display: inline-flex;
}

.sp-ui-sort-btn:hover {
  color: var(--sp-fg);
}

.sp-ui-table td {
  overflow-wrap: anywhere;
  border-bottom: 1px solid var(--sp-border);
  vertical-align: middle;
  color: var(--sp-fg);
  padding: 12px 16px;
}

.sp-ui-table tbody tr:hover {
  background: var(--sp-muted);
}

.sp-ui-checkbox {
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-color-stroke-interactive-neutral: var(--sp-muted-fg);
  vertical-align: middle;
  border-radius: 4px;
}

.sp-ui-row-title {
  appearance: none;
  font: inherit;
  color: var(--sp-fg);
  cursor: pointer;
  text-align: left;
  background: none;
  border: none;
  padding: 0;
  font-weight: 500;
  text-decoration: none;
}

.sp-ui-review-link {
  width: fit-content;
  margin-top: 4px;
  font-size: 13px;
  display: block;
}

.sp-ui-review-columns {
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-review-columns pre {
  background: var(--sp-muted);
  font: inherit;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
  padding: 16px;
}

.sp-ui-row-title:hover {
  text-decoration: underline;
}

.sp-ui-row-actions {
  --wpds-color-foreground-interactive-neutral: var(--sp-muted-fg);
  min-width: var(--sp-button-compact-height);
  padding-inline: 0;
}

.sp-ui-cell-muted {
  color: var(--sp-muted-fg);
}

.sp-ui-cell-code {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 26ch);
  font-family: var(--sp-font-mono);
  color: var(--sp-muted-fg);
  font-size: 12px;
  display: inline-block;
  overflow: hidden;
}

.sp-ui-cell-truncate {
  text-overflow: ellipsis;
  white-space: nowrap;
  vertical-align: bottom;
  max-width: min(100%, 30ch);
  display: inline-block;
  overflow: hidden;
}

.sp-ui-badge {
  white-space: nowrap;
  border-radius: 9999px;
  padding: 2px 8px;
  font-weight: 500;
}

.sp-ui-empty {
  text-align: center;
  color: var(--sp-muted-fg);
  padding: 40px 24px;
  font-size: 13px;
}

.sp-ui-pagination {
  color: var(--sp-muted-fg);
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 12px 24px;
  font-size: 12px;
  display: flex;
}

.sp-ui-pagination-controls {
  align-items: center;
  gap: 6px;
  display: flex;
}

.sp-ui-cards {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 230px), 1fr));
  gap: 16px;
  display: grid;
}

.sp-ui-card {
  overflow-wrap: anywhere;
  border-radius: var(--sp-radius-lg);
  background: var(--sp-card);
  border: 1px solid var(--sp-border);
  text-align: left;
  cursor: pointer;
  color: var(--sp-fg);
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  padding: 18px 20px;
  text-decoration: none;
  transition: background-color .12s;
  display: flex;
}

.sp-ui-card:hover {
  background: var(--sp-muted);
}

.sp-ui-card h2 {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}

.sp-ui-card p {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 13px;
}

.sp-ui-card-meta {
  color: var(--sp-muted-fg);
  font-size: 12px;
}

.sp-ui-form {
  flex-direction: column;
  gap: 20px;
  max-width: 720px;
  display: flex;
}

.sp-ui-form-content, .sp-ui-document-content {
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  display: grid;
}

.sp-ui-form.sp-ui-document {
  gap: 0;
  max-width: none;
}

.sp-ui-document-header {
  z-index: 1;
  background: var(--sp-bg);
  border-bottom: 1px solid var(--sp-border);
  flex: none;
  gap: 12px;
  min-height: 69px;
  padding: 16px 24px;
  position: sticky;
  top: 0;
}

.sp-ui-document-title {
  gap: 12px;
  min-width: 0;
}

.sp-ui-document-title h1 {
  color: inherit;
  font: 600 22px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
  overflow-wrap: anywhere;
  margin: 0;
}

.sp-ui-document-header .sp-ui-document-title .sp-ui-document-back {
  min-width: var(--sp-button-height);
  max-width: var(--sp-button-height);
  width: var(--sp-button-height);
  height: var(--sp-button-height);
  flex: none;
  margin-inline-start: -8px;
  padding: 0;
}

.sp-ui-document-header .sp-ui-saved {
  color: var(--sp-muted-fg);
  background: none;
  border: none;
  margin: 0;
  padding: 0;
  container-type: normal;
}

.sp-ui-document-content {
  width: 100%;
  max-width: 1160px;
  padding: 28px 24px;
}

.sp-ui-document-content > .sp-ui-fields, .sp-ui-field-single {
  max-width: 720px;
}

.sp-ui-field-columns {
  grid-template-columns: minmax(0, 1fr) minmax(290px, 32%);
  align-items: start;
  gap: clamp(32px, 5cqi, 72px);
  display: grid;
}

.sp-ui-field-columns > .sp-ui-fields {
  gap: 24px;
}

.sp-ui-field-group {
  border: 0;
  border-inline-start: 1px solid var(--sp-border);
  min-width: 0;
  margin: 0;
  padding: 0;
  padding-inline-start: 28px;
}

.sp-ui-field-group .sp-ui-group-title {
  font: 600 15px/1.4 var(--sp-font-sans);
  color: var(--sp-fg);
  margin-bottom: 18px;
  padding: 0;
}

.sp-ui-document :is(label, legend, .sp-ui-group-title, .sp-ui-label) {
  text-transform: none;
  letter-spacing: normal;
}

.sp-ui-document label {
  font: 500 13px/1.5 var(--sp-font-sans);
}

.sp-ui-document .sp-ui-field .sp-ui-input [role="combobox"] {
  padding-inline: 12px;
}

.sp-ui-field .sp-ui-datetime-trigger {
  --wpds-color-background-interactive-neutral-strong: var(--sp-field);
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-border-radius-sm: var(--sp-radius-md);
  justify-content: flex-start;
  gap: 8px;
  width: 100%;
  min-width: 0;
  padding: 0 12px;
  font-weight: 400;
}

.sp-ui-datetime-popup {
  width: min(320px, 100vw - 24px);
  max-height: min(90dvh, var(--available-height, 90dvh));
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  padding: 16px;
  overflow: auto;
  box-shadow: 0 8px 24px #0000001f;
}

.sp-ui-calendar {
  --wpds-color-background-interactive-neutral-strong: var(--sp-primary);
  --wpds-color-background-interactive-neutral-strong-active: var(--sp-primary);
  --wpds-color-foreground-interactive-neutral-strong: var(--sp-primary-fg);
  --wpds-color-foreground-interactive-neutral-strong-active: var(--sp-primary-fg);
  justify-content: center;
  margin-bottom: 16px;
  display: grid;
}

.sp-ui-datetime-actions {
  justify-content: flex-end;
  gap: 8px;
  padding-top: 16px;
  display: flex;
}

@container (width <= 720px) {
  .sp-ui-field-columns {
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  .sp-ui-field-group {
    border-inline-start: none;
    border-top: 1px solid var(--sp-border);
    padding: 20px 0 0;
  }
}

.sp-ui-fields {
  flex-direction: column;
  gap: 18px;
  display: flex;
}

.sp-ui-field {
  --wpds-dimension-size-lg: var(--sp-control-height);
  --wpds-color-background-interactive-neutral-weak: var(--sp-field);
  --wpds-border-radius-sm: var(--sp-radius-md);
  flex-direction: column;
  gap: 6px;
  display: flex;
}

.sp-ui-title-field {
  --wpds-dimension-size-lg: calc(var(--sp-control-height) + 10px);
}

.sp-ui-title-field input {
  font: 500 18px/1.3 var(--sp-font-sans);
  letter-spacing: -.02em;
}

.sp-ui-slug input {
  min-width: 0;
  font-family: var(--sp-font-mono);
  direction: ltr;
}

.sp-ui-slug .sp-ui-input:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-label {
  color: var(--sp-fg);
  font-size: 13px;
  font-weight: 500;
}

.sp-ui-help {
  color: var(--sp-muted-fg);
  margin: 0;
  font-size: 12px;
}

.sp-ui-input, .sp-ui-textarea {
  width: 100%;
  min-width: 0;
}

.sp-ui-textarea textarea {
  min-height: 96px;
}

.sp-ui-textarea.is-mono textarea {
  font-family: var(--sp-font-mono);
  font-size: 13px;
}

.sp-ui-textarea:has([aria-invalid="true"]) {
  border-color: var(--sp-destructive-text);
}

.sp-ui-toggle-row {
  cursor: pointer;
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-fieldset {
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-md);
  background: var(--sp-card);
  flex-direction: column;
  gap: 12px;
  min-width: 0;
  margin: 0;
  padding: 16px;
  display: flex;
}

.sp-ui-fieldset-title {
  color: var(--sp-fg);
  padding: 0 6px;
  font-size: 13px;
  font-weight: 600;
}

.sp-ui-repeat-item {
  border-bottom: 1px solid var(--sp-border);
  flex-direction: column;
  gap: 12px;
  padding-bottom: 14px;
  display: flex;
}

.sp-ui-field-error {
  color: var(--sp-destructive-text);
  font-size: 12px;
}

.sp-ui-form-actions {
  align-items: center;
  gap: 10px;
  display: flex;
}

.sp-ui-dialog {
  border-radius: var(--sp-radius-lg);
  background: var(--sp-popover);
  min-width: 0;
  max-width: min(420px, 100vw - 32px);
}

.sp-ui-combobox {
  position: relative;
}

.sp-ui-combobox input {
  padding-inline-end: 36px;
}

.sp-ui-combobox-clear {
  inset-inline-end: 6px;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.sp-ui-menu {
  background: var(--sp-popover);
}

.sp-ui-view-config {
  --wpds-dimension-padding-lg: 8px;
  background: none;
  min-width: 200px;
}

.sp-ui-view-config-title {
  color: var(--sp-muted-fg);
  padding: 2px 6px;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-perpage {
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 4px;
  padding: 2px 4px 6px;
  display: grid;
}

.sp-ui-view-config-pill {
  text-align: center;
  border: 1px solid var(--sp-border);
  border-radius: var(--sp-radius-sm);
  color: var(--sp-muted-fg);
  cursor: pointer;
  background: none;
  padding: 5px 6px;
  font-family: inherit;
  font-size: 12px;
  font-weight: 500;
}

.sp-ui-view-config-pill:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-pill:has(:checked) {
  background: var(--sp-muted);
  border-color: var(--sp-input);
  color: var(--sp-fg);
}

.sp-ui-view-config-list {
  flex-direction: column;
  gap: 2px;
  max-height: 240px;
  display: flex;
  overflow-y: auto;
}

.sp-ui-view-config-item {
  border-radius: var(--sp-radius-sm);
  width: 100%;
  color: var(--sp-muted-fg);
  text-align: left;
  cursor: pointer;
  background: none;
  border: none;
  justify-content: space-between;
  align-items: center;
  padding: 6px 8px;
  font-family: inherit;
  font-size: 13px;
  display: flex;
}

.sp-ui-view-config-item:hover {
  background: var(--sp-muted);
  color: var(--sp-fg);
}

.sp-ui-view-config-item.is-active {
  color: var(--sp-fg);
  font-weight: 500;
}

.sp-ui-view-config-item.is-active:after {
  content: "\u2713";
  color: var(--sp-success-text);
  font-size: 12px;
}

.sp-ui-view-config-footer {
  border-top: 1px solid var(--sp-border);
  justify-content: flex-end;
  padding-top: 6px;
  display: flex;
}

.sp-ui-sr-only {
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border: 0;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  position: absolute;
  overflow: hidden;
}

@container (width <= 1050px) {
  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 10px;
  }
}

@container (width <= 560px) {
  .sp-ui-auto-date {
    --sp-hidden-width: var(--sp-column-width);
  }

  .sp-ui-auto-date :is(th, td):nth-last-child(2) {
    display: none;
  }
}

@container (width <= 480px) {
  .sp-ui-document-header:has(.sp-ui-header-actions > :not(.sp-ui-saved) + *) {
    flex-wrap: wrap;
  }

  .sp-ui-document-header .sp-ui-header-actions:has( > :not(.sp-ui-saved) + *) {
    width: 100%;
  }

  .sp-ui-document-header .sp-ui-header-actions > :first-child:not(:only-child, .sp-ui-saved), .sp-ui-document-header .sp-ui-saved + :not(:last-child) {
    margin-inline-end: auto;
  }

  .sp-ui-document-header .sp-ui-saved {
    padding-top: 4px;
    position: absolute;
    top: 100%;
    right: 16px;
  }

  .sp-ui-document-title h1 {
    font-size: 19px;
  }

  .sp-ui-document-header, .sp-ui-document-content, .sp-ui-header, .sp-ui-toolbar, .sp-ui-body, .sp-ui-tabs, .sp-ui-pagination {
    padding-inline: 16px;
  }

  .sp-ui-table {
    --sp-title-width: 110px;
    --sp-column-width: 108px;
    --sp-selection-width: 40px;
    --sp-action-width: 56px;
  }

  .sp-ui-table :is(th, td):last-child {
    padding-inline: 8px 16px;
  }

  .sp-ui-table :is(th, td):first-child {
    padding-left: 16px;
  }

  .sp-ui-table :is(th, td):not(:first-child, :last-child) {
    padding-inline: 8px;
  }

  .sp-ui-search {
    max-width: none;
  }

  .sp-ui-pagination, .sp-ui-form-actions {
    flex-wrap: wrap;
  }
}

@media (prefers-reduced-motion: reduce) {
  .sp-ui-btn, .sp-ui-card {
    transition: none;
  }
}

.sp-ui-people {
  width: 100%;
  min-width: 0;
  container: people / inline-size;
}

.sp-ui-people .sp-ui-table th:first-child {
  width: 40%;
}

.sp-ui-person {
  align-items: center;
  gap: 12px;
  display: flex;
}

.sp-ui-person-avatar {
  width: 36px;
  height: 36px;
  color: var(--sp-muted-fg);
  background: var(--sp-muted);
  border-radius: 50%;
  flex: none;
  place-items: center;
  font-weight: 500;
  display: grid;
  position: relative;
  overflow: hidden;
}

.sp-ui-person-avatar img {
  object-fit: cover;
  width: 100%;
  height: 100%;
  position: absolute;
  inset: 0;
}

.sp-ui-people .sp-ui-badge {
  white-space: normal;
}

@container people (width <= 740px) {
  .sp-ui-people .sp-ui-toolbar, .sp-ui-people .sp-ui-pagination {
    padding-inline: 12px;
  }

  .sp-ui-people .sp-ui-table thead {
    clip-path: inset(50%);
    width: 1px;
    height: 1px;
    position: absolute;
    overflow: hidden;
  }

  .sp-ui-people .sp-ui-table tbody {
    display: block;
  }

  .sp-ui-people .sp-ui-table tr {
    border-bottom: 1px solid var(--sp-border);
    grid-template-columns: minmax(0, 1fr) minmax(0, auto);
    align-items: center;
    gap: 10px;
    padding: 14px 12px;
    display: grid;
  }

  .sp-ui-people .sp-ui-table td {
    border: 0;
    padding: 0;
  }

  .sp-ui-people .sp-ui-table td:first-child {
    grid-column: 1 / -1;
  }

  .sp-ui-people .sp-ui-table td:nth-child(4) {
    text-align: start;
    grid-column: 1 / -1;
  }

  .sp-ui-people .sp-ui-table td:empty {
    display: none;
  }
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='de2762c212']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","de2762c212"),e.appendChild(document.createTextNode(`html:has( > body.spacepress-admin) {
  color-scheme: light dark;
  background: var(--sp-bg);
  color: var(--sp-fg);
  font-family: var(--sp-font-sans);
}

html:has( > body.spacepress-admin).sp-admin-theme-dark {
  color-scheme: dark;
}

html:has( > body.spacepress-admin).sp-admin-theme-light {
  color-scheme: light;
}

html:has( > body.spacepress-admin), html:has( > body.spacepress-admin) [data-wpds-corner-radius] {
  --wp-components-color-accent: var(--sp-fg) !important;
  --wp-components-color-accent-darker-10: var(--sp-fg) !important;
  --wp-components-color-accent-darker-20: var(--sp-fg) !important;
  --wp-components-color-accent-inverted: var(--sp-bg) !important;
}

body.spacepress-admin .editor-header, body.spacepress-admin .interface-interface-skeleton__sidebar, body.spacepress-admin .interface-interface-skeleton__secondary-sidebar, body.spacepress-admin .interface-interface-skeleton__footer, body.spacepress-admin .interface-complementary-area, body.spacepress-admin .interface-complementary-area-header, body.spacepress-admin .block-editor-tabbed-sidebar, body.spacepress-admin .block-editor-tabbed-sidebar__close-button, body.spacepress-admin .block-editor-inserter__search, body.spacepress-admin .block-editor-block-inspector__no-blocks, body.spacepress-admin .components-panel, body.spacepress-admin .editor-post-publish-panel, body.spacepress-admin .editor-post-publish-panel__header {
  background: var(--sp-bg);
  border-color: var(--sp-border);
  color: var(--sp-fg);
}

body.spacepress-admin .interface-interface-skeleton__header {
  box-shadow: 0 1px var(--sp-border);
}

body.spacepress-admin .editor-header {
  height: 56px;
}

body.spacepress-admin .components-button.block-editor-block-types-list__item {
  color: var(--sp-fg);
  --wp-admin-theme-color: var(--sp-fg);
}

body.spacepress-admin .block-editor-block-types-list__item-icon {
  color: inherit;
}

body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) td {
  background: var(--sp-fg);
}

body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) .block-editor-list-view-block-contents, body.spacepress-admin .block-editor-list-view-leaf.is-selected:not(.is-synced) .components-button.has-icon {
  color: var(--sp-bg);
}

body.spacepress-admin .block-editor-inserter__panel-title, body.spacepress-admin .block-editor-inserter__panel-title button, body.spacepress-admin .block-editor-inserter__patterns-filter-help {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .editor-document-tools .editor-document-tools__left .components-button.has-icon.is-pressed {
  background: var(--sp-fg);
  color: var(--sp-bg);
}

body.spacepress-admin .editor-document-bar, body.spacepress-admin .editor-document-bar .components-button {
  border-radius: var(--sp-button-radius);
}

body.spacepress-admin .editor-document-bar {
  background: var(--sp-card);
  color: var(--sp-fg);
}

body.spacepress-admin .spacepress-admin-layout.is-embedded .editor-document-bar:not(:hover) {
  background: none;
}

body.spacepress-admin .editor-document-bar__title, body.spacepress-admin .editor-document-bar__title h1, body.spacepress-admin .editor-sidebar__panel-tabs [role="tab"] {
  color: var(--sp-fg);
  font: var(--wpds-typography-font-weight-emphasis) 13px/1.4 var(--sp-font-sans);
}

body.spacepress-admin .editor-document-bar__post-type-label, body.spacepress-admin .editor-post-content-information, body.spacepress-admin .editor-post-saved-state, body.spacepress-admin .block-editor-block-inspector .components-base-control__help, body.spacepress-admin .editor-post-card-panel .editor-post-card-panel__description {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-panel__body, body.spacepress-admin .block-editor-tabbed-sidebar__tablist-and-close-button, body.spacepress-admin .interface-complementary-area hr {
  border-color: var(--sp-border);
}

body.spacepress-admin .components-panel__body-toggle.components-button, body.spacepress-admin .components-panel__body-toggle.components-button .components-panel__arrow, body.spacepress-admin .interface-complementary-area :is(h2, h3), body.spacepress-admin .block-editor-block-card {
  color: var(--sp-fg);
}

body.spacepress-admin .editor-header .components-button.has-icon, body.spacepress-admin .components-popover .components-menu-item__button {
  border-radius: var(--sp-radius-md);
}

body.spacepress-admin .editor-document-bar:hover, body.spacepress-admin .editor-document-bar .components-button:hover, body.spacepress-admin .components-panel__body > .components-panel__body-title:hover {
  background: var(--sp-muted-hover);
}

body.spacepress-admin .components-button:is(.is-primary, .is-secondary):not(.has-icon, .is-small, .is-pressed) {
  border-radius: var(--sp-button-radius);
  height: var(--sp-button-height);
  padding-inline: 16px;
  font-size: 13px;
}

body.spacepress-admin .components-button:is(.is-primary, .is-secondary):not(.has-icon, .is-small, .is-pressed).is-compact {
  height: var(--sp-button-compact-height);
  padding-inline: 12px;
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed) {
  --wp-components-color-accent: var(--sp-primary);
  --wp-components-color-accent-darker-10: var(--sp-primary-hover);
  --wp-components-color-accent-darker-20: var(--sp-primary-hover);
  --wp-components-color-accent-inverted: var(--sp-primary-fg);
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed).is-destructive {
  --wp-components-color-accent: var(--sp-destructive);
  --wp-components-color-accent-darker-10: var(--wpds-color-background-interactive-error-strong-active);
  --wp-components-color-accent-darker-20: var(--wpds-color-background-interactive-error-strong-active);
  --wp-components-color-accent-inverted: var(--sp-destructive-fg);
}

body.spacepress-admin .components-button.is-primary:not(.is-pressed):is(:disabled, [aria-disabled="true"]):not(.is-busy) {
  background: var(--sp-muted);
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon) {
  background: var(--sp-muted);
  color: var(--sp-fg);
  border-color: #0000;
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon):not(:disabled, [aria-disabled="true"]):hover {
  background: var(--sp-muted-hover);
}

body.spacepress-admin .components-button.is-secondary:not(.is-destructive, .is-pressed, .is-busy, .has-icon):is(:disabled, [aria-disabled="true"]) {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-button.is-destructive:not(.is-primary) {
  --wp-components-color-accent: var(--sp-destructive-text);
  --wp-components-color-accent-darker-10: var(--sp-destructive-text);
  --wp-components-color-accent-darker-20: var(--sp-destructive-text);
}

body.spacepress-admin .components-menu-group__label, body.spacepress-admin .components-menu-item__info {
  color: var(--sp-muted-fg);
}

body.spacepress-admin .components-menu-group + .components-menu-group {
  border-color: var(--sp-border);
}

body.spacepress-admin .components-popover__content, body.spacepress-admin .components-modal__frame, body.spacepress-admin .components-modal__header, body.spacepress-admin .block-editor-block-contextual-toolbar {
  background: var(--sp-popover);
  color: var(--sp-fg);
  border-color: var(--sp-border);
}

body.spacepress-admin .components-popover:not(.block-editor-block-list__block-popover, .is-expanded) .components-popover__content, body.spacepress-admin .components-modal__frame {
  border-radius: var(--sp-radius);
  box-shadow: 0 0 0 1px var(--sp-border), var(--shadow-lg, 0 8px 32px #0002);
}

body.spacepress-admin .block-editor-block-contextual-toolbar {
  border-radius: var(--sp-radius);
}

@media (width <= 600px) {
  body.spacepress-admin .editor-header {
    gap: 4px;
    padding-inline: 4px;
    display: flex;
    overflow-x: auto;
  }

  body.spacepress-admin .editor-header__toolbar, body.spacepress-admin .editor-header__settings, body.spacepress-admin .editor-header__back-button {
    flex-shrink: 0;
    margin: 0;
  }

  body.spacepress-admin .editor-header__settings {
    margin-inline-start: auto;
  }

  body.spacepress-admin .editor-header .spacepress-page-navigation {
    padding-inline: 0;
  }

  body.spacepress-admin .editor-header .editor-document-tools, body.spacepress-admin .editor-header .spacepress-admin-site-icon-link {
    margin: 0;
  }

  body.spacepress-admin .editor-header__settings, body.spacepress-admin .editor-document-tools__left {
    gap: 2px;
  }

  body.spacepress-admin .editor-header .components-button.is-primary:not(.has-icon):not(.is-pressed) {
    padding-inline: 10px;
  }
}

@media (width <= 360px) {
  body.spacepress-admin .editor-header {
    gap: 2px;
    padding-inline: 0;
  }

  body.spacepress-admin .editor-header__settings {
    padding: 0;
  }

  body.spacepress-admin .editor-header__post-preview-button.components-button {
    padding-inline: 3px;
  }

  body.spacepress-admin .editor-header .components-button.is-primary:not(.has-icon):not(.is-pressed) {
    padding-inline: 7px;
  }
}

body.spacepress-admin .spacepress-editor-navigation {
  display: flex;
}

body.spacepress-admin .spacepress-editor-navigation:dir(rtl) svg {
  transform: scaleX(-1);
}

@media (width <= 600px) {
  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-document-bar, body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings > a.has-icon[target="_blank"] {
    display: none;
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings {
    padding: 0;
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-header__settings, body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) .editor-document-tools__left {
    gap: clamp(0px, 5vw - 16px, 10px);
  }

  body.spacepress-admin .editor-header:has(.spacepress-editor-navigation) {
    padding-inline: clamp(0px, 10vw - 34px, 12px);
  }
}

@media (width <= 360px) {
  body.spacepress-admin .editor-header__settings:has(.editor-header__post-preview-button) > a.has-icon[target="_blank"] {
    display: none;
  }
}
`)),document.head.appendChild(e)}var qy=a(st(),1),jj="core",ME=!1;async function NE(){if(!ME){ME=!0;try{await(0,qy.resolveSelect)(jj).getPostTypes({per_page:-1})}catch{ME=!1}}}function one(){try{let t=(0,qy.select)(jj)?.getPostTypes?.({per_page:-1});return!t||!Array.isArray(t)?[]:t.filter(n=>n.visibility?.show_ui!==!1&&n.rest_base&&n.viewable!==!1).map(n=>({slug:n.slug,label:n.labels?.name||n.name,restBase:n.rest_base,description:n.description,viewable:n.viewable}))}catch{return[]}}function nne(e,t){let o=[];if(e.includes("/types/$type/new"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug),action:"create",entityType:n.slug,description:`Create new ${n.label}`});if(e.includes("/types/$type/edit/$id"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug).replace("$id","{id}"),action:"edit",entityType:n.slug,description:`Edit ${n.label} by ID`});if(e.includes("/types/$type/list/$slug"))for(let n of t)n.slug!=="product"&&o.push({path:e.replace("$type",n.slug).replace("$slug","all"),action:"list",entityType:n.slug,description:`View all ${n.label}`});return o}function rne(e){if(e.includes("/taxonomies/"))return null;let t=e.match(/\/types\/([^/]+)(?:\/|$)/);return t?t[1]:e.includes("/woocommerce/products")?"product":e.includes("/woocommerce/coupons")?"shop_coupon":null}function ine(e,t){return e.map(o=>{let n=rne(o.to);if(!n)return{id:o.id,to:o.to,label:o.label,parent:o.parent||null};let r={};for(let s of t)s.entityType===n&&(s.action==="create"?r.create=s.path:s.action==="edit"?r.edit=s.path:s.action==="list"&&(r.list=s.path));let i={id:o.id,to:o.to,label:o.label,parent:o.parent||null};return Object.keys(r).length>0&&(i.relatedRoutes=r),i})}function sne(e,t){let o=[];for(let n of e){let r=nne(n.path,t);o.push(...r)}return o}function DE(e,t){try{let o=one(),n=sne(e,o);return{menuItems:ine(t,n),postTypes:o,expandedRoutes:n}}catch{return{menuItems:[],postTypes:[],expandedRoutes:[]}}}Xn();var OE=a(De(),1),Wj=a(st(),1),Gj=a(Fo(),1);vi();import{useEntityValidity as ane}from"@spacepress-admin/admin-toolkit";function LE(){let{isEntityValid:e,documentChanges:t}=ane(),o=e&&(t?.valid??!0),n=t?.dirty??!1,r=(0,Wj.useSelect)(s=>s(Gj.store).__experimentalGetDirtyEntityRecords().length>0,[]),i=r||n||!o;return(0,OE.useEffect)(()=>{dj(i)},[i]),(0,OE.useEffect)(()=>{if(!i)return;let s=l=>{l.preventDefault(),l.returnValue=""};return window.addEventListener("beforeunload",s),()=>{window.removeEventListener("beforeunload",s)}},[r,n,o]),null}var gd=a(I(),1);import{unlock as cne}from"@spacepress-admin/admin-toolkit";import{privateApis as lne}from"@wordpress/route";if(!document.head.querySelector("style[data-wp-hash='6f03487e10']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","6f03487e10"),e.appendChild(document.createTextNode(`.navigation-progress-bar {
  z-index: 999999;
  pointer-events: none;
  background-color: #0000;
  height: 3px;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  overflow: hidden;
}

.navigation-progress-bar__fill {
  background: var(--wpds-color-background-interactive-brand-strong);
  height: 100%;
  box-shadow: 0 0 10px var(--wpds-color-background-interactive-brand-strong);
  will-change: transform;
  transition: transform .2s ease-out;
}
`)),document.head.appendChild(e)}var VE=a(C(),1),{useRouterState:dne}=cne(lne),pne=150;function FE(){let{isLoading:e,isTransitioning:t}=dne({select:s=>({isLoading:s.isLoading,isTransitioning:s.isTransitioning})}),[o,n]=(0,gd.useState)(0),[r,i]=(0,gd.useState)(!1);return(0,gd.useEffect)(()=>{if(e||t){i(!1);let s=setTimeout(()=>{i(!0),n(0)},pne);return()=>clearTimeout(s)}i(!1)},[e,t]),(0,gd.useEffect)(()=>{if(!r)return;let s=setInterval(()=>{n(l=>l>=90?l+.5:l>=70?l+1:l+3)},100);return()=>clearInterval(s)},[r]),!r||o===0?null:(0,VE.jsx)("div",{className:"navigation-progress-bar",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(o),"aria-label":"Navigation progress",children:(0,VE.jsx)("div",{className:"navigation-progress-bar__fill",style:{transform:`translateX(${o-100}%)`}})})}vi();_t();br();var HE=a(Fo(),1),Pc=a(st(),1),qj=a(Yy(),1),zr=a(Xe(),1);lt();var Yj=a(Ay(),1),ls=a(I(),1),Zn=a(C(),1);import{getNoticeFromSettledResults as une,saveDirtyEntitiesSettled as mne,unlock as fne,useEntityValidity as gne}from"@spacepress-admin/admin-toolkit";import{privateApis as hne}from"@wordpress/route";function bne(){return fne(hne)}var{useBlocker:xne,useRouter:yne}=bne();function vne(e){return typeof e=="object"&&e!==null&&"message"in e&&typeof e.message=="string"?e.message:(0,zr.__)("Unable to save changes.","spacepress-admin")}function BE(){let e=yne(),t=(0,Pc.useRegistry)(),{isEntityValid:o,documentChanges:n}=gne(),r=o&&(n?.valid??!0),{clearEntityRecordEdits:i}=(0,Pc.useDispatch)(HE.store),{createErrorNotice:s}=(0,Pc.useDispatch)(Yj.store),{entityRecords:l,isSaving:d}=(0,Pc.useSelect)(E=>{let P=E(HE.store),M=P.__experimentalGetDirtyEntityRecords();return{entityRecords:M,isSaving:M.some(T=>P.isSavingEntityRecord(T.kind,T.name,T.key))}},[]),[p,u]=(0,ls.useState)(!1),m=(0,ls.useRef)(!1),g=(0,ls.useRef)(!1),h=(0,ls.useRef)(l),b=l.length>0||!!n?.dirty||!r,y=(0,ls.useRef)(b);y.current=b;let f=p||d||!!n?.saving,v=xne({shouldBlockFn:({current:E,next:P})=>y.current&&E.pathname!==P.pathname,withResolver:!0,enableBeforeUnload:b})??{status:"idle",proceed:()=>{}};(0,ls.useEffect)(()=>{let E=e.subscribe("onResolved",()=>{if(g.current){for(let P of h.current)P.key!==void 0&&i(P.kind,P.name,P.key);g.current=!1,h.current=[]}});return()=>{E()}},[i,e]);let x=r?(0,zr.__)("Save changes before leaving?","spacepress-admin"):(0,zr.__)("Fix errors before leaving?","spacepress-admin"),S=r?(0,zr.__)("You have unsaved changes. Choose whether to save or discard them before continuing.","spacepress-admin"):(0,zr.__)("Some fields need attention before you can save your changes. Continue editing or discard changes.","spacepress-admin"),w=(0,zr.__)("Discard changes","spacepress-admin"),R=r?(0,zr.__)("Save changes","spacepress-admin"):(0,zr.__)("Continue editing","spacepress-admin"),_=()=>{g.current=!1,h.current=[],typeof v.reset=="function"&&v.reset()};return v.status==="blocked"?(0,Zn.jsx)(ns.Root,{open:!0,title:x,onOpenChange:E=>{E||_()},children:(0,Zn.jsxs)(ns.Popup,{children:[(0,Zn.jsxs)(ns.Header,{children:[(0,Zn.jsx)(ns.Heading,{}),(0,Zn.jsx)(ns.CloseIcon,{})]}),(0,Zn.jsx)("p",{children:S}),(0,Zn.jsxs)(ns.Footer,{children:[(0,Zn.jsx)(Vr,{variant:"minimal",tone:"neutral",disabled:f,onClick:()=>{g.current=!0,h.current=[...l],(0,qj.doAction)("spAdmin.unsavedChangesDiscarded"),v.proceed()},children:w}),(0,Zn.jsx)(Vr,{loading:r&&f,disabled:f,loadingAnnouncement:(0,zr.__)("Saving changes","spacepress-admin"),onClick:async()=>{if(!r){_();return}if(!m.current){m.current=!0,u(!0),g.current=!1,h.current=[];try{let E=await mne({registry:t,dirtyEntityRecords:l});if(n?.dirty&&E.push(...await Promise.allSettled([n.save()])),E.every(M=>M.status==="fulfilled")){v.proceed();return}let P=une({results:E,messages:{error:(0,zr.__)("Failed to save changes. Please try again.","spacepress-admin"),success:()=>""}});P.kind==="error"&&s(P.message,{icon:(0,Zn.jsx)(Qe,{icon:lh}),type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"})}catch(E){s(vne(E),{icon:(0,Zn.jsx)(Qe,{icon:lh}),type:"snackbar",id:"spacepress-admin-unsaved-changes-save-error"})}finally{m.current=!1,u(!1)}}},children:R})]})]})}):null}var Be=a(C(),1),Mre=(0,yo.lazy)(()=>import("@spacepress-admin/ai-agent")),Nre=(0,yo.lazy)(()=>Promise.resolve().then(()=>(TG(),PG))),{Outlet:rk,useLoaderData:OG,useRouterState:LG}=kre(Are),AG=.2,Pd=(0,yo.createContext)("");function Dre(e){let t=(0,yo.useRef)(!1),{pathname:o}=LG({select:p=>p.location}),n=OG({from:e}),r=n?.title,i=/^\/types\/[^/]+\/(new$|edit\/)/.test(o)?n?.canvas?.postType:void 0,s=Pre(),{fullTitle:l,leafTitle:d}=(0,Wr.useSelect)(p=>{let u=typeof r=="string"?r:void 0;if(!u&&i){let b=p(MG.store).getPostType(i)?.labels;u=o.endsWith("/new")?b?.add_new_item:b?.edit_item}let m=p(Ve).getMenuItems(),g=Em(o,m);if(u){let b=u;return g?.label&&g.to!=="/"&&g.label!==u&&(b=`${u} \u2039 ${g.label}`),{fullTitle:`${b} \u2014 ${s}`,leafTitle:u}}if(!g?.label)return{fullTitle:void 0,leafTitle:void 0};let h=g.label;if(g.parent){let b=m.find(y=>y.id===g.parent);b?.label&&(h=`${h} \u2039 ${b.label}`)}return{fullTitle:`${h} \u2014 ${s}`,leafTitle:g.label}},[o,r,i,s]);(0,yo.useLayoutEffect)(()=>{l&&(document.title=l)},[l]),(0,yo.useEffect)(()=>{d&&lj(d)},[d]),(0,yo.useEffect)(()=>{if(!t.current){t.current=!0;return}d&&Tre(d,"assertive")},[d])}function Ore(){let e=(0,Wr.useSelect)(f=>f(Ve).getDashboardContext().ai_agent_enabled===!0,[]),{themeColorSettings:t}=_re(),o=(0,wv.useViewportMatch)("medium","<"),[n,r]=(0,yo.useState)(!1),i=(0,Ii.__unstableUseNavigateRegions)(),s=(0,wv.useReducedMotion)(),{matches:l,location:d}=LG(),p=String(l.at(-1)?.routeId??"");Dre(p),zj(),Uj();let{createErrorNotice:u}=(0,Wr.useDispatch)(Cv.store);function m(f){u((0,Dc.sprintf)((0,Dc.__)('The "%s" plugin has encountered an error and cannot be rendered.',"spacepress-admin"),f))}let{canvas:g}=OG({from:p})??{};(0,yo.useEffect)(()=>{r(!1)},[d.pathname,o]);let h=So(),b=g?.isPreview&&o&&!h;(0,yo.useEffect)(()=>{cj(d.pathname)},[d.pathname]),(0,yo.useEffect)(()=>{if(!e)return;let f=!0,v;return NE(),import("@spacepress-admin/ai-agent").then(({store:x})=>{f&&(v=x,(0,Wr.dispatch)(x).addContextEntry({id:"sitemap",type:"sitemap",getData:()=>DE((0,Wr.select)(Ve).getRoutes(),(0,Wr.select)(Ve).getMenuItems())}))}).catch(()=>{}),()=>{f=!1,v&&(0,Wr.dispatch)(v).removeContextEntry("sitemap")}},[e]);let y=(0,Be.jsx)(Be.Fragment,{children:(0,Be.jsxs)(Ire,{children:[(0,Be.jsxs)(vv.ThemeProvider,{isRoot:!0,color:t.app,cornerRadius:"moderate",children:[(0,Be.jsx)(FE,{}),(0,Be.jsxs)(vv.ThemeProvider,{color:t.sidebar,children:[o&&!h&&(0,Be.jsx)(Ere.SidebarToggleFill,{children:(0,Be.jsx)(mt,{variant:"minimal",tone:"neutral",icon:_h,onClick:()=>r(!0),label:(0,Dc.__)("Open sidebar","spacepress-admin"),size:"compact"})}),(0,Be.jsx)(LE,{}),(0,Be.jsx)(BE,{}),(0,Be.jsx)(NG.CommandMenu,{}),(0,Be.jsx)(Cv.SnackbarNotices,{className:"spacepress-admin-notices__snackbar"}),(0,Be.jsx)("div",{...i,ref:i.ref,className:K("spacepress-admin-layout",i.className,{"is-embedded":h,"has-full-canvas":g&&!g.isPreview,"is-canvas-compact":g?.size==="compact"}),children:(0,Be.jsxs)("div",{className:"spacepress-admin-layout__content",children:[(0,Be.jsx)(Ii.__unstableAnimatePresence,{children:o&&n&&(0,Be.jsx)(Ii.__unstableMotion.div,{initial:{opacity:"0"},animate:{opacity:1},exit:{opacity:0},transition:{type:"tween",duration:s?0:AG,ease:"easeOut"},role:"button",tabIndex:-1,className:"spacepress-admin-layout__sidebar-backdrop",onClick:()=>r(!1),onKeyDown:f=>{f.key==="Escape"&&r(!1)}})}),(0,Be.jsx)(Ii.__unstableAnimatePresence,{children:o&&n&&!h&&(0,Be.jsx)(Ii.__unstableMotion.div,{initial:{x:"-100%"},animate:{x:0},exit:{x:"-100%"},transition:{type:"tween",duration:s?0:AG,ease:"easeOut"},className:"spacepress-admin-layout__sidebar is-mobile",children:(0,Be.jsx)(IE,{})})}),!o&&!h&&(0,Be.jsx)(Sre,{ariaLabel:(0,Dc.__)("Navigation","spacepress-admin"),className:"spacepress-admin-layout__sidebar-region",children:(0,Be.jsx)("div",{className:"spacepress-admin-layout__sidebar",children:(0,Be.jsx)(IE,{})})}),(0,Be.jsx)(Pd.Provider,{value:"base",children:(0,Be.jsx)(rk,{})}),(0,Be.jsx)(Pd.Provider,{value:"stage",children:(0,Be.jsx)(rk,{})}),(0,Be.jsx)(Pd.Provider,{value:"inspector",children:(0,Be.jsx)(rk,{})}),g&&(0,Be.jsx)(vv.ThemeProvider,{color:t.app,children:(0,Be.jsxs)("div",{className:"spacepress-admin-layout__canvas-container",children:[b&&(0,Be.jsx)("div",{className:"spacepress-admin-layout__mobile-sidebar-drawer",children:(0,Be.jsx)(mt,{variant:"minimal",tone:"neutral",icon:_h,onClick:()=>r(!0),label:(0,Dc.__)("Open sidebar","spacepress-admin"),size:"compact"})}),(0,Be.jsx)("div",{className:K("spacepress-admin-layout__canvas",{"is-full-canvas":!g.isPreview,"has-mobile-drawer":b}),children:(0,Be.jsx)(cs,{children:(0,Be.jsx)(yo.Suspense,{fallback:null,children:(0,Be.jsx)(Nre,{currentRouteId:p})})})})]})})]})})]})]}),(0,Be.jsx)(DG.PluginArea,{onError:m}),e&&(0,Be.jsx)(cs,{children:(0,Be.jsx)(yo.Suspense,{fallback:null,children:(0,Be.jsx)(Mre,{})})})]})});return(0,Be.jsx)(Ii.SlotFillProvider,{children:y})}var ik=Ore;ek();function VG(e,t){return e===t||e.startsWith(`${t}/`)?"browser":"query"}Rm();vi();_m();var Jn=a(C(),1),{createRootRoute:Bre,createRoute:FG,createRouter:zre,createLazyRoute:HG,createBrowserHistory:WG,useLoaderData:Ure,parseHref:GG}=Hre(Lre),Oc=e=>import(e);function lk({children:e,wrapperClassname:t}){let{themeColorSettings:o}=Fre();return(0,Jn.jsx)(UG.ThemeProvider,{color:o.app,children:(0,Jn.jsx)("div",{className:K("spacepress-admin-layout__surface",t),children:(0,Jn.jsx)(cs,{children:e})})})}function jre(){let e=(0,dk.useContext)(Pd);if(!e)return(0,Jn.jsx)(ik,{});if(e==="stage")return(0,Jn.jsx)(lk,{wrapperClassname:"is-stage",children:(0,Jn.jsx)(Vre,{children:(0,Jn.jsx)(Lt,{direction:"column",align:"center",justify:"center",style:{height:"100%",width:"100%"},gap:2,children:(0,Jn.jsx)("h1",{children:(0,jG.__)("Route not found","spacepress-admin")})})})})}var sk=Bre({component:ik,loader:async()=>{await Promise.all([(0,ak.resolveSelect)(ck.store).getEntityRecord("root","__unstableBase"),(0,ak.resolveSelect)(ck.store).getCurrentUser()])}});function BG(e){return async({params:t,deps:o})=>{let n=[];e.loader&&n.push(e.loader({params:t,search:o.search}));let r;e.title&&(r=Promise.resolve(e.title({params:t,search:o.search})),r.catch(()=>{}));let i,s;e.canvas&&(i=await e.canvas({params:t,search:o.search}),i&&(s=Om(i),s.catch(()=>{})));let l=!0;e.inspector&&(l=await e.inspector({params:t,search:o.search})),await Promise.all(n);let d;if(r)try{d=await r}catch{}return{canvas:i,canvasLoaded:s,inspector:l,title:d}}}function zG(e,t){return function(){let{inspector:n}=Ure({from:e})??{};switch((0,dk.useContext)(Pd)){case"inspector":return t.inspector&&n?(0,Jn.jsx)(lk,{wrapperClassname:"is-inspector",children:(0,Jn.jsx)(t.inspector,{})}):null;case"stage":return t.stage?(0,Jn.jsx)(lk,{wrapperClassname:"is-stage",children:(0,Jn.jsx)(t.stage,{})}):null}return null}}var Wre=(e=[])=>{let t=e.map(o=>{let n=o.route_module&&!o.beforeLoad&&!o.loader,r;if(n){let i=o.route_module,s=o.content_module;r=FG({getParentRoute:()=>sk,loaderDeps:({search:l})=>({search:l}),path:o.path,staticData:o.static_data??o.staticData,gcTime:o.gc_time,beforeLoad:async l=>{let d=i?await Oc(i):void 0;d?.route?.beforeLoad&&await d.route.beforeLoad(l)},loader:async l=>{let d=i?await Oc(i).then(p=>p.route):null;if(d)return BG({...o,...d})(l)}}),s&&(r=r.lazy(()=>Oc(s).then(l=>HG(o.path)({component:zG(o.path,l)}))))}else{r=FG({getParentRoute:()=>sk,loaderDeps:({search:s})=>({search:s}),path:o.path,loader:BG(o),beforeLoad:o.beforeLoad,staticData:o.static_data??o.staticData,onLeave:o.onLeave,gcTime:o.gc_time});let i=o.content_module;i&&(r=r.lazy(()=>Oc(i).then(s=>HG(o.path)({component:zG(o.path,s)}))))}return r});return sk.addChildren(t)};function $G(e){let t=Sc();if(!t||So())return e;let o=new URL(e,window.location.origin);return o.searchParams.set("return",t),`${o.pathname}${o.search}${o.hash}`}function Gre(e){return WG({parseLocation:()=>{let t=new URL(window.location.href),o=vE(hE(t.searchParams.get("p")||"/")),r=`${o===e||o.startsWith(`${e}/`)?o:`${e}${o}`}${t.hash}`;return GG(r,window.history.state)},createHref:t=>{let o=t.startsWith(e)?t.slice(e.length):t,n=new URLSearchParams(window.location.search);n.set("p",o||"/");for(let[r,i]of gE())n.set(r,i);return $G(`${window.location.pathname}?${n}`)}})}function $re(){let e=So();return WG({parseLocation:()=>{let t=`${window.location.pathname}${window.location.search}${window.location.hash}`,o=vE(e?hE(t):t);return GG(o,window.history.state)},createHref:e?aj:$G})}function qre(e){let t=Sc();if(So()||!t)return e;let o=e.push.bind(e),n=e.replace.bind(e);return e.push=(r,i,s)=>o(r,yE(i),s),e.replace=(r,i,s)=>n(r,yE(i),s),e}var qG=(e=[])=>{let t=Wre(e),{mountPath:o}=Cm(),n=VG(window.location.pathname,o)==="browser"?$re():Gre(o),r=qre(n);return zre({history:r,routeTree:t,defaultPreload:"intent",basepath:o,defaultNotFoundComponent:jre,defaultViewTransition:{types:()=>"activeViewTransition"in document&&document.activeViewTransition?!1:[]}})};Rm();vi();_m();Xn();var YG=a(st(),1);Xn();var XG=a(C(),1);function KG(){let t=(0,YG.useSelect)(r=>r(Ve).getModals(),[])[0];if(!t)return null;let{component:o,props:n}=t;return(0,XG.jsx)(o,{...n},t.id)}if(!document.head.querySelector("style[data-wp-hash='05ae9429a5']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","05ae9429a5"),e.appendChild(document.createTextNode(`.components-text-control__input, .components-text-control__input[type="text"], .components-text-control__input[type="tel"], .components-text-control__input[type="time"], .components-text-control__input[type="url"], .components-text-control__input[type="week"], .components-text-control__input[type="password"], .components-text-control__input[type="color"], .components-text-control__input[type="date"], .components-text-control__input[type="datetime"], .components-text-control__input[type="datetime-local"], .components-text-control__input[type="email"], .components-text-control__input[type="month"], .components-text-control__input[type="number"] {
  border-color: var(--wpds-color-stroke-interactive-neutral);
}

.components-button.is-tertiary.is-tertiary {
  color: var(--wpds-color-foreground-interactive-neutral);
  background: none;
}

.components-button.is-tertiary.is-tertiary:hover, .components-button.is-tertiary.is-tertiary:active:not(:disabled, [aria-disabled="true"]), .components-button.is-tertiary.is-tertiary:focus {
  background: var(--wpds-color-background-interactive-neutral-weak);
  color: var(--wpds-color-foreground-interactive-neutral-active);
}

.components-button.is-tertiary.is-tertiary:disabled, .components-button.is-tertiary.is-tertiary[aria-disabled="true"] {
  background: var(--wpds-color-background-interactive-neutral-weak-disabled);
  color: var(--wpds-color-foreground-interactive-neutral-disabled);
}

.dataforms-layouts-regular__field {
  min-height: 0;
}

.components-base-control__label.components-base-control__label, .components-input-control__label.components-input-control__label {
  color: var(--wpds-color-foreground-content-neutral);
}

.components-search-control.components-search-control .components-input-control__backdrop.components-input-control__backdrop {
  border-color: var(--wpds-color-stroke-interactive-neutral);
}

.components-search-control.components-search-control .components-input-control__backdrop.components-input-control__backdrop:disabled {
  border-color: var(--wpds-color-stroke-interactive-neutral-disabled);
}

.dataforms-layouts-card__field-header.dataforms-layouts-card__field-header, .woopayments-settings-card__header.woopayments-settings-card__header {
  padding-block: var(--wpds-dimension-padding-2xl);
}

.woopayments-settings-card__control.woopayments-settings-card__control {
  padding-block-start: 0;
  padding-block-end: var(--wpds-dimension-padding-2xl);
}

.dataforms-layouts-card__field-header > div {
  height: auto !important;
}

.components-editor-notices__snackbar {
  padding-left: 16px;
  padding-right: 16px;
  position: fixed;
  bottom: 16px;
  right: 0;
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='c6beaef58a']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c6beaef58a"),e.appendChild(document.createTextNode(`:root {
  --wp-ui-autocomplete-z-index: 1000000;
  --wp-ui-combobox-z-index: 1000000;
  --wp-ui-dialog-z-index: 100000;
  --wp-ui-select-z-index: 1000000;
  --wp-ui-tree-select-z-index: 1000000;
  --wp-ui-tooltip-z-index: 1000000;
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='1286b1cad3']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","1286b1cad3"),e.appendChild(document.createTextNode(`.spacepress-admin-page[class*="woocommerceAnalyticsDashboard"] {
  --wpds-border-radius-large: var(--wpds-border-radius-lg);
  --wpds-border-radius-small: var(--wpds-border-radius-sm);
  --wpds-border-radius-medium: var(--wpds-border-radius-md);
  --wpds-font-size-small: var(--wpds-typography-font-size-sm);
  --wpds-font-size-medium: var(--wpds-typography-font-size-md);
  --wpds-font-size-large: var(--wpds-typography-font-size-lg);
  --wpds-font-line-height-x-small: var(--wpds-typography-line-height-xs);
  --wpds-font-line-height-small: var(--wpds-typography-line-height-sm);
  --wpds-font-line-height-x-large: var(--wpds-typography-line-height-xl);
}
`)),document.head.appendChild(e)}if(!document.head.querySelector("style[data-wp-hash='c968f46dc9']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","c968f46dc9"),e.appendChild(document.createTextNode(`.spacepress-admin-layout__surface .admin-ui-page .jetpack-logo {
  display: none;
}

.spacepress-admin-layout__surface .admin-ui-page {
  background: var(--wpds-color-background-surface-neutral);
  margin: 0;
}

.spacepress-admin-layout__surface .admin-ui-page__header {
  background: var(--wpds-color-background-surface-neutral);
  z-index: 2;
  border-bottom: none;
  flex-shrink: 0;
  padding: 8px 20px;
  transition: padding .1s ease-out;
}

.spacepress-admin-layout__surface .admin-ui-page__header.has-tabs {
  border-bottom: 1px solid var(--wpds-color-stroke-surface-neutral-weak);
  padding-block-end: 0;
}

.spacepress-admin-layout__surface .admin-ui-page__content {
  background: var(--wpds-color-background-surface-neutral);
  clip-path: inset(0);
  gap: 24px;
}

.spacepress-admin-layout__surface .admin-ui-breadcrumbs__list {
  padding: 0;
  list-style: none;
}
`)),document.head.appendChild(e)}var Td=a(C(),1),{RouterProvider:Xre}=Kre(Yre);QG.default.use(Gk);function Zre(){let e=(0,er.useSelect)(o=>o(Ve).getRoutes(),[]),t=(0,Ad.useMemo)(()=>qG(e),[e]);return(0,Ad.useEffect)(()=>{},[t]),(0,Td.jsx)(Xre,{router:t})}async function Qre(e,t,o,n,r,i){let s=i??document.getElementById("spacepress-admin-app");if(!s)throw new Error("Root element with id 'spacepress-admin-app' not found.");fj(r??{}),pj(r??{}),So()||vj(r??{}),e=await Promise.all(e.map(async d=>{if(d.route_module&&d.before_load){let{route:p}=await Oc(d.route_module);return{...d,...p}}return d})),e.forEach((0,er.dispatch)(Ve).registerRoute),t.forEach(d=>{(0,er.dispatch)(Ve).registerMenuItem(d.id,d)}),o.forEach(d=>{(0,er.dispatch)(Ve).registerSiteHubHelpMenuItem(d.id,d)}),OU((0,er.dispatch)(Ve).updateMenuItem),n?.length&&await Promise.all(n.map(async d=>{try{let p=await Oc(d);typeof p.init=="function"&&await p.init()}catch(p){console.error(`Failed to load init module ${d}:`,p)}})),r?.dashboard_widget_types&&(0,er.dispatch)(Ve).setDashboardWidgetTypes(r.dashboard_widget_types),r?.dashboard_default_layout&&(0,er.dispatch)(Ve).setDashboardDefaultLayout(r.dashboard_default_layout),r&&(0,er.dispatch)(Ve).setDashboardContext(r),/^((?!chrome|android).)*safari/i.test(navigator.userAgent)&&document.documentElement.classList.add("is-safari");let l=(0,ZG.createRoot)(s);return l.render((0,Td.jsxs)(Ad.StrictMode,{children:[(0,Td.jsx)(Zre,{}),(0,Td.jsx)(KG,{})]})),()=>{l.unmount();for(let d of e)(0,er.dispatch)(Ve).unregisterRoute(d.path);for(let d of t)(0,er.dispatch)(Ve).unregisterMenuItem(d.id);for(let d of o)(0,er.dispatch)(Ve).unregisterSiteHubHelpMenuItem(d.id)}}var Jre=Qre;var Pi=a(st(),1);Xn();function eie(e,t){(0,Pi.dispatch)(Ve).updateMenuItem(e,t)}function tie(e){(0,Pi.dispatch)(Ve).unregisterSiteHubHelpMenuItem(e)}function oie(e){(0,Pi.dispatch)(Ve).setNudges(e)}function nie(e){(0,Pi.dispatch)(Ve).registerDashboardNotice(e)}function rie(e){(0,Pi.dispatch)(Ve).unregisterDashboardNotice(e)}function iie(e,t){(0,Pi.dispatch)(Ve).updateDashboardNotice(e,t)}function sie(e){(0,Pi.dispatch)(Ve).registerModal(e)}function aie(e){(0,Pi.dispatch)(Ve).unregisterModal(e)}function cie(e){(0,Pi.dispatch)(Ve).setDashboardContext(e)}Xn();if(!document.head.querySelector("style[data-wp-hash='2934832e68']")){let e=document.createElement("style");e.setAttribute("data-wp-hash","2934832e68"),e.appendChild(document.createTextNode(`@media (width <= 782px) {
  * {
    view-transition-name: none !important;
  }
}

@media (prefers-reduced-motion: reduce) {
  ::view-transition-old(root), ::view-transition-new(root) {
    animation: none;
  }
}

@media not (prefers-reduced-motion: reduce) {
  .spacepress-admin-layout__canvas .interface-interface-skeleton__header {
    view-transition-name: spacepress-admin--canvas-header;
  }

  .spacepress-admin-layout__canvas .interface-interface-skeleton__sidebar {
    view-transition-name: spacepress-admin--canvas-sidebar;
  }

  .spacepress-admin-layout.has-full-canvas .spacepress-admin-layout__canvas .spacepress-admin-site-icon-link, .spacepress-admin-layout:not(.has-full-canvas) .spacepress-admin-site-hub .spacepress-admin-site-icon-link {
    view-transition-name: spacepress-admin--site-icon-link;
  }

  html:not(.is-safari) .spacepress-admin-layout__surface.is-stage {
    view-transition-name: spacepress-admin--stage;
  }

  html:not(.is-safari) .spacepress-admin-layout__surface.is-inspector {
    view-transition-name: spacepress-admin--inspector;
  }

  html:not(.is-safari) .spacepress-admin-layout__canvas:not(.is-full-canvas), html:not(.is-safari) .spacepress-admin-layout__canvas.is-full-canvas .interface-interface-skeleton__content {
    view-transition-name: spacepress-admin--canvas;
  }

  html.is-safari .spacepress-admin-layout__surface.is-stage {
    view-transition-name: spacepress-admin-safari--stage;
  }

  html.is-safari .spacepress-admin-layout__surface.is-inspector {
    view-transition-name: spacepress-admin-safari--inspector;
  }

  html.is-safari .spacepress-admin-layout__canvas:not(.is-full-canvas), html.is-safari .spacepress-admin-layout__canvas.is-full-canvas .interface-interface-skeleton__content {
    view-transition-name: spacepress-admin-safari--canvas;
  }

  .components-popover:first-of-type {
    view-transition-name: spacepress-admin--components-popover;
  }
}

::view-transition-group(spacepress-admin--canvas-header), ::view-transition-group(spacepress-admin--canvas-sidebar), ::view-transition-group(spacepress-admin-safari--canvas), ::view-transition-group(spacepress-admin--canvas) {
  z-index: 1;
}

::view-transition-group(spacepress-admin--site-icon-link) {
  z-index: 2;
}

::view-transition-new(spacepress-admin--site-icon-link), ::view-transition-old(spacepress-admin--site-icon-link) {
  animation: none;
}

::view-transition-new(spacepress-admin-safari--canvas), ::view-transition-old(spacepress-admin-safari--canvas), ::view-transition-new(spacepress-admin-safari--stage), ::view-transition-old(spacepress-admin-safari--stage), ::view-transition-old(spacepress-admin-safari--inspector), ::view-transition-old(spacepress-admin-safari--inspector) {
  width: auto;
}

::view-transition-new(spacepress-admin--canvas), ::view-transition-old(spacepress-admin--canvas), ::view-transition-new(spacepress-admin--stage), ::view-transition-old(spacepress-admin--stage), ::view-transition-new(spacepress-admin--inspector), ::view-transition-old(spacepress-admin--inspector) {
  object-fit: none;
  object-position: left top;
  background: #fff;
  border-radius: 8px;
  width: 100%;
  height: 100%;
  overflow: hidden;
}

::view-transition-new(spacepress-admin--canvas), ::view-transition-old(spacepress-admin--canvas) {
  object-position: center top;
}

::view-transition-old(spacepress-admin-safari--inspector):only-child, ::view-transition-old(spacepress-admin--inspector):only-child, ::view-transition-old(spacepress-admin-safari--stage):only-child, ::view-transition-old(spacepress-admin--stage):only-child {
  will-change: transform, opacity;
  animation-name: zoomOut;
}

::view-transition-new(spacepress-admin-safari--inspector):only-child, ::view-transition-new(spacepress-admin--inspector):only-child, ::view-transition-new(spacepress-admin-safari--stage):only-child, ::view-transition-new(spacepress-admin--stage):only-child {
  will-change: transform, opacity;
  animation-name: zoomIn;
}

@keyframes zoomOut {
  from {
    opacity: 1;
    transform: scale(1);
  }

  to {
    opacity: 0;
    transform: scale(.9);
  }
}

@keyframes zoomIn {
  from {
    opacity: 0;
    transform: scale(.95);
  }

  to {
    opacity: 1;
    transform: scale(1);
  }
}

::view-transition-new(spacepress-admin-safari--canvas):only-child, ::view-transition-new(spacepress-admin--canvas):only-child {
  will-change: transform;
  animation-name: slideFromRight;
}

::view-transition-old(spacepress-admin-safari--canvas):only-child, ::view-transition-old(spacepress-admin--canvas):only-child {
  will-change: transform;
  animation-name: slideToRight;
}

@keyframes slideFromRight {
  from {
    transform: translateX(100vw);
  }

  to {
    transform: translateX(0);
  }
}

@keyframes slideToRight {
  from {
    transform: translateX(0);
  }

  to {
    transform: translateX(100vw);
  }
}

::view-transition-new(spacepress-admin--canvas-header):only-child {
  will-change: transform;
  animation-name: slideHeaderFromTop;
}

::view-transition-old(spacepress-admin--canvas-header):only-child {
  will-change: transform;
  animation-name: slideHeaderToTop;
}

@keyframes slideHeaderFromTop {
  from {
    transform: translateY(-100%);
  }
}

@keyframes slideHeaderToTop {
  to {
    transform: translateY(-100%);
  }
}

::view-transition-new(spacepress-admin--canvas-sidebar):only-child {
  will-change: transform;
  animation-name: slideSidebarFromRight;
}

::view-transition-old(spacepress-admin--canvas-sidebar):only-child {
  will-change: transform;
  animation-name: slideSidebarToRight;
}

@keyframes slideSidebarFromRight {
  from {
    transform: translateX(100%);
  }
}

@keyframes slideSidebarToRight {
  to {
    transform: translateX(100%);
  }
}
`)),document.head.appendChild(e)}Rm();vi();export{DE as buildSitemapData,Jre as init,So as isEmbedded,NE as preloadSitemapData,nie as registerDashboardNotice,sie as registerModal,cie as setDashboardContext,oie as setNudges,Cm as siteConfig,Ve as store,rie as unregisterDashboardNotice,aie as unregisterModal,tie as unregisterSiteHubHelpMenuItem,iie as updateDashboardNotice,eie as updateMenuItem};
/*! Bundled license information:

use-sync-external-store/cjs/use-sync-external-store-shim.production.js:
  (**
   * @license React
   * use-sync-external-store-shim.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

use-sync-external-store/cjs/use-sync-external-store-shim/with-selector.production.js:
  (**
   * @license React
   * use-sync-external-store-shim/with-selector.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

@base-ui/react/index.mjs:
  (**
   * @base-ui/react v1.9.0
   *
   * @license MIT
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
