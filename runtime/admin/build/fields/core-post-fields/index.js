import '__i18n__';
var To=Object.create;var q=Object.defineProperty;var Vo=Object.getOwnPropertyDescriptor;var Ao=Object.getOwnPropertyNames;var Bo=Object.getPrototypeOf,Mo=Object.prototype.hasOwnProperty;var s=(o,r)=>()=>(r||o((r={exports:{}}).exports,r),r.exports);var Io=(o,r,m,e)=>{if(r&&typeof r=="object"||typeof r=="function")for(let i of Ao(r))!Mo.call(o,i)&&i!==m&&q(o,i,{get:()=>r[i],enumerable:!(e=Vo(r,i))||e.enumerable});return o};var t=(o,r,m)=>(m=o!=null?To(Bo(o)):{},Io(r||!o||!o.__esModule?q(m,"default",{value:o,enumerable:!0}):m,o));var b=s((Ko,G)=>{"use strict";G.exports=window.wp.i18n});var _=s((Xo,W)=>{"use strict";W.exports=window.wp.element});var k=s((Yo,J)=>{"use strict";J.exports=window.wp.primitives});var n=s((Zo,$)=>{"use strict";$.exports=window.ReactJSXRuntime});var X=s((mr,K)=>{"use strict";K.exports=window.React});var eo=s((cr,to)=>{"use strict";to.exports=window.wp.blocks});var I=s((ur,mo)=>{"use strict";mo.exports=window.wp.blockEditor});var po=s((gr,io)=>{"use strict";io.exports=window.wp.editor});var O=s((_r,uo)=>{"use strict";uo.exports=window.wp.components});var L=s((Rr,ho)=>{"use strict";ho.exports=window.wp.data});var S=s((Lr,wo)=>{"use strict";wo.exports=window.wp.coreData});function H(o){var r,m,e="";if(typeof o=="string"||typeof o=="number")e+=o;else if(typeof o=="object")if(Array.isArray(o)){var i=o.length;for(r=0;r<i;r++)o[r]&&(m=H(o[r]))&&(e&&(e+=" "),e+=m)}else for(m in o)o[m]&&(e&&(e+=" "),e+=m);return e}function jo(){for(var o,r,m=0,e="",i=arguments.length;m<i;m++)(o=arguments[m])&&(r=H(o))&&(e&&(e+=" "),e+=r);return e}var z=jo;var oo=t(b());var C=t(k(),1),T=t(n(),1),V=(0,T.jsx)(C.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,T.jsx)(C.Path,{d:"M18 5.5H6C5.30964 5.5 4.75 6.05964 4.75 6.75V16V18.4096C4.75 18.8725 5.32471 19.0869 5.62784 18.7371L8 16H18C18.6904 16 19.25 15.4404 19.25 14.75V6.75C19.25 6.05964 18.6904 5.5 18 5.5Z"})});var P=t(k(),1),A=t(n(),1),B=(0,A.jsx)(P.SVG,{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 24 24",style:{fill:"none"},stroke:"currentColor",strokeWidth:"1.5",children:(0,A.jsx)(P.Path,{d:"M5 12H19"})});var Y=t(_(),1),Z=t(k(),1),Q=t(n(),1),M=(0,Y.forwardRef)(function({icon:r,size:m=24,style:e,...i},f){let a=r.props.style||e?{...r.props.style,...e}:void 0;return(0,Q.jsx)(Z.SVG,{ref:f,...r.props,...i,...a?{style:a}:{},width:m,height:m})});if(!document.head.querySelector("style[data-wp-hash='20baea7265']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","20baea7265"),o.appendChild(document.createTextNode(`.comments-field {
  align-items: center;
  gap: 4px;
  display: flex;
}

.comments-field__icon {
  flex-shrink: 0;
  width: 24px;
  height: 24px;
}

.comments-field__count {
  color: inherit;
  font-size: inherit;
}

.comments-field--no-comments .comments-field__icon {
  display: none;
}
`)),document.head.appendChild(o)}var y=t(n()),Uo=({item:o})=>{let r=o.comment_count||0;return(0,y.jsxs)("div",{className:z("comments-field",{"comments-field--no-comments":r===0}),children:[(0,y.jsx)(M,{icon:V,className:"comments-field__icon"},"comments-icon"),(0,y.jsx)("span",{className:"comments-field__count",children:r===0?(0,oo.__)("\u2014","spacepress-admin"):r},"comments-count")]})},ro={render:Uo};var no=t(b()),ao=t(_()),fo=t(eo()),j=t(I()),so=t(po());import{withEditor as Oo,withStylesId as qo}from"@spacepress-admin/lazy-editor";if(!document.head.querySelector("style[data-wp-hash='36830438a4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","36830438a4"),o.appendChild(document.createTextNode(`.fields-content-preview {
  flex-direction: column;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  display: flex;
  position: relative;
}

.dataviews-view-grid .fields-content-preview .block-editor-block-preview__container {
  height: 100%;
}

.dataviews-view-table .fields-content-preview {
  text-wrap: balance;
  text-wrap: pretty;
  width: 120px;
  max-height: 160px;
}
`)),document.head.appendChild(o)}var l=t(n());function Ho({item:o,settings:r}){let m=(0,ao.useMemo)(()=>{if(o.blocks)return o.blocks;let i="";return typeof o.content=="string"?i=o.content:o.content&&typeof o.content=="object"&&(i=o.content.raw||o.content.rendered||""),(0,fo.parse)(i)},[o.content,o.blocks]),e=!m?.length;return(0,l.jsx)(so.EditorProvider,{post:o,settings:r,children:(0,l.jsxs)("div",{className:"fields-content-preview",children:[e&&(0,no.__)("Empty content","spacepress-admin"),!e&&(0,l.jsx)(j.BlockPreview.Async,{children:(0,l.jsx)(j.BlockPreview,{blocks:m})})]})})}var zo=qo(Oo(Ho)),lo={render:({item:o,...r})=>(0,l.jsx)(zo,{item:o,postId:o.id.toString(),postType:o.type,...r})};function R(o){if(!o)return"";let r=new DOMParser().parseFromString(o,"text/html");for(let m of r.querySelectorAll("script, style, template"))m.remove();return(r.body.textContent??"").replace(/\s+/g," ").trim()}var U=t(n());function Go({item:o}){let r=R(typeof o.excerpt=="string"?o.excerpt:o.excerpt?.rendered??"");return r?(0,U.jsx)("div",{className:"excerpt-field__content",children:r}):(0,U.jsx)("span",{className:"excerpt-field__empty",children:"\u2014"})}var co={render:Go};var g=t(O(),1);if(!document.head.querySelector("style[data-wp-hash='b9f7fff1f6']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","b9f7fff1f6"),o.appendChild(document.createTextNode(`.spacepress-admin-media-loading {
  justify-content: center;
  align-items: center;
  width: 100%;
  height: 100%;
  display: flex;
}

.spacepress-admin-media-loading .components-spinner {
  margin: 0;
}
`)),document.head.appendChild(o)}var u=t(n(),1);function h({resource:o}){return o.kind==="error"?(0,u.jsxs)(g.Notice,{status:"error",isDismissible:!1,children:[o.message," ",(0,u.jsx)(g.Button,{variant:"secondary",onClick:o.retry,children:"Retry media"})]}):(0,u.jsx)("div",{className:"spacepress-admin-media-loading",children:(0,u.jsx)(g.Spinner,{})})}var go=t(X(),1);function w(o,r,m){let e=(0,go.useCallback)(()=>{},[]);return{kind:"ready",url:r,retry:e}}var yo=t(L()),xo=t(S()),F=t(n()),vo=({item:o,config:r})=>{let m=o.featured_media,e=(0,yo.useSelect)(a=>{let{getEntityRecord:c}=a(xo.store);return m?c("postType","attachment",m):null},[m]),i=w(e?.id,e?.source_url,e?.modified),f=i.kind==="ready"?i.url:void 0;return i.kind!=="ready"?(0,F.jsx)(h,{resource:i}):f?(0,F.jsx)("img",{className:"fields-controls__featured-image-image",src:f,alt:"",srcSet:e?.media_details?.sizes?Object.values(e.media_details.sizes).map(a=>`${a.source_url} ${a.width}w`).join(", "):void 0,sizes:r?.sizes||"100vw"}):(0,F.jsx)("span",{className:"fields-controls__featured-image-placeholder","data-empty":m?void 0:""})};var E=t(O()),bo=t(L()),D=t(_()),_o=t(I());var ko=t(S()),Co=t(b()),p=t(n()),Po=({data:o,field:r,onChange:m})=>{let{id:e}=r,i=r.getValue({item:o}),f=(0,bo.useSelect)(d=>{let{getEntityRecord:N}=d(ko.store);return N("postType","attachment",i)},[i]),a=(0,D.useCallback)(d=>m({[e]:d}),[e,m]),c=w(f?.id,f?.source_url,f?.modified),v=c.kind==="ready"?c.url:void 0,Do=f?.title?.rendered,No=(0,D.useRef)(null);return c.kind!=="ready"?(0,p.jsx)(h,{resource:c}):(0,p.jsx)("fieldset",{className:"fields-controls__featured-image",children:(0,p.jsx)("div",{className:"fields-controls__featured-image-container",children:(0,p.jsx)(_o.MediaUpload,{onSelect:d=>{a(d.id)},allowedTypes:["image"],render:({open:d})=>(0,p.jsx)("div",{ref:No,role:"button",tabIndex:-1,onClick:()=>{d()},onKeyDown:d,children:(0,p.jsxs)(E.__experimentalGrid,{rowGap:0,columnGap:8,templateColumns:"24px 1fr 24px",children:[v&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("img",{className:"fields-controls__featured-image-image",alt:"",width:24,height:24,src:v}),(0,p.jsx)("span",{className:"fields-controls__featured-image-title",children:Do})]}),!v&&(0,p.jsxs)(p.Fragment,{children:[(0,p.jsx)("span",{className:"fields-controls__featured-image-placeholder",style:{width:"24px",height:"24px"}}),(0,p.jsx)("span",{className:"fields-controls__featured-image-title",children:(0,Co.__)("Choose an image\u2026","spacepress-admin")})]}),v&&(0,p.jsx)(p.Fragment,{children:(0,p.jsx)(E.Button,{size:"small",className:"fields-controls__featured-image-remove-button",icon:B,onClick:N=>{N.stopPropagation(),a(0)}})})]})})})})})};var Ro={Edit:Po,render:vo};var Lo=t(L()),So=t(S());if(!document.head.querySelector("style[data-wp-hash='c49d710ef4']")){let o=document.createElement("style");o.setAttribute("data-wp-hash","c49d710ef4"),o.appendChild(document.createTextNode(`.dataviews-view-grid__media--clickable {
  color: inherit;
  text-decoration: none;
}

.dataviews-media-field__featured-mixed {
  height: calc(100% - 60px);
  margin: 30px;
  display: flex;
  overflow: hidden;
}

.dataviews-media-field__featured-mixed p {
  margin: 0;
  font-size: 1.5vw;
  position: relative;
  mask-image: linear-gradient(#000 0% 60%, #0003 80%, #0000 100%);
}
`)),document.head.appendChild(o)}var x=t(n());function Wo({item:o}){let r=o.featured_media,m=(0,Lo.useSelect)(f=>{let{getEntityRecord:a}=f(So.store);return r?a("postType","attachment",r):null},[r]),e=w(m?.id,m?.source_url,m?.modified),i=e.kind==="ready"?e.url:void 0;return e.kind!=="ready"?(0,x.jsx)(h,{resource:e}):i?(0,x.jsx)("img",{className:"fields-controls__featured-image-image",src:i,alt:""}):(0,x.jsx)("div",{className:"dataviews-media-field__featured-mixed",children:(0,x.jsx)("p",{children:R(typeof o.excerpt=="string"?o.excerpt:o.excerpt?.rendered??"")})})}var Fo={render:Wo};var Eo={getValue:o=>o.item.date===null?"no set":new Date(o.item.date).getFullYear().toString()};var Xr=[Object.assign({id:"comment_count"},ro),Object.assign({id:"content-preview"},lo),Object.assign({id:"excerpt"},co),Object.assign({id:"featured_media"},Ro),Object.assign({id:"featured_mixed"},Fo),Object.assign({id:"year"},Eo)];export{Xr as default};
