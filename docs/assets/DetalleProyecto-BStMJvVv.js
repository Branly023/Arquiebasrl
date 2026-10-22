const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-C_GuSUWA.js","assets/ProyectosData-Bvy-TXW3.js","assets/index-OyY7qxEI.js","assets/index-Ze04Dsej.css"])))=>i.map(i=>d[i]);
import{$ as vt,r as c,a as _t,R as Q,j as r,c as yt,_ as $t,b as wt,d as kt,e as jt,L as J}from"./index-OyY7qxEI.js";import{$ as Ft,a as se,b as Ct,d as _e,e as Nt,g as A,t as Pt,h as Mt,i as Et,j as St,k as ye,l as Lt,m as It,n as ne,o as $e,q as we,u as ke,r as ee,T as X,v as Dt,L as ie,w as oe,x as Ot,y as zt,z as At,B as Bt,D as Rt,E as G,F as Tt,G as Ht,c as v,p as Vt,f as W,s as Wt,C as qt,A as de,M as Ut}from"./ProyectosData-Bvy-TXW3.js";const Gt=Symbol.for("react-aria.i18n.locale"),Kt=Symbol.for("react-aria.i18n.strings");let T;class Z{getStringForLocale(e,t){let s=this.getStringsForLocale(t)[e];if(!s)throw new Error(`Could not find intl message ${e} in ${t} locale`);return s}getStringsForLocale(e){let t=this.strings[e];return t||(t=Zt(e,this.strings,this.defaultLocale),this.strings[e]=t),t}static getGlobalDictionaryForPackage(e){if(typeof window>"u")return null;let t=window[Gt];if(T===void 0){let s=window[Kt];if(!s)return null;T={};for(let i in s)T[i]=new Z({[t]:s[i]},t)}let n=T==null?void 0:T[e];if(!n)throw new Error(`Strings for package "${e}" were not included by LocalizedStringProvider. Please add it to the list passed to createLocalizedStringDictionary.`);return n}constructor(e,t="en-US"){this.strings=Object.fromEntries(Object.entries(e).filter(([,n])=>n)),this.defaultLocale=t}}function Zt(a,e,t="en-US"){if(e[a])return e[a];let n=Yt(a);if(e[n])return e[n];for(let s in e)if(s.startsWith(n+"-"))return e[s];return e[t]}function Yt(a){return Intl.Locale?new Intl.Locale(a).language:a.split("-")[0]}const le=new Map,ce=new Map;class Jt{format(e,t){let n=this.strings.getStringForLocale(e,this.locale);return typeof n=="function"?n(t,this):n}plural(e,t,n="cardinal"){let s=t["="+e];if(s)return typeof s=="function"?s():s;let i=this.locale+":"+n,g=le.get(i);g||(g=new Intl.PluralRules(this.locale,{type:n}),le.set(i,g));let f=g.select(e);return s=t[f]||t.other,typeof s=="function"?s():s}number(e){let t=ce.get(this.locale);return t||(t=new Intl.NumberFormat(this.locale),ce.set(this.locale,t)),t.format(e)}select(e,t){let n=e[t]||e.other;return typeof n=="function"?n():n}constructor(e,t){this.locale=e,this.strings=t}}const pe=new WeakMap;function Xt(a){let e=pe.get(a);return e||(e=new Z(a),pe.set(a,e)),e}function Qt(a,e){return e&&Z.getGlobalDictionaryForPackage(e)||Xt(a)}function ea(a,e){let{locale:t}=vt(),n=Qt(a,e);return c.useMemo(()=>new Jt(t,n),[t,n])}function ta(...a){return a.length===1&&a[0]?a[0]:e=>{let t=!1;const n=a.map(s=>{const i=ue(s,e);return t||(t=typeof i=="function"),i});if(t)return()=>{n.forEach((s,i)=>{typeof s=="function"?s():ue(a[i],null)})}}}function ue(a,e){if(typeof a=="function")return a(e);a!=null&&(a.current=e)}function aa(a,e){let{id:t,"aria-label":n,"aria-labelledby":s}=a;return t=Ft(t),s&&n?s=[...new Set([t,...s.trim().split(/\s+/)])].join(" "):s&&(s=s.trim().split(/\s+/).join(" ")),!n&&!s&&e&&(n=e),{id:t,"aria-label":n,"aria-labelledby":s}}let k=typeof document<"u"&&window.visualViewport;function ra(){let a=_t(),[e,t]=c.useState(()=>a?{width:0,height:0}:me());return c.useEffect(()=>{let n=()=>{t(s=>{let i=me();return i.width===s.width&&i.height===s.height?s:i})};return k?k.addEventListener("resize",n):window.addEventListener("resize",n),()=>{k?k.removeEventListener("resize",n):window.removeEventListener("resize",n)}},[]),e}function me(){return{width:k&&(k==null?void 0:k.width)||window.innerWidth,height:k&&(k==null?void 0:k.height)||window.innerHeight}}function sa(a){let{ref:e,onInteractOutside:t,isDisabled:n,onInteractOutsideStart:s}=a,i=c.useRef({isPointerDown:!1,ignoreEmulatedMouseEvents:!1}),g=se(d=>{t&&fe(d,e)&&(s&&s(d),i.current.isPointerDown=!0)}),f=se(d=>{t&&t(d)});c.useEffect(()=>{let d=i.current;if(n)return;const h=e.current,o=Ct(h);if(typeof PointerEvent<"u"){let _=x=>{d.isPointerDown&&fe(x,e)&&f(x),d.isPointerDown=!1};return o.addEventListener("pointerdown",g,!0),o.addEventListener("pointerup",_,!0),()=>{o.removeEventListener("pointerdown",g,!0),o.removeEventListener("pointerup",_,!0)}}},[e,n,g,f])}function fe(a,e){if(a.button>0)return!1;if(a.target){const t=a.target.ownerDocument;if(!t||!t.documentElement.contains(a.target)||a.target.closest("[data-react-aria-top-layer]"))return!1}return e.current?!a.composedPath().includes(e.current):!1}const C=[];function na(a,e){let{onClose:t,shouldCloseOnBlur:n,isOpen:s,isDismissable:i=!1,isKeyboardDismissDisabled:g=!1,shouldCloseOnInteractOutside:f}=a;c.useEffect(()=>{if(s&&!C.includes(e))return C.push(e),()=>{let m=C.indexOf(e);m>=0&&C.splice(m,1)}},[s,e]);let d=()=>{C[C.length-1]===e&&t&&t()},h=m=>{(!f||f(m.target))&&C[C.length-1]===e&&(m.stopPropagation(),m.preventDefault())},o=m=>{(!f||f(m.target))&&(C[C.length-1]===e&&(m.stopPropagation(),m.preventDefault()),d())},_=m=>{m.key==="Escape"&&!g&&!m.nativeEvent.isComposing&&(m.stopPropagation(),m.preventDefault(),d())};sa({ref:e,onInteractOutside:i&&s?o:void 0,onInteractOutsideStart:h});let{focusWithinProps:x}=_e({isDisabled:!n,onBlurWithin:m=>{!m.relatedTarget||Nt(m.relatedTarget)||(!f||f(m.relatedTarget))&&(t==null||t())}}),y=m=>{m.target===m.currentTarget&&m.preventDefault()};return{overlayProps:{onKeyDown:_,...x},underlayProps:{onPointerDown:y}}}var je={};je={dismiss:"تجاهل"};var Fe={};Fe={dismiss:"Отхвърляне"};var Ce={};Ce={dismiss:"Odstranit"};var Ne={};Ne={dismiss:"Luk"};var Pe={};Pe={dismiss:"Schließen"};var Me={};Me={dismiss:"Απόρριψη"};var Ee={};Ee={dismiss:"Dismiss"};var Se={};Se={dismiss:"Descartar"};var Le={};Le={dismiss:"Lõpeta"};var Ie={};Ie={dismiss:"Hylkää"};var De={};De={dismiss:"Rejeter"};var Oe={};Oe={dismiss:"התעלם"};var ze={};ze={dismiss:"Odbaci"};var Ae={};Ae={dismiss:"Elutasítás"};var Be={};Be={dismiss:"Ignora"};var Re={};Re={dismiss:"閉じる"};var Te={};Te={dismiss:"무시"};var He={};He={dismiss:"Atmesti"};var Ve={};Ve={dismiss:"Nerādīt"};var We={};We={dismiss:"Lukk"};var qe={};qe={dismiss:"Negeren"};var Ue={};Ue={dismiss:"Zignoruj"};var Ge={};Ge={dismiss:"Descartar"};var Ke={};Ke={dismiss:"Dispensar"};var Ze={};Ze={dismiss:"Revocare"};var Ye={};Ye={dismiss:"Пропустить"};var Je={};Je={dismiss:"Zrušiť"};var Xe={};Xe={dismiss:"Opusti"};var Qe={};Qe={dismiss:"Odbaci"};var et={};et={dismiss:"Avvisa"};var tt={};tt={dismiss:"Kapat"};var at={};at={dismiss:"Скасувати"};var rt={};rt={dismiss:"取消"};var st={};st={dismiss:"關閉"};var nt={};nt={"ar-AE":je,"bg-BG":Fe,"cs-CZ":Ce,"da-DK":Ne,"de-DE":Pe,"el-GR":Me,"en-US":Ee,"es-ES":Se,"et-EE":Le,"fi-FI":Ie,"fr-FR":De,"he-IL":Oe,"hr-HR":ze,"hu-HU":Ae,"it-IT":Be,"ja-JP":Re,"ko-KR":Te,"lt-LT":He,"lv-LV":Ve,"nb-NO":We,"nl-NL":qe,"pl-PL":Ue,"pt-BR":Ge,"pt-PT":Ke,"ro-RO":Ze,"ru-RU":Ye,"sk-SK":Je,"sl-SI":Xe,"sr-SP":Qe,"sv-SE":et,"tr-TR":tt,"uk-UA":at,"zh-CN":rt,"zh-TW":st};const he={border:0,clip:"rect(0 0 0 0)",clipPath:"inset(50%)",height:"1px",margin:"-1px",overflow:"hidden",padding:0,position:"absolute",width:"1px",whiteSpace:"nowrap"};function ia(a={}){let{style:e,isFocusable:t}=a,[n,s]=c.useState(!1),{focusWithinProps:i}=_e({isDisabled:!t,onFocusWithinChange:f=>s(f)}),g=c.useMemo(()=>n?e:e?{...he,...e}:he,[n]);return{visuallyHiddenProps:{...i,style:g}}}function oa(a){let{children:e,elementType:t="div",isFocusable:n,style:s,...i}=a,{visuallyHiddenProps:g}=ia(a);return Q.createElement(t,A(i,g),e)}function da(a){return a&&a.__esModule?a.default:a}function be(a){let{onDismiss:e,...t}=a,n=ea(da(nt),"@react-aria/overlays"),s=aa(t,n.format("dismiss")),i=()=>{e&&e()};return Q.createElement(oa,null,Q.createElement("button",{...s,tabIndex:-1,onClick:i,style:{width:1,height:1}}))}let q=new WeakMap,w=[];function la(a,e=document.body){let t=new Set(a),n=new Set,s=d=>{for(let x of d.querySelectorAll("[data-live-announcer], [data-react-aria-top-layer]"))t.add(x);let h=x=>{if(t.has(x)||x.parentElement&&n.has(x.parentElement)&&x.parentElement.getAttribute("role")!=="row")return NodeFilter.FILTER_REJECT;for(let y of t)if(x.contains(y))return NodeFilter.FILTER_SKIP;return NodeFilter.FILTER_ACCEPT},o=document.createTreeWalker(d,NodeFilter.SHOW_ELEMENT,{acceptNode:h}),_=h(d);if(_===NodeFilter.FILTER_ACCEPT&&i(d),_!==NodeFilter.FILTER_REJECT){let x=o.nextNode();for(;x!=null;)i(x),x=o.nextNode()}},i=d=>{var h;let o=(h=q.get(d))!==null&&h!==void 0?h:0;d.getAttribute("aria-hidden")==="true"&&o===0||(o===0&&d.setAttribute("aria-hidden","true"),n.add(d),q.set(d,o+1))};w.length&&w[w.length-1].disconnect(),s(e);let g=new MutationObserver(d=>{for(let h of d)if(!(h.type!=="childList"||h.addedNodes.length===0)&&![...t,...n].some(o=>o.contains(h.target))){for(let o of h.removedNodes)o instanceof Element&&(t.delete(o),n.delete(o));for(let o of h.addedNodes)(o instanceof HTMLElement||o instanceof SVGElement)&&(o.dataset.liveAnnouncer==="true"||o.dataset.reactAriaTopLayer==="true")?t.add(o):o instanceof Element&&s(o)}});g.observe(e,{childList:!0,subtree:!0});let f={visibleNodes:t,hiddenNodes:n,observe(){g.observe(e,{childList:!0,subtree:!0})},disconnect(){g.disconnect()}};return w.push(f),()=>{g.disconnect();for(let d of n){let h=q.get(d);h!=null&&(h===1?(d.removeAttribute("aria-hidden"),q.delete(d)):q.set(d,h-1))}f===w[w.length-1]?(w.pop(),w.length&&w[w.length-1].observe()):w.splice(w.indexOf(f),1)}}var ge=Pt({slots:{wrapper:["flex","w-screen","h-[100dvh]","fixed","inset-0","z-50","overflow-x-auto","justify-center","h-[--visual-viewport-height]"],base:["flex","flex-col","relative","bg-white","z-50","w-full","box-border","bg-content1","outline-none","mx-1","my-1","sm:mx-6","sm:my-16"],backdrop:"z-50",header:"flex py-4 px-6 flex-initial text-large font-semibold",body:"flex flex-1 flex-col gap-3 px-6 py-2",footer:"flex flex-row gap-2 px-6 py-4 justify-end",closeButton:["absolute","appearance-none","outline-none","select-none","top-1","end-1","p-2","text-foreground-500","rounded-full","hover:bg-default-100","active:bg-default-200","tap-highlight-transparent",...Mt]},variants:{size:{xs:{base:"max-w-xs"},sm:{base:"max-w-sm"},md:{base:"max-w-md"},lg:{base:"max-w-lg"},xl:{base:"max-w-xl"},"2xl":{base:"max-w-2xl"},"3xl":{base:"max-w-3xl"},"4xl":{base:"max-w-4xl"},"5xl":{base:"max-w-5xl"},full:{base:"my-0 mx-0 sm:mx-0 sm:my-0 max-w-full h-[100dvh] min-h-[100dvh] !rounded-none"}},radius:{none:{base:"rounded-none"},sm:{base:"rounded-small"},md:{base:"rounded-medium"},lg:{base:"rounded-large"}},placement:{auto:{wrapper:"items-end sm:items-center"},center:{wrapper:"items-center sm:items-center"},top:{wrapper:"items-start sm:items-start"},"top-center":{wrapper:"items-start sm:items-center"},bottom:{wrapper:"items-end sm:items-end"},"bottom-center":{wrapper:"items-end sm:items-center"}},shadow:{none:{base:"shadow-none"},sm:{base:"shadow-small"},md:{base:"shadow-medium"},lg:{base:"shadow-large"}},backdrop:{transparent:{backdrop:"hidden"},opaque:{backdrop:"bg-overlay/50 backdrop-opacity-disabled"},blur:{backdrop:"backdrop-blur-md backdrop-saturate-150 bg-overlay/30"}},scrollBehavior:{normal:{base:"overflow-y-hidden"},inside:{base:"max-h-[calc(100%_-_8rem)]",body:"overflow-y-auto"},outside:{wrapper:"items-start sm:items-start overflow-y-auto",base:"my-16"}},disableAnimation:{false:{wrapper:["[--scale-enter:100%]","[--scale-exit:100%]","[--slide-enter:0px]","[--slide-exit:80px]","sm:[--scale-enter:100%]","sm:[--scale-exit:103%]","sm:[--slide-enter:0px]","sm:[--slide-exit:0px]"]}}},defaultVariants:{size:"md",radius:"lg",shadow:"sm",placement:"auto",backdrop:"opaque",scrollBehavior:"normal"},compoundVariants:[{backdrop:["opaque","blur"],class:{backdrop:"w-screen h-screen fixed inset-0"}}]}),ca=a=>{const{isSelected:e,isIndeterminate:t,disableAnimation:n,...s}=a;return r.jsx("svg",{"aria-hidden":"true",className:"fill-current",fill:"none",focusable:"false",height:"1em",role:"presentation",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:2,viewBox:"0 0 24 24",width:"1em",...s,children:r.jsx("path",{d:"M18 6L6 18M6 6l12 12"})})};function pa(a,e){let{elementType:t="button",isDisabled:n,onPress:s,onPressStart:i,onPressEnd:g,onPressChange:f,preventFocusOnPress:d,allowFocusWhenDisabled:h,onClick:o,href:_,target:x,rel:y,type:m="button",allowTextSelectionOnPress:l}=a,b;t==="button"?b={type:m,disabled:n}:b={role:"button",href:t==="a"&&!n?_:void 0,target:t==="a"?x:void 0,type:t==="input"?m:void 0,disabled:t==="input"?n:void 0,"aria-disabled":!n||t==="input"?void 0:n,rel:t==="a"?y:void 0};let{pressProps:j,isPressed:N}=Et({onClick:o,onPressStart:i,onPressEnd:g,onPressChange:f,onPress:s,isDisabled:n,preventFocusOnPress:d,allowTextSelectionOnPress:l,ref:e}),{focusableProps:P}=St(a,e);h&&(P.tabIndex=n?-1:P.tabIndex);let M=A(P,j,ye(a,{labelable:!0}));return{isPressed:N,buttonProps:A(b,M,{"aria-haspopup":a["aria-haspopup"],"aria-expanded":a["aria-expanded"],"aria-controls":a["aria-controls"],"aria-pressed":a["aria-pressed"],"aria-current":a["aria-current"]})}}function ua(a){let[e,t]=Lt(a.isOpen,a.defaultOpen||!1,a.onOpenChange);const n=c.useCallback(()=>{t(!0)},[t]),s=c.useCallback(()=>{t(!1)},[t]),i=c.useCallback(()=>{t(!e)},[t,e]);return{isOpen:e,setOpen:t,open:n,close:s,toggle:i}}function ma(a,e){let{role:t="dialog"}=a,n=It();n=a["aria-label"]?void 0:n;let s=c.useRef(!1);return c.useEffect(()=>{if(e.current&&!e.current.contains(document.activeElement)){ne(e.current);let i=setTimeout(()=>{document.activeElement===e.current&&(s.current=!0,e.current&&(e.current.blur(),ne(e.current)),s.current=!1)},500);return()=>{clearTimeout(i)}}},[e]),$e(),{dialogProps:{...ye(a,{labelable:!0}),role:t,tabIndex:-1,"aria-labelledby":a["aria-labelledby"]||n,onBlur:i=>{s.current&&i.stopPropagation()}},titleProps:{id:n}}}var[fa,it]=yt({name:"ModalContext",errorMessage:"useModalContext: `context` is undefined. Seems you forgot to wrap all popover components within `<Modal />`"}),ot=we((a,e)=>{const{as:t,children:n,className:s,...i}=a,{slots:g,classNames:f,bodyId:d,setBodyMounted:h}=it(),o=ke(e),_=t||"div";return c.useEffect(()=>(h(!0),()=>h(!1)),[h]),r.jsx(_,{ref:o,className:g.body({class:ee(f==null?void 0:f.body,s)}),id:d,...i,children:n})});ot.displayName="HeroUI.ModalBody";var ha=ot,ba={enter:{scale:"var(--scale-enter)",y:"var(--slide-enter)",opacity:1,willChange:"auto",transition:{scale:{duration:.4,ease:X.ease},opacity:{duration:.4,ease:X.ease},y:{type:"spring",bounce:0,duration:.6}}},exit:{scale:"var(--scale-exit)",y:"var(--slide-exit)",opacity:0,willChange:"transform",transition:{duration:.3,ease:X.ease}}},xe=()=>$t(()=>import("./index-C_GuSUWA.js"),__vite__mapDeps([0,1,2,3])).then(a=>a.default),dt=a=>{const{as:e,children:t,role:n="dialog",...s}=a,{Component:i,domRef:g,slots:f,classNames:d,motionProps:h,backdrop:o,closeButton:_,hideCloseButton:x,disableAnimation:y,getDialogProps:m,getBackdropProps:l,getCloseButtonProps:b,onClose:j}=it(),N=e||i||"div",P=ra(),{dialogProps:M}=ma({role:n},g),E=c.isValidElement(_)?c.cloneElement(_,b()):r.jsx("button",{...b(),children:r.jsx(ca,{})}),S=c.useCallback(L=>{L.key==="Tab"&&L.nativeEvent.isComposing&&(L.stopPropagation(),L.preventDefault())},[]),D=m(A(M,s)),$=r.jsxs(N,{...D,onKeyDown:Dt(D.onKeyDown,S),children:[r.jsx(be,{onDismiss:j}),!x&&E,typeof t=="function"?t(j):t,r.jsx(be,{onDismiss:j})]}),B=c.useMemo(()=>o==="transparent"?null:y?r.jsx("div",{...l()}):r.jsx(ie,{features:xe,children:r.jsx(oe.div,{animate:"enter",exit:"exit",initial:"exit",variants:Ot.fade,...l()})}),[o,y,l]),O={"--visual-viewport-height":P.height+"px"},H=y?r.jsx("div",{className:f.wrapper({class:d==null?void 0:d.wrapper}),"data-slot":"wrapper",style:O,children:$}):r.jsx(ie,{features:xe,children:r.jsx(oe.div,{animate:"enter",className:f.wrapper({class:d==null?void 0:d.wrapper}),"data-slot":"wrapper",exit:"exit",initial:"exit",variants:ba,...h,style:O,children:$})});return r.jsxs("div",{tabIndex:-1,children:[B,H]})};dt.displayName="HeroUI.ModalContent";var ga=dt;function xa(a={shouldBlockScroll:!0},e,t){let{overlayProps:n,underlayProps:s}=na({...a,isOpen:e.isOpen,onClose:e.close},t);return zt({isDisabled:!e.isOpen||!a.shouldBlockScroll}),$e(),c.useEffect(()=>{if(e.isOpen&&t.current)return la([t.current])},[e.isOpen,t]),{modalProps:A(n),underlayProps:s}}function va(a){var e,t,n;const s=wt(),[i,g]=At(a,ge.variantKeys),{ref:f,as:d,className:h,classNames:o,isOpen:_,defaultOpen:x,onOpenChange:y,motionProps:m,closeButton:l,isDismissable:b=!0,hideCloseButton:j=!1,shouldBlockScroll:N=!0,portalContainer:P,isKeyboardDismissDisabled:M=!1,onClose:E,...S}=i,D=d||"section",$=ke(f),B=c.useRef(null),[O,H]=c.useState(!1),[L,U]=c.useState(!1),R=(t=(e=a.disableAnimation)!=null?e:s==null?void 0:s.disableAnimation)!=null?t:!1,p=c.useId(),u=c.useId(),F=c.useId(),I=ua({isOpen:_,defaultOpen:x,onOpenChange:z=>{y==null||y(z),z||E==null||E()}}),{modalProps:Y,underlayProps:ae}=xa({isDismissable:b,shouldBlockScroll:N,isKeyboardDismissDisabled:M},I,$),{buttonProps:pt}=pa({onPress:I.close},B),{isFocusVisible:ut,focusProps:mt}=Bt(),ft=ee(o==null?void 0:o.base,h),V=c.useMemo(()=>ge({...g,disableAnimation:R}),[Rt(g),R]),ht=(z={},xt=null)=>{var re;return{ref:ta(xt,$),...A(Y,S,z),className:V.base({class:ee(ft,z.className)}),id:p,"data-open":G(I.isOpen),"data-dismissable":G(b),"aria-modal":G(!0),"data-placement":(re=a==null?void 0:a.placement)!=null?re:"right","aria-labelledby":O?u:void 0,"aria-describedby":L?F:void 0}},bt=c.useCallback((z={})=>({className:V.backdrop({class:o==null?void 0:o.backdrop}),onClick:()=>I.close(),...ae,...z}),[V,o,ae]),gt=()=>({role:"button",tabIndex:0,"aria-label":"Close","data-focus-visible":G(ut),className:V.closeButton({class:o==null?void 0:o.closeButton}),...A(pt,mt)});return{Component:D,slots:V,domRef:$,headerId:u,bodyId:F,motionProps:m,classNames:o,isDismissable:b,closeButton:l,hideCloseButton:j,portalContainer:P,shouldBlockScroll:N,backdrop:(n=a.backdrop)!=null?n:"opaque",isOpen:I.isOpen,onClose:I.close,disableAnimation:R,setBodyMounted:U,setHeaderMounted:H,getDialogProps:ht,getBackdropProps:bt,getCloseButtonProps:gt}}var lt=we((a,e)=>{const{children:t,...n}=a,s=va({...n,ref:e}),i=r.jsx(Ht,{portalContainer:s.portalContainer,children:t});return r.jsx(fa,{value:s,children:s.disableAnimation&&s.isOpen?i:r.jsx(Tt,{children:s.isOpen?i:null})})});lt.displayName="HeroUI.Modal";var _a=lt;/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ya=[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]],$a=v("bath",ya);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wa=[["path",{d:"M2 20v-8a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v8",key:"1k78r4"}],["path",{d:"M4 10V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4",key:"fb3tl2"}],["path",{d:"M12 4v6",key:"1dcgq2"}],["path",{d:"M2 18h20",key:"ajqnye"}]],ka=v("bed-double",wa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ja=[["path",{d:"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2",key:"5owen"}],["circle",{cx:"7",cy:"17",r:"2",key:"u2ysq9"}],["path",{d:"M9 17h6",key:"r8uit2"}],["circle",{cx:"17",cy:"17",r:"2",key:"axvx0g"}]],ct=v("car",ja);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fa=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],te=v("check",Fa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ca=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],ve=v("chevron-left",Ca);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],K=v("chevron-right",Na);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Pa=[["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8",key:"u0tga0"}],["path",{d:"m4 8 16-4",key:"16g0ng"}],["path",{d:"m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8",key:"12cejc"}]],Ma=v("cooking-pot",Pa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ea=[["path",{d:"M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z",key:"96xj49"}]],Sa=v("flame",Ea);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const La=[["path",{d:"M8 3H5a2 2 0 0 0-2 2v3",key:"1dcmit"}],["path",{d:"M21 8V5a2 2 0 0 0-2-2h-3",key:"1e4gt3"}],["path",{d:"M3 16v3a2 2 0 0 0 2 2h3",key:"wsl5sc"}],["path",{d:"M16 21h3a2 2 0 0 0 2-2v-3",key:"18trek"}]],Ia=v("maximize",La);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Da=[["path",{d:"M15.39 4.39a1 1 0 0 0 1.68-.474 2.5 2.5 0 1 1 3.014 3.015 1 1 0 0 0-.474 1.68l1.683 1.682a2.414 2.414 0 0 1 0 3.414L19.61 15.39a1 1 0 0 1-1.68-.474 2.5 2.5 0 1 0-3.014 3.015 1 1 0 0 1 .474 1.68l-1.683 1.682a2.414 2.414 0 0 1-3.414 0L8.61 19.61a1 1 0 0 0-1.68.474 2.5 2.5 0 1 1-3.014-3.015 1 1 0 0 0 .474-1.68l-1.683-1.682a2.414 2.414 0 0 1 0-3.414L4.39 8.61a1 1 0 0 1 1.68.474 2.5 2.5 0 1 0 3.014-3.015 1 1 0 0 1-.474-1.68l1.683-1.682a2.414 2.414 0 0 1 3.414 0z",key:"w46dr5"}]],Oa=v("puzzle",Da);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const za=[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]],Aa=v("share-2",za);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Ra=v("shield-check",Ba);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ta=[["path",{d:"m10 20-1.25-2.5L6 18",key:"18frcb"}],["path",{d:"M10 4 8.75 6.5 6 6",key:"7mghy3"}],["path",{d:"m14 20 1.25-2.5L18 18",key:"1chtki"}],["path",{d:"m14 4 1.25 2.5L18 6",key:"1b4wsy"}],["path",{d:"m17 21-3-6h-4",key:"15hhxa"}],["path",{d:"m17 3-3 6 1.5 3",key:"11697g"}],["path",{d:"M2 12h6.5L10 9",key:"kv9z4n"}],["path",{d:"m20 10-1.5 2 1.5 2",key:"1swlpi"}],["path",{d:"M22 12h-6.5L14 15",key:"1mxi28"}],["path",{d:"m4 10 1.5 2L4 14",key:"k9enpj"}],["path",{d:"m7 21 3-6-1.5-3",key:"j8hb9u"}],["path",{d:"m7 3 3 6h4",key:"1otusx"}]],Ha=v("snowflake",Ta);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=[["path",{d:"M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3",key:"1dgpiv"}],["path",{d:"M2 16a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z",key:"xacw8m"}],["path",{d:"M4 18v2",key:"jwo5n2"}],["path",{d:"M20 18v2",key:"1ar1qi"}],["path",{d:"M12 4v9",key:"oqhhn3"}]],Wa=v("sofa",Va);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qa=[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]],Ua=v("sun",qa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ga=[["path",{d:"m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z",key:"cpyugq"}],["path",{d:"M12 22v-3",key:"kmzjlo"}]],Ka=v("tree-pine",Ga);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Za=[["path",{d:"M6 9H4.5a2.5 2.5 0 0 1 0-5H6",key:"17hqa7"}],["path",{d:"M18 9h1.5a2.5 2.5 0 0 0 0-5H18",key:"lmptdp"}],["path",{d:"M4 22h16",key:"57wxv0"}],["path",{d:"M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22",key:"1nw9bq"}],["path",{d:"M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22",key:"1np0yb"}],["path",{d:"M18 2H6v7a6 6 0 0 0 12 0V2Z",key:"u46fv3"}]],Ya=v("trophy",Za);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ja=[["path",{d:"M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"knzxuh"}],["path",{d:"M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"2jd2cc"}],["path",{d:"M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1",key:"rd2r6e"}]],Xa=v("waves",Ja);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qa=[["path",{d:"M12 20h.01",key:"zekei9"}],["path",{d:"M2 8.82a15 15 0 0 1 20 0",key:"dnpr2z"}],["path",{d:"M5 12.859a10 10 0 0 1 14 0",key:"1x1e6c"}],["path",{d:"M8.5 16.429a5 5 0 0 1 7 0",key:"1bycff"}]],er=v("wifi",Qa);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const tr=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],ar=v("x",tr),rr="18299627481",sr=[[/piscina/i,Xa],[/juego/i,Oa],[/wifi/i,er],[/aire/i,Ha],[/cocina/i,Ma],[/terraza/i,Ua],[/seguridad/i,Ra],[/jard[ií]n/i,Ka],[/cancha/i,Ya],[/bbq/i,Sa],[/marquesina|garaje/i,ct],[/sala|comedor/i,Wa]],nr=a=>{var e;return((e=sr.find(([t])=>t.test(a)))==null?void 0:e[1])??te},ir=4,cr=()=>{var U,R;const[a,e]=c.useState(0),[t,n]=c.useState(!1),[s,i]=c.useState(0),[g,f]=c.useState(!1),[d,h]=c.useState(!1),{state:o}=kt(),{id:_}=jt(),x=c.useMemo(()=>{const p=Vt.find(Y=>String(Y.id)===_);if(!p)return{};const{imagenPrincipal:u,imagenesInteriores:F,...I}=p;return{imagenPrincipal:u,imagenesInteriores:F,caracteristicas:I}},[_]),{imagenPrincipal:y,imagenesInteriores:m=[],caracteristicas:l}=o||x,b=c.useMemo(()=>[y,...m].filter(Boolean),[y,m]),j=c.useCallback(p=>{if(typeof p=="string"){if(p.toLowerCase().includes("por m²")){const F=Number.parseFloat(p.replace(/[^\d.-]/g,""));if(!isNaN(F))return`US$ ${F.toLocaleString("en-US")} x m²`}if(p.includes("US$"))return p;const u=Number.parseFloat(p.replace(/[^\d.-]/g,""));return isNaN(u)?p:`US$ ${u.toLocaleString("en-US")}`}return typeof p=="number"?`US$ ${p.toLocaleString("en-US")}`:"Precio no disponible"},[]),N=c.useCallback(p=>e(u=>(u+p+b.length)%b.length),[b.length]),P=c.useCallback(async()=>{const p={title:(l==null?void 0:l.nombre)||"Propiedad Exclusiva",text:`Mira esta increíble propiedad: ${l==null?void 0:l.nombre} - ${j(l==null?void 0:l.precio)}`,url:window.location.href};try{navigator.share&&navigator.canShare&&navigator.canShare(p)?await navigator.share(p):await navigator.clipboard.writeText(window.location.href)}catch{const u=document.createElement("textarea");u.value=window.location.href,document.body.appendChild(u),u.select(),document.execCommand("copy"),document.body.removeChild(u)}h(!0),setTimeout(()=>h(!1),2e3)},[l,j]),M=c.useCallback(p=>{i(p),f(!1),n(!0),document.body.style.overflow="hidden"},[]),E=c.useCallback(()=>{n(!1),document.body.style.overflow="unset"},[]),S=c.useCallback(p=>{f(!1),i(u=>(u+p+b.length)%b.length)},[b.length]);c.useEffect(()=>{t&&[1,-1].forEach(p=>{const u=b[(s+p+b.length)%b.length];u&&(new window.Image().src=W(u,"full"))})},[t,s,b]),c.useEffect(()=>{if(!t)return;const p=u=>{u.key==="ArrowLeft"&&S(-1),u.key==="ArrowRight"&&S(1),u.key==="Escape"&&E()};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[t,S,E]);const D=m.slice(0,ir),$=(l==null?void 0:l.nombre)??"Proyecto",B=b[a],O=W(B,"full"),H=Wt(B),L=[{icon:ka,value:l==null?void 0:l.habitaciones,label:"Habitaciones"},{icon:$a,value:l==null?void 0:l.banos,label:"Baños"},{icon:ct,value:l==null?void 0:l.garaje,label:"Garajes"},{icon:Ia,value:(U=l==null?void 0:l.area)==null?void 0:U.trim(),label:"Área total"}];return r.jsxs(qt,{children:[r.jsx("style",{children:or}),r.jsxs("div",{className:"pd",children:[l?r.jsxs("div",{className:"pd__grid",children:[r.jsxs("section",{className:"pd__gallery","aria-label":"Galería de imágenes",children:[r.jsxs("div",{className:"pd__main",children:[r.jsx("button",{type:"button",className:"pd__main-btn",onClick:()=>M(a),"aria-label":`Ampliar imagen ${a+1} de ${b.length}`,children:r.jsx("img",{src:O,srcSet:H,sizes:"(max-width: 1023px) 100vw, 56vw",alt:a===0?`Fachada de ${$}`:`${$}, imagen ${a+1}`,className:"pd__main-img",fetchPriority:"high"},O)}),r.jsxs("span",{className:"pd__counter","aria-hidden":"true",children:[a+1," / ",b.length]}),b.length>1&&r.jsxs("div",{className:"pd__arrows",children:[r.jsx("button",{type:"button",className:"pd__arrow",onClick:()=>N(-1),"aria-label":"Imagen anterior",children:r.jsx(ve,{"aria-hidden":"true"})}),r.jsx("button",{type:"button",className:"pd__arrow pd__arrow--light",onClick:()=>N(1),"aria-label":"Imagen siguiente",children:r.jsx(K,{"aria-hidden":"true"})})]})]}),D.length>0&&r.jsx("ul",{className:"pd__tiles",children:D.map((p,u)=>r.jsx("li",{children:r.jsx("button",{type:"button",className:"pd__tile",onClick:()=>M(u+1),"aria-label":`Ampliar imagen ${u+2} de ${b.length}`,children:r.jsx("img",{src:W(p,"thumb"),alt:"",loading:"lazy",decoding:"async"})})},p))}),r.jsxs("div",{className:"pd__gallery-foot",children:[r.jsx("span",{children:"Galería de imágenes"}),r.jsxs("button",{type:"button",className:"pd__more",onClick:()=>M(0),children:["Ver todas las fotos ",r.jsx(de,{"aria-hidden":"true"})]})]})]}),r.jsxs("div",{className:"pd__info",children:[r.jsxs("nav",{className:"pd__crumbs","aria-label":"Ruta de navegación",children:[r.jsx(J,{to:"/",children:"Inicio"}),r.jsx(K,{"aria-hidden":"true"}),r.jsx(J,{to:"/#proyectos",children:"Proyectos"}),r.jsx(K,{"aria-hidden":"true"}),r.jsx("span",{"aria-current":"page",children:$})]}),r.jsx("h1",{className:"pd__title",children:$}),r.jsxs("div",{className:"pd__chips",children:[l.tipo&&r.jsx("span",{className:"pd__chip",children:l.tipo}),l.estado&&r.jsx("span",{className:"pd__chip pd__chip--estado",children:l.estado.replace("-"," · ")})]}),r.jsxs("p",{className:"pd__location",children:[r.jsx(Ut,{"aria-hidden":"true"}),l.ubicacion]}),r.jsx("p",{className:"pd__price",children:j(l.precio)}),r.jsx("ul",{className:"pd__specs",children:L.map(({icon:p,value:u,label:F})=>r.jsxs("li",{className:"pd__spec",children:[r.jsx(p,{"aria-hidden":"true",className:"pd__spec-icon",strokeWidth:1.5}),r.jsxs("span",{children:[r.jsx("strong",{children:u}),r.jsx("span",{className:"pd__spec-label",children:F})]})]},F))}),r.jsx("h2",{className:"pd__h2",children:"Descripción"}),r.jsx("p",{className:"pd__desc",children:l.descripcion}),((R=l.amenidades)==null?void 0:R.length)>0&&r.jsxs(r.Fragment,{children:[r.jsx("h2",{className:"pd__h2",children:"Amenidades"}),r.jsx("ul",{className:"pd__amenities",children:l.amenidades.map(p=>{const u=nr(p);return r.jsxs("li",{className:"pd__amenity",children:[r.jsx(u,{"aria-hidden":"true",strokeWidth:1.6}),p]},p)})})]}),r.jsxs("div",{className:"pd__actions",children:[r.jsxs("a",{className:"pd__btn pd__btn--primary",href:`https://wa.me/${rr}?text=${encodeURIComponent(`Hola, estoy interesado en la propiedad ${$}`)}`,target:"_blank",rel:"noopener noreferrer",children:[r.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",className:"pd__btn-icon",children:r.jsx("path",{fill:"currentColor",d:"M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"})}),"Contactar por WhatsApp"]}),r.jsxs("button",{type:"button",className:"pd__btn pd__btn--secondary",onClick:P,children:[d?r.jsx(te,{"aria-hidden":"true",className:"pd__btn-icon"}):r.jsx(Aa,{"aria-hidden":"true",className:"pd__btn-icon"}),d?"Enlace copiado":"Compartir propiedad"]})]})]})]}):r.jsxs("div",{className:"pd__empty",children:[r.jsx("h1",{className:"pd__title",children:"Proyecto no encontrado"}),r.jsxs(J,{to:"/proyectos/all",className:"pd__more",children:["Ver todos los proyectos ",r.jsx(de,{"aria-hidden":"true"})]})]}),r.jsx("div",{className:"pd__toast",role:"status","aria-live":"polite",children:d&&r.jsxs(r.Fragment,{children:[r.jsx(te,{"aria-hidden":"true"})," ¡Enlace copiado al portapapeles!"]})})]}),r.jsx(_a,{isOpen:t,onClose:E,size:"full",hideCloseButton:!0,classNames:{base:"bg-black/95",backdrop:"bg-black/80"},children:r.jsx(ga,{children:r.jsxs(ha,{className:"p-0 flex items-center justify-center relative",children:[r.jsx("button",{type:"button",className:"pd-lb__close",onClick:E,"aria-label":"Cerrar galería",children:r.jsx(ar,{"aria-hidden":"true"})}),r.jsxs("div",{className:"pd-lb__count",children:[s+1," / ",b.length]}),r.jsxs("div",{className:"pd-lb__stage",children:[!g&&r.jsx("div",{className:"pd-lb__spinner","aria-label":"Cargando imagen"}),r.jsx("img",{src:W(b[s],"full"),alt:`${$}, imagen ${s+1} de ${b.length}`,className:`pd-lb__img${g?" is-loaded":""}`,onLoad:()=>f(!0),onError:()=>f(!0)},b[s])]}),b.length>1&&r.jsxs(r.Fragment,{children:[r.jsx("button",{type:"button",className:"pd-lb__nav pd-lb__nav--prev",onClick:()=>S(-1),"aria-label":"Imagen anterior",children:r.jsx(ve,{"aria-hidden":"true"})}),r.jsx("button",{type:"button",className:"pd-lb__nav pd-lb__nav--next",onClick:()=>S(1),"aria-label":"Imagen siguiente",children:r.jsx(K,{"aria-hidden":"true"})})]}),r.jsx("div",{className:"pd-lb__thumbs",children:b.map((p,u)=>r.jsx("button",{type:"button",onClick:()=>{f(!1),i(u)},className:`pd-lb__thumb${u===s?" is-active":""}`,"aria-label":`Ver imagen ${u+1}`,"aria-current":u===s?"true":void 0,children:r.jsx("img",{src:W(p,"thumb"),alt:"",loading:"lazy",decoding:"async"})},p))})]})})})]})},or=`
.pd {
  --pd-red: #D0101B;
  --pd-red-deep: #A90C14;
  --pd-red-soft: #FCE8E9;
  --pd-ink: #0E0E10;
  --pd-text: #4B4F57;
  --pd-muted: #8A8F98;
  --pd-line: rgba(14, 14, 16, 0.1);
  --pd-tint: #F5F5F6;
  --pd-serif: var(--font-serif);
  position: relative;
  min-height: 100vh;
  padding: calc(var(--nav-h, 76px) + clamp(1.5rem, 3vw, 2.5rem)) clamp(1rem, 3vw, 2.5rem) clamp(3rem, 6vw, 5rem);
  background: #FFFFFF;
  color: var(--pd-ink);
  font-family: var(--font-sans);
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
`;export{cr as default};
