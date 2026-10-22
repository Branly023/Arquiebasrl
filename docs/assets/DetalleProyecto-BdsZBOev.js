const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-Bbu-Ar2B.js","assets/create-visual-element-CGkzq66D.js","assets/ProyectosData-Ctxvkclm.js","assets/index-D3yV8s1h.js","assets/index-Ca5nKgH0.css"])))=>i.map(i=>d[i]);
import{k as ye,r,j as e,i as ke,_ as we,d as je,m as Ne,n as Fe,L as G}from"./index-D3yV8s1h.js";import{z as $e,B as Ce,K as ne,T as ie,_ as K,ag as W,h as q,V as Me,N as J,P as Q,a9 as ze,a8 as Se,ah as Pe,Y as Le,U as Ie,Z as Be,X as H,O as Ae,aa as Ee,c as p,p as Oe,ae as V,s as De,C as Ve,A as ee,af as Re}from"./ProyectosData-Ctxvkclm.js";import{e as He,f as ae,b as Te,d as qe,c as Ue,u as Ge,a as We,B as Ke}from"./bath-_yqK3MR6.js";let _=typeof document<"u"&&window.visualViewport;function Ze(){let s=ye(),[l,d]=r.useState(()=>s?{width:0,height:0}:te());return r.useEffect(()=>{let c=()=>{d(n=>{let m=te();return m.width===n.width&&m.height===n.height?n:m})};return _?_.addEventListener("resize",c):window.addEventListener("resize",c),()=>{_?_.removeEventListener("resize",c):window.removeEventListener("resize",c)}},[]),l}function te(){return{width:_&&(_==null?void 0:_.width)||window.innerWidth,height:_&&(_==null?void 0:_.height)||window.innerHeight}}var oe=$e({slots:{wrapper:["flex","w-screen","h-[100dvh]","fixed","inset-0","z-50","overflow-x-auto","justify-center","h-[--visual-viewport-height]"],base:["flex","flex-col","relative","bg-white","z-50","w-full","box-border","bg-content1","outline-none","mx-1","my-1","sm:mx-6","sm:my-16"],backdrop:"z-50",header:"flex py-4 px-6 flex-initial text-large font-semibold",body:"flex flex-1 flex-col gap-3 px-6 py-2",footer:"flex flex-row gap-2 px-6 py-4 justify-end",closeButton:["absolute","appearance-none","outline-none","select-none","top-1","end-1","p-2","text-foreground-500","rounded-full","hover:bg-default-100","active:bg-default-200","tap-highlight-transparent",...Ce]},variants:{size:{xs:{base:"max-w-xs"},sm:{base:"max-w-sm"},md:{base:"max-w-md"},lg:{base:"max-w-lg"},xl:{base:"max-w-xl"},"2xl":{base:"max-w-2xl"},"3xl":{base:"max-w-3xl"},"4xl":{base:"max-w-4xl"},"5xl":{base:"max-w-5xl"},full:{base:"my-0 mx-0 sm:mx-0 sm:my-0 max-w-full h-[100dvh] min-h-[100dvh] !rounded-none"}},radius:{none:{base:"rounded-none"},sm:{base:"rounded-small"},md:{base:"rounded-medium"},lg:{base:"rounded-large"}},placement:{auto:{wrapper:"items-end sm:items-center"},center:{wrapper:"items-center sm:items-center"},top:{wrapper:"items-start sm:items-start"},"top-center":{wrapper:"items-start sm:items-center"},bottom:{wrapper:"items-end sm:items-end"},"bottom-center":{wrapper:"items-end sm:items-center"}},shadow:{none:{base:"shadow-none"},sm:{base:"shadow-small"},md:{base:"shadow-medium"},lg:{base:"shadow-large"}},backdrop:{transparent:{backdrop:"hidden"},opaque:{backdrop:"bg-overlay/50 backdrop-opacity-disabled"},blur:{backdrop:"backdrop-blur-md backdrop-saturate-150 bg-overlay/30"}},scrollBehavior:{normal:{base:"overflow-y-hidden"},inside:{base:"max-h-[calc(100%_-_8rem)]",body:"overflow-y-auto"},outside:{wrapper:"items-start sm:items-start overflow-y-auto",base:"my-16"}},disableAnimation:{false:{wrapper:["[--scale-enter:100%]","[--scale-exit:100%]","[--slide-enter:0px]","[--slide-exit:80px]","sm:[--scale-enter:100%]","sm:[--scale-exit:103%]","sm:[--slide-enter:0px]","sm:[--slide-exit:0px]"]}}},defaultVariants:{size:"md",radius:"lg",shadow:"sm",placement:"auto",backdrop:"opaque",scrollBehavior:"normal"},compoundVariants:[{backdrop:["opaque","blur"],class:{backdrop:"w-screen h-screen fixed inset-0"}}]}),Ye=s=>{const{isSelected:l,isIndeterminate:d,disableAnimation:c,...n}=s;return e.jsx("svg",{"aria-hidden":"true",className:"fill-current",fill:"none",focusable:"false",height:"1em",role:"presentation",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,viewBox:"0 0 24 24",width:"1em",...n,children:e.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})},[Xe,de]=ke({name:"ModalContext",errorMessage:"useModalContext: `context` is undefined. Seems you forgot to wrap all popover components within `<Modal />`"}),le=ne((s,l)=>{const{as:d,children:c,className:n,...m}=s,{slots:v,classNames:u,bodyId:g,setBodyMounted:x}=de(),h=ie(l),y=d||"div";return r.useEffect(()=>(x(!0),()=>x(!1)),[x]),e.jsx(y,{ref:h,className:v.body({class:K(u==null?void 0:u.body,n)}),id:g,...m,children:c})});le.displayName="HeroUI.ModalBody";var Je=le,Qe={enter:{scale:"var(--scale-enter)",y:"var(--slide-enter)",opacity:1,willChange:"auto",transition:{scale:{duration:.4,ease:W.ease},opacity:{duration:.4,ease:W.ease},y:{type:"spring",bounce:0,duration:.6}}},exit:{scale:"var(--scale-exit)",y:"var(--slide-exit)",opacity:0,willChange:"transform",transition:{duration:.3,ease:W.ease}}},re=()=>we(()=>import("./index-Bbu-Ar2B.js"),__vite__mapDeps([0,1,2,3,4])).then(s=>s.default),ce=s=>{const{as:l,children:d,role:c="dialog",...n}=s,{Component:m,domRef:v,slots:u,classNames:g,motionProps:x,backdrop:h,closeButton:y,hideCloseButton:A,disableAnimation:k,getDialogProps:C,getBackdropProps:a,getCloseButtonProps:i,onClose:w}=de(),M=l||m||"div",E=Ze(),{dialogProps:z}=He({role:c},v),j=r.isValidElement(y)?r.cloneElement(y,i()):e.jsx("button",{...i(),children:e.jsx(Ye,{})}),N=r.useCallback(F=>{F.key==="Tab"&&F.nativeEvent.isComposing&&(F.stopPropagation(),F.preventDefault())},[]),S=C(q(z,n)),b=e.jsxs(M,{...S,onKeyDown:Me(S.onKeyDown,N),children:[e.jsx(ae,{onDismiss:w}),!A&&j,typeof d=="function"?d(w):d,e.jsx(ae,{onDismiss:w})]}),I=r.useMemo(()=>h==="transparent"?null:k?e.jsx("div",{...a()}):e.jsx(J,{features:re,children:e.jsx(Q.div,{animate:"enter",exit:"exit",initial:"exit",variants:ze.fade,...a()})}),[h,k,a]),P={"--visual-viewport-height":E.height+"px"},O=k?e.jsx("div",{className:u.wrapper({class:g==null?void 0:g.wrapper}),"data-slot":"wrapper",style:P,children:b}):e.jsx(J,{features:re,children:e.jsx(Q.div,{animate:"enter",className:u.wrapper({class:g==null?void 0:g.wrapper}),"data-slot":"wrapper",exit:"exit",initial:"exit",variants:Qe,...x,style:P,children:b})});return e.jsxs("div",{tabIndex:-1,children:[I,O]})};ce.displayName="HeroUI.ModalContent";var ea=ce;function aa(s={shouldBlockScroll:!0},l,d){let{overlayProps:c,underlayProps:n}=Te({...s,isOpen:l.isOpen,onClose:l.close},d);return Se({isDisabled:!l.isOpen||!s.shouldBlockScroll}),Pe(),r.useEffect(()=>{if(l.isOpen&&d.current)return qe([d.current])},[l.isOpen,d]),{modalProps:q(c),underlayProps:n}}function ta(s){var l,d,c;const n=je(),[m,v]=Le(s,oe.variantKeys),{ref:u,as:g,className:x,classNames:h,isOpen:y,defaultOpen:A,onOpenChange:k,motionProps:C,closeButton:a,isDismissable:i=!0,hideCloseButton:w=!1,shouldBlockScroll:M=!0,portalContainer:E,isKeyboardDismissDisabled:z=!1,onClose:j,...N}=m,S=g||"section",b=ie(u),I=r.useRef(null),[P,O]=r.useState(!1),[F,R]=r.useState(!1),B=(d=(l=s.disableAnimation)!=null?l:n==null?void 0:n.disableAnimation)!=null?d:!1,t=r.useId(),o=r.useId(),f=r.useId(),$=Ue({isOpen:y,defaultOpen:A,onOpenChange:L=>{k==null||k(L),L||j==null||j()}}),{modalProps:U,underlayProps:Y}=aa({isDismissable:i,shouldBlockScroll:M,isKeyboardDismissDisabled:z},$,b),{buttonProps:he}=Ge({onPress:$.close},I),{isFocusVisible:ue,focusProps:be}=Ie(),ge=K(h==null?void 0:h.base,x),D=r.useMemo(()=>oe({...v,disableAnimation:B}),[Be(v),B]),_e=(L={},ve=null)=>{var X;return{ref:We(ve,b),...q(U,N,L),className:D.base({class:K(ge,L.className)}),id:t,"data-open":H($.isOpen),"data-dismissable":H(i),"aria-modal":H(!0),"data-placement":(X=s==null?void 0:s.placement)!=null?X:"right","aria-labelledby":P?o:void 0,"aria-describedby":F?f:void 0}},xe=r.useCallback((L={})=>({className:D.backdrop({class:h==null?void 0:h.backdrop}),onClick:()=>$.close(),...Y,...L}),[D,h,Y]),fe=()=>({role:"button",tabIndex:0,"aria-label":"Close","data-focus-visible":H(ue),className:D.closeButton({class:h==null?void 0:h.closeButton}),...q(he,be)});return{Component:S,slots:D,domRef:b,headerId:o,bodyId:f,motionProps:C,classNames:h,isDismissable:i,closeButton:a,hideCloseButton:w,portalContainer:E,shouldBlockScroll:M,backdrop:(c=s.backdrop)!=null?c:"opaque",isOpen:$.isOpen,onClose:$.close,disableAnimation:B,setBodyMounted:R,setHeaderMounted:O,getDialogProps:_e,getBackdropProps:xe,getCloseButtonProps:fe}}var pe=ne((s,l)=>{const{children:d,...c}=s,n=ta({...c,ref:l}),m=e.jsx(Ee,{portalContainer:n.portalContainer,children:d});return e.jsx(Xe,{value:n,children:n.disableAnimation&&n.isOpen?m:e.jsx(Ae,{children:n.isOpen?m:null})})});pe.displayName="HeroUI.Modal";var oa=pe;/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ra=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]],sa=p("bed-double",ra);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const na=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],me=p("car",na);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ia=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],Z=p("check",ia);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const da=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],se=p("chevron-left",da);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const la=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],T=p("chevron-right",la);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ca=[["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"u0tga0"}],["path",{d:"m4 8 16-4",key:"16g0ng"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8",key:"12cejc"}]],pa=p("cooking-pot",ca);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ma=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],ha=p("flame",ma);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ua=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],ba=p("maximize",ua);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ga=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]],_a=p("puzzle",ga);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xa=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],fa=p("share-2",xa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const va=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],ya=p("shield-check",va);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ka=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],wa=p("snowflake",ka);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]],Na=p("sofa",ja);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],$a=p("sun",Fa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]],Ma=p("tree-pine",Ca);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const za=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Sa=p("trophy",za);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],La=p("waves",Pa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ia=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],Ba=p("wifi",Ia);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Aa=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Ea=p("x",Aa),Oa="18299627481",Da=[[/piscina/i,La],[/juego/i,_a],[/wifi/i,Ba],[/aire/i,wa],[/cocina/i,pa],[/terraza/i,$a],[/seguridad/i,ya],[/jard[ií]n/i,Ma],[/cancha/i,Sa],[/bbq/i,ha],[/marquesina|garaje/i,me],[/sala|comedor/i,Na]],Va=s=>{var l;return((l=Da.find(([d])=>d.test(s)))==null?void 0:l[1])??Z},Ra=4,Ga=()=>{var R,B;const[s,l]=r.useState(0),[d,c]=r.useState(!1),[n,m]=r.useState(0),[v,u]=r.useState(!1),[g,x]=r.useState(!1),{state:h}=Ne(),{id:y}=Fe(),A=r.useMemo(()=>{const t=Oe.find(U=>String(U.id)===y);if(!t)return{};const{imagenPrincipal:o,imagenesInteriores:f,...$}=t;return{imagenPrincipal:o,imagenesInteriores:f,caracteristicas:$}},[y]),{imagenPrincipal:k,imagenesInteriores:C=[],caracteristicas:a}=h||A,i=r.useMemo(()=>[k,...C].filter(Boolean),[k,C]),w=r.useCallback(t=>{if(typeof t=="string"){if(t.toLowerCase().includes("por m²")){const f=Number.parseFloat(t.replace(/[^\d.-]/g,""));if(!isNaN(f))return`US$ ${f.toLocaleString("en-US")} x m²`}if(t.includes("US$"))return t;const o=Number.parseFloat(t.replace(/[^\d.-]/g,""));return isNaN(o)?t:`US$ ${o.toLocaleString("en-US")}`}return typeof t=="number"?`US$ ${t.toLocaleString("en-US")}`:"Precio no disponible"},[]),M=r.useCallback(t=>l(o=>(o+t+i.length)%i.length),[i.length]),E=r.useCallback(async()=>{const t={title:(a==null?void 0:a.nombre)||"Propiedad Exclusiva",text:`Mira esta increíble propiedad: ${a==null?void 0:a.nombre} - ${w(a==null?void 0:a.precio)}`,url:window.location.href};try{navigator.share&&navigator.canShare&&navigator.canShare(t)?await navigator.share(t):await navigator.clipboard.writeText(window.location.href)}catch{const o=document.createElement("textarea");o.value=window.location.href,document.body.appendChild(o),o.select(),document.execCommand("copy"),document.body.removeChild(o)}x(!0),setTimeout(()=>x(!1),2e3)},[a,w]),z=r.useCallback(t=>{m(t),u(!1),c(!0),document.body.style.overflow="hidden"},[]),j=r.useCallback(()=>{c(!1),document.body.style.overflow="unset"},[]),N=r.useCallback(t=>{u(!1),m(o=>(o+t+i.length)%i.length)},[i.length]);r.useEffect(()=>{d&&[1,-1].forEach(t=>{const o=i[(n+t+i.length)%i.length];o&&(new window.Image().src=V(o,"full"))})},[d,n,i]),r.useEffect(()=>{if(!d)return;const t=o=>{o.key==="ArrowLeft"&&N(-1),o.key==="ArrowRight"&&N(1),o.key==="Escape"&&j()};return window.addEventListener("keydown",t),()=>window.removeEventListener("keydown",t)},[d,N,j]);const S=C.slice(0,Ra),b=(a==null?void 0:a.nombre)??"Proyecto",I=i[s],P=V(I,"full"),O=De(I),F=[{icon:sa,value:a==null?void 0:a.habitaciones,label:"Habitaciones"},{icon:Ke,value:a==null?void 0:a.banos,label:"Baños"},{icon:me,value:a==null?void 0:a.garaje,label:"Garajes"},{icon:ba,value:(R=a==null?void 0:a.area)==null?void 0:R.trim(),label:"Área total"}];return e.jsxs(Ve,{children:[e.jsx("style",{children:Ha}),e.jsxs("div",{className:"pd",children:[a?e.jsxs("div",{className:"pd__grid",children:[e.jsxs("section",{className:"pd__gallery","aria-label":"Galería de imágenes",children:[e.jsxs("div",{className:"pd__main",children:[e.jsx("button",{type:"button",className:"pd__main-btn",onClick:()=>z(s),"aria-label":`Ampliar imagen ${s+1} de ${i.length}`,children:e.jsx("img",{src:P,srcSet:O,sizes:"(max-width: 1023px) 100vw, 56vw",alt:s===0?`Fachada de ${b}`:`${b}, imagen ${s+1}`,className:"pd__main-img",fetchPriority:"high"},P)}),e.jsxs("span",{className:"pd__counter","aria-hidden":"true",children:[s+1," / ",i.length]}),i.length>1&&e.jsxs("div",{className:"pd__arrows",children:[e.jsx("button",{type:"button",className:"pd__arrow",onClick:()=>M(-1),"aria-label":"Imagen anterior",children:e.jsx(se,{"aria-hidden":"true"})}),e.jsx("button",{type:"button",className:"pd__arrow pd__arrow--light",onClick:()=>M(1),"aria-label":"Imagen siguiente",children:e.jsx(T,{"aria-hidden":"true"})})]})]}),S.length>0&&e.jsx("ul",{className:"pd__tiles",children:S.map((t,o)=>e.jsx("li",{children:e.jsx("button",{type:"button",className:"pd__tile",onClick:()=>z(o+1),"aria-label":`Ampliar imagen ${o+2} de ${i.length}`,children:e.jsx("img",{src:V(t,"thumb"),alt:"",loading:"lazy",decoding:"async"})})},t))}),e.jsxs("div",{className:"pd__gallery-foot",children:[e.jsx("span",{children:"Galería de imágenes"}),e.jsxs("button",{type:"button",className:"pd__more",onClick:()=>z(0),children:["Ver todas las fotos ",e.jsx(ee,{"aria-hidden":"true"})]})]})]}),e.jsxs("div",{className:"pd__info",children:[e.jsxs("nav",{className:"pd__crumbs","aria-label":"Ruta de navegación",children:[e.jsx(G,{to:"/",children:"Inicio"}),e.jsx(T,{"aria-hidden":"true"}),e.jsx(G,{to:"/#proyectos",children:"Proyectos"}),e.jsx(T,{"aria-hidden":"true"}),e.jsx("span",{"aria-current":"page",children:b})]}),e.jsx("h1",{className:"pd__title",children:b}),e.jsxs("div",{className:"pd__chips",children:[a.tipo&&e.jsx("span",{className:"pd__chip",children:a.tipo}),a.estado&&e.jsx("span",{className:"pd__chip pd__chip--estado",children:a.estado.replace("-"," · ")})]}),e.jsxs("p",{className:"pd__location",children:[e.jsx(Re,{"aria-hidden":"true"}),a.ubicacion]}),e.jsx("p",{className:"pd__price",children:w(a.precio)}),e.jsx("ul",{className:"pd__specs",children:F.map(({icon:t,value:o,label:f})=>e.jsxs("li",{className:"pd__spec",children:[e.jsx(t,{"aria-hidden":"true",className:"pd__spec-icon",strokeWidth:1.5}),e.jsxs("span",{children:[e.jsx("strong",{children:o}),e.jsx("span",{className:"pd__spec-label",children:f})]})]},f))}),e.jsx("h2",{className:"pd__h2",children:"Descripción"}),e.jsx("p",{className:"pd__desc",children:a.descripcion}),((B=a.amenidades)==null?void 0:B.length)>0&&e.jsxs(e.Fragment,{children:[e.jsx("h2",{className:"pd__h2",children:"Amenidades"}),e.jsx("ul",{className:"pd__amenities",children:a.amenidades.map(t=>{const o=Va(t);return e.jsxs("li",{className:"pd__amenity",children:[e.jsx(o,{"aria-hidden":"true",strokeWidth:1.6}),t]},t)})})]}),e.jsxs("div",{className:"pd__actions",children:[e.jsxs("a",{className:"pd__btn pd__btn--primary",href:`https://wa.me/${Oa}?text=${encodeURIComponent(`Hola, estoy interesado en la propiedad ${b}`)}`,target:"_blank",rel:"noopener noreferrer",children:[e.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"pd__btn-icon",children:e.jsx("path",{fill:"currentColor",d:"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"})}),"Contactar por WhatsApp"]}),e.jsxs("button",{type:"button",className:"pd__btn pd__btn--secondary",onClick:E,children:[g?e.jsx(Z,{"aria-hidden":"true",className:"pd__btn-icon"}):e.jsx(fa,{"aria-hidden":"true",className:"pd__btn-icon"}),g?"Enlace copiado":"Compartir propiedad"]})]})]})]}):e.jsxs("div",{className:"pd__empty",children:[e.jsx("h1",{className:"pd__title",children:"Proyecto no encontrado"}),e.jsxs(G,{to:"/proyectos/all",className:"pd__more",children:["Ver todos los proyectos ",e.jsx(ee,{"aria-hidden":"true"})]})]}),e.jsx("div",{className:"pd__toast",role:"status","aria-live":"polite",children:g&&e.jsxs(e.Fragment,{children:[e.jsx(Z,{"aria-hidden":"true"})," ¡Enlace copiado al portapapeles!"]})})]}),e.jsx(oa,{isOpen:d,onClose:j,size:"full",hideCloseButton:!0,classNames:{base:"bg-black/95",backdrop:"bg-black/80"},children:e.jsx(ea,{children:e.jsxs(Je,{className:"p-0 flex items-center justify-center relative",children:[e.jsx("button",{type:"button",className:"pd-lb__close",onClick:j,"aria-label":"Cerrar galería",children:e.jsx(Ea,{"aria-hidden":"true"})}),e.jsxs("div",{className:"pd-lb__count",children:[n+1," / ",i.length]}),e.jsxs("div",{className:"pd-lb__stage",children:[!v&&e.jsx("div",{className:"pd-lb__spinner","aria-label":"Cargando imagen"}),e.jsx("img",{src:V(i[n],"full"),alt:`${b}, imagen ${n+1} de ${i.length}`,className:`pd-lb__img${v?" is-loaded":""}`,onLoad:()=>u(!0),onError:()=>u(!0)},i[n])]}),i.length>1&&e.jsxs(e.Fragment,{children:[e.jsx("button",{type:"button",className:"pd-lb__nav pd-lb__nav--prev",onClick:()=>N(-1),"aria-label":"Imagen anterior",children:e.jsx(se,{"aria-hidden":"true"})}),e.jsx("button",{type:"button",className:"pd-lb__nav pd-lb__nav--next",onClick:()=>N(1),"aria-label":"Imagen siguiente",children:e.jsx(T,{"aria-hidden":"true"})})]}),e.jsx("div",{className:"pd-lb__thumbs",children:i.map((t,o)=>e.jsx("button",{type:"button",onClick:()=>{u(!1),m(o)},className:`pd-lb__thumb${o===n?" is-active":""}`,"aria-label":`Ver imagen ${o+1}`,"aria-current":o===n?"true":void 0,children:e.jsx("img",{src:V(t,"thumb"),alt:"",loading:"lazy",decoding:"async"})},t))})]})})})]})},Ha=`
.pd {
  --pd-red: #D0101B;
  --pd-red-deep: #A90C14;
  --pd-red-soft: #FCE8E9;
  --pd-ink: #0E0E10;
  --pd-text: #4B4F57;
  --pd-muted: #8A8F98;
  --pd-line: rgba(14, 14, 16, 0.1);
  --pd-tint: #F5F5F6;
  --pd-serif: 'Playfair Display', Georgia, 'Times New Roman', serif;
  position: relative;
  min-height: 100vh;
  padding: calc(var(--nav-h, 76px) + clamp(1.5rem, 3vw, 2.5rem)) clamp(1rem, 3vw, 2.5rem) clamp(3rem, 6vw, 5rem);
  background: #FFFFFF;
  color: var(--pd-ink);
  font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
}

.pd__grid {
  display: grid;
  grid-template-columns: minmax(0, 1.3fr) minmax(0, 1fr);
  gap: clamp(1.5rem, 3.5vw, 3.5rem);
  max-width: 1320px;
  margin: 0 auto;
  align-items: start;
}

/* ===== GALLERY ===== */
.pd__gallery {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.pd__main {
  position: relative;
  aspect-ratio: 4 / 3;
  overflow: hidden;
  border-radius: 6px;
  background: var(--pd-tint);
}

.pd__main-btn {
  display: block;
  width: 100%;
  height: 100%;
  padding: 0;
  border: 0;
  background: none;
  cursor: zoom-in;
}

.pd__main-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.pd__counter {
  position: absolute;
  left: 1rem;
  bottom: 1rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  background: rgba(14, 14, 16, 0.55);
  color: #FFFFFF;
  font-size: 0.75rem;
  font-weight: 600;
  pointer-events: none;
}

.pd__arrows {
  position: absolute;
  right: 1rem;
  bottom: 1rem;
  display: flex;
  gap: 0.5rem;
}

.pd__arrow {
  display: grid;
  place-items: center;
  width: 40px;
  height: 40px;
  border: 0;
  border-radius: 50%;
  background: rgba(14, 14, 16, 0.55);
  color: #FFFFFF;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.pd__arrow--light {
  background: #FFFFFF;
  color: var(--pd-ink);
}

.pd__arrow:hover {
  background: var(--pd-red);
  color: #FFFFFF;
}

.pd__arrow svg {
  width: 20px;
  height: 20px;
}

.pd__tiles {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.pd__tile {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 10;
  padding: 0;
  border: 0;
  border-radius: 6px;
  overflow: hidden;
  background: var(--pd-tint);
  cursor: zoom-in;
}

.pd__tile img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.pd__tile:hover img {
  transform: scale(1.04);
}

.pd__gallery-foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  padding-top: 0.5rem;
  color: var(--pd-text);
  font-family: var(--pd-serif);
  font-size: 0.95rem;
}

.pd__more {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0;
  border: 0;
  background: none;
  color: var(--pd-red);
  font-family: var(--pd-serif);
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.pd__more svg {
  width: 16px;
  height: 16px;
}

/* ===== INFO ===== */
.pd__info {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.pd__crumbs {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem;
  margin-bottom: 1rem;
  color: var(--pd-muted);
  font-size: 0.75rem;
  font-weight: 500;
}

.pd__crumbs a {
  color: inherit;
  text-decoration: none;
}

.pd__crumbs a:hover {
  color: var(--pd-red);
}

.pd__crumbs svg {
  width: 12px;
  height: 12px;
}

.pd__crumbs [aria-current] {
  color: var(--pd-ink);
}

.pd__title {
  margin: 0 0 1rem;
  font-family: var(--pd-serif);
  font-size: clamp(2.2rem, 3.8vw, 3.4rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.01em;
  color: var(--pd-ink);
}

.pd__chips {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-bottom: 1.1rem;
}

.pd__chip {
  padding: 0.35rem 0.9rem;
  border-radius: 999px;
  background: var(--pd-tint);
  color: var(--pd-ink);
  font-family: var(--pd-serif);
  font-size: 0.82rem;
  font-weight: 600;
}

.pd__chip--estado {
  background: var(--pd-red-soft);
  color: var(--pd-red-deep);
}

.pd__location {
  display: flex;
  align-items: flex-start;
  gap: 0.5rem;
  margin: 0 0 1.25rem;
  color: var(--pd-text);
  font-family: var(--pd-serif);
  font-size: 0.98rem;
  line-height: 1.5;
}

.pd__location svg {
  flex-shrink: 0;
  width: 18px;
  height: 18px;
  margin-top: 0.15rem;
  color: var(--pd-ink);
}

.pd__price {
  margin: 0 0 1.5rem;
  font-family: var(--pd-serif);
  font-size: clamp(2rem, 3.2vw, 2.8rem);
  font-weight: 600;
  line-height: 1;
  color: var(--pd-red);
}

.pd__specs {
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 0.75rem;
}

.pd__spec {
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 1rem 1.15rem;
  border-radius: 6px;
  background: var(--pd-tint);
}

.pd__spec-icon {
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  color: var(--pd-ink);
}

.pd__spec strong {
  display: block;
  font-family: var(--pd-serif);
  font-size: 1.2rem;
  font-weight: 700;
  line-height: 1.2;
}

.pd__spec-label {
  display: block;
  color: var(--pd-text);
  font-family: var(--pd-serif);
  font-size: 0.85rem;
}

.pd__h2 {
  margin: 0 0 1rem;
  padding-bottom: 0.6rem;
  font-family: var(--pd-serif);
  font-size: 1.5rem;
  font-weight: 700;
  color: var(--pd-ink);
  background: linear-gradient(var(--pd-red), var(--pd-red)) left bottom / 40px 2px no-repeat;
}

.pd__desc {
  margin: 0 0 2rem;
  color: var(--pd-text);
  font-family: var(--pd-serif);
  font-size: 1rem;
  line-height: 1.75;
}

.pd__amenities {
  list-style: none;
  margin: 0 0 2rem;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
}

.pd__amenity {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 0.9rem;
  border: 1px solid var(--pd-line);
  border-radius: 6px;
  color: var(--pd-ink);
  font-family: var(--pd-serif);
  font-size: 0.85rem;
}

.pd__amenity svg {
  width: 16px;
  height: 16px;
  color: var(--pd-ink);
}

.pd__actions {
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 0.75rem;
  width: 100%;
}

.pd__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.6rem;
  min-height: 54px;
  padding: 0 1.25rem;
  border-radius: 6px;
  font: inherit;
  font-family: var(--pd-serif);
  font-size: 0.98rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
}

.pd__btn-icon {
  width: 20px;
  height: 20px;
  flex-shrink: 0;
}

.pd__btn--primary {
  border: 1px solid var(--pd-red);
  background: var(--pd-red);
  color: #FFFFFF;
  box-shadow: 0 10px 22px rgba(208, 16, 27, 0.2);
}

.pd__btn--primary:hover {
  background: var(--pd-red-deep);
  border-color: var(--pd-red-deep);
}

.pd__btn--secondary {
  border: 1px solid var(--pd-ink);
  background: #FFFFFF;
  color: var(--pd-ink);
}

.pd__btn--secondary:hover {
  background: var(--pd-ink);
  color: #FFFFFF;
}

.pd__main-btn:focus-visible,
.pd__tile:focus-visible,
.pd__arrow:focus-visible,
.pd__more:focus-visible,
.pd__btn:focus-visible,
.pd__crumbs a:focus-visible {
  outline: 2px solid var(--pd-red);
  outline-offset: 3px;
}

.pd__empty {
  max-width: 640px;
  margin: 4rem auto;
  text-align: center;
}

.pd__toast {
  position: fixed;
  top: calc(var(--nav-h, 76px) + 1rem);
  right: 1rem;
  z-index: 60;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #FFFFFF;
  font-size: 0.9rem;
  font-weight: 600;
}

.pd__toast:not(:empty) {
  padding: 0.75rem 1.25rem;
  border-radius: 6px;
  background: var(--pd-ink);
}

.pd__toast svg {
  width: 18px;
  height: 18px;
  color: #4ADE80;
}

/* ===== LIGHTBOX ===== */
.pd-lb__close,
.pd-lb__nav {
  position: absolute;
  z-index: 50;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  color: #FFFFFF;
  cursor: pointer;
}

.pd-lb__close {
  top: 1rem;
  right: 1rem;
}

.pd-lb__nav {
  top: 50%;
  transform: translateY(-50%);
}

.pd-lb__nav--prev {
  left: 1rem;
}

.pd-lb__nav--next {
  right: 1rem;
}

.pd-lb__close:hover,
.pd-lb__nav:hover {
  background: var(--pd-red, #D0101B);
}

.pd-lb__close svg,
.pd-lb__nav svg {
  width: 24px;
  height: 24px;
}

.pd-lb__count {
  position: absolute;
  top: 1.25rem;
  left: 1rem;
  z-index: 50;
  padding: 0.4rem 0.9rem;
  border-radius: 999px;
  background: rgba(0, 0, 0, 0.7);
  color: #FFFFFF;
  font-size: 0.85rem;
  font-weight: 600;
}

/* Fixed to the viewport so the photo, arrows and thumbnail strip always fit on screen */
.pd-lb__stage {
  position: relative;
  display: grid;
  place-items: center;
  width: 100vw;
  height: 100dvh;
  padding: 4.5rem 5rem 6.5rem;
}

.pd-lb__img {
  max-width: 100%;
  max-height: calc(100dvh - 11rem);
  object-fit: contain;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.pd-lb__img.is-loaded {
  opacity: 1;
}

.pd-lb__spinner {
  position: absolute;
  width: 32px;
  height: 32px;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-top-color: #FFFFFF;
  border-radius: 50%;
  animation: pd-spin 0.8s linear infinite;
}

@keyframes pd-spin {
  to { transform: rotate(360deg); }
}

.pd-lb__thumbs {
  position: fixed;
  left: 50%;
  bottom: 1rem;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  max-width: 92vw;
  overflow-x: auto;
  padding: 0.25rem;
}

.pd-lb__thumb {
  flex-shrink: 0;
  width: 64px;
  height: 46px;
  padding: 0;
  border: 2px solid rgba(255, 255, 255, 0.3);
  border-radius: 4px;
  overflow: hidden;
  background: #222;
  opacity: 0.7;
  cursor: pointer;
}

.pd-lb__thumb.is-active {
  border-color: #FFFFFF;
  opacity: 1;
}

.pd-lb__thumb img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

@media (prefers-reduced-motion: reduce) {
  .pd__tile img,
  .pd__arrow,
  .pd__btn,
  .pd-lb__img {
    transition: none;
  }

  .pd__tile:hover img {
    transform: none;
  }
}

/* ===== TABLET & MOBILE ===== */
@media (max-width: 1023px) {
  .pd__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 600px) {
  .pd__tiles {
    gap: 0.5rem;
  }

  .pd__gallery {
    gap: 0.5rem;
  }

  .pd__specs {
    gap: 0.5rem;
  }

  .pd__spec {
    gap: 0.75rem;
    padding: 0.85rem;
  }

  .pd__actions {
    grid-template-columns: 1fr;
  }

  .pd-lb__stage {
    padding: 4rem 0.5rem 6rem;
  }

  .pd-lb__nav {
    width: 40px;
    height: 40px;
  }
}
`;export{Ga as default};
