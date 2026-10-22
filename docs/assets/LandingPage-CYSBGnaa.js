import{u as m,r as n,j as e}from"./index-BdtdEdaO.js";import{c,s as _,A as l,p as d,C as g,Q as v}from"./ProyectosData-DkxJz2g4.js";import{NosotrosSection as x}from"./seccionnosotros-CvDplANK.js";/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const f=[["line",{x1:"12",x2:"12",y1:"20",y2:"10",key:"1vz5eb"}],["line",{x1:"18",x2:"18",y1:"20",y2:"4",key:"cun8e5"}],["line",{x1:"6",x2:"6",y1:"20",y2:"16",key:"hq0ia6"}]],u=c("chart-no-axes-column-increasing",f);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const w=[["path",{d:"M10 10V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5",key:"1p9q5i"}],["path",{d:"M14 6a6 6 0 0 1 6 6v3",key:"1hnv84"}],["path",{d:"M4 15v-3a6 6 0 0 1 6-6",key:"9ciidu"}],["rect",{x:"2",y:"15",width:"20",height:"4",rx:"1",key:"g3x8cw"}]],j=c("hard-hat",w);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const b=[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]],y=c("layers",b),k=3,N=i=>{const o=i.filter(t=>t.destacado);return(o.length?o:i).slice(0,k)},F="M2 6C150 18 282 118 326 290 346 368 342 446 326 514 330 440 320 366 292 300 236 168 126 72 2 6Z",z=i=>i.replace("-"," · "),p=i=>i.split(",")[0].trim();function E(){const i=m(),o=n.useMemo(()=>N(d),[]),t=r=>{i(`/proyectos/${r.id}`,{state:{imagenPrincipal:r.imagenPrincipal,imagenesInteriores:r.imagenesInteriores,caracteristicas:{nombre:r.nombre,tipo:r.tipo,estado:r.estado,ubicacion:r.ubicacion,precio:r.precio,habitaciones:r.habitaciones,banos:r.banos,garaje:r.garaje,area:r.area,amenidades:r.amenidades,descripcion:r.descripcion}}})};return e.jsxs("section",{id:"proyectos",className:"proj","aria-labelledby":"proyectos-title",children:[e.jsx("style",{children:S}),e.jsx("svg",{className:"proj__arc proj__arc--corner",viewBox:"0 0 400 520","aria-hidden":"true",focusable:"false",children:e.jsx("path",{d:F})}),e.jsxs("div",{className:"proj__inner",children:[e.jsx("div",{className:"proj__head",children:e.jsxs("header",{className:"proj__header",children:[e.jsxs("p",{className:"proj__eyebrow",children:[e.jsx("span",{children:"Proyectos"}),e.jsx("span",{className:"proj__eyebrow-line","aria-hidden":"true"})]}),e.jsxs("h2",{id:"proyectos-title",className:"proj__title",children:["Obras que hablan ",e.jsx("span",{className:"proj__title-red",children:"por nosotros."})]}),e.jsx("p",{className:"proj__desc",children:"Descubre las villas y residencias que hemos construido con pasión, dedicación y los más altos estándares de calidad."})]})}),e.jsx("ul",{className:"proj__grid",children:o.map((r,s)=>e.jsx("li",{className:`proj-card${s===0?" proj-card--lead":""}`,children:e.jsxs("a",{href:`/proyectos/${r.id}`,className:"proj-card__link",onClick:a=>{a.metaKey||a.ctrlKey||a.shiftKey||a.button!==0||(a.preventDefault(),t(r))},children:[e.jsx("div",{className:"proj-card__media",children:e.jsx("img",{src:r.imagenPrincipal,srcSet:_(r.imagenPrincipal),sizes:s===0?"(max-width: 1023px) 100vw, 58vw":"(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw",alt:`${r.nombre}, ${r.tipo.toLowerCase()} en ${p(r.ubicacion)}`,width:1280,height:853,className:"proj-card__img",loading:"lazy",decoding:"async"})}),e.jsxs("div",{className:"proj-card__body",children:[e.jsx("span",{className:"proj-card__estado",children:z(r.estado)}),e.jsx("h3",{className:"proj-card__name",children:r.nombre}),e.jsx("p",{className:"proj-card__place",children:p(r.ubicacion)}),e.jsxs("p",{className:"proj-card__specs",children:[e.jsxs("span",{children:[r.habitaciones," hab."]}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsxs("span",{children:[r.banos," baños"]}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:r.area.trim()})]}),e.jsxs("span",{className:"proj-card__more",children:["Ver proyecto",e.jsx(l,{"aria-hidden":"true",className:"proj-card__more-icon"})]})]})]})},r.id))}),e.jsxs("div",{className:"proj__footer",children:[e.jsxs("p",{className:"proj__count",children:[o.length," de ",d.length," proyectos"]}),e.jsxs("a",{href:"/proyectos/all",className:"proj__all",onClick:r=>{r.metaKey||r.ctrlKey||r.shiftKey||r.button!==0||(r.preventDefault(),i("/proyectos/all"))},children:["Ver todos los proyectos",e.jsx(l,{"aria-hidden":"true",className:"proj__all-icon"})]})]})]})]})}const S=`
.proj {
  --proj-red: #D0101B;
  --proj-red-deep: #A90C14;
  --proj-ink: #0E0E10;
  --proj-text: #4B4F57;
  --proj-gap: clamp(0.75rem, 1.4vw, 1.25rem);
  position: relative;
  overflow: hidden;
  background: #FFFFFF;
  font-family: var(--font-sans);
  color: var(--proj-ink);
}

/* ===== RED ARC ===== */
.proj__arc {
  display: block;
  fill: var(--proj-red);
  pointer-events: none;
}

/* Desktop only: architectural sketch filling the top-right corner behind the heading */
@media (min-width: 1024px) {
  .proj::before {
    content: '';
    position: absolute;
    top: clamp(2.5rem, 4vw, 4rem); /* a little below the section top */
    right: 0;
    width: min(62%, 1100px);
    aspect-ratio: 1800 / 627;
    background: image-set(
        url('/fondos/boceto-fondo-1100.webp') 1x,
        url('/fondos/boceto-fondo-1800.webp') 2x
      )
      right top / contain no-repeat;
    /* soft top edge, and fade out before the project cards */
    -webkit-mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 55%, transparent 100%);
    mask-image: linear-gradient(to bottom, transparent 0%, #000 22%, #000 55%, transparent 100%);
    pointer-events: none;
    z-index: 0;
  }
}

/* Mobile only: small, in the section's top-right corner */
.proj__arc--corner {
  display: none;
  position: absolute;
  z-index: 0;
}

.proj__head {
  margin-bottom: clamp(2.5rem, 4vw, 3.5rem);
}

.proj__inner {
  position: relative;
  z-index: 1;
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(4rem, 8vw, 7rem) clamp(1rem, 3vw, 2.5rem);
}

/* ===== HEADER ===== */
.proj__header {
  max-width: 640px;
}

.proj__eyebrow {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0 0 1.25rem;
  color: var(--proj-red);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.proj__eyebrow-line {
  display: block;
  width: 48px;
  height: 1px;
  background: var(--proj-red);
}

.proj__title {
  margin: 0 0 1.25rem;
  font-size: clamp(2rem, 3.8vw, 3.4rem);
  font-weight: 700;
  line-height: 1.08;
  letter-spacing: -0.02em;
  color: var(--proj-ink);
}

.proj__title-red {
  color: var(--proj-red);
  font-weight: 800;
}

.proj__desc {
  margin: 0;
  max-width: 32rem;
  color: var(--proj-text);
  font-size: clamp(1rem, 1.2vw, 1.1rem);
  font-weight: 500;
  line-height: 1.65;
}

/* ===== GRID: one lead project + two ===== */
.proj__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: minmax(0, 1.45fr) minmax(0, 1fr);
  grid-template-rows: repeat(2, clamp(260px, 22vw, 330px));
  gap: var(--proj-gap);
}

.proj-card--lead {
  grid-row: span 2;
}

.proj-card {
  position: relative;
  min-height: 0;
}

.proj-card__link {
  position: relative;
  display: block;
  height: 100%;
  overflow: hidden; /* keeps the zoomed photo inside the card */
  background: var(--proj-ink);
  color: #FFFFFF;
  text-decoration: none;
}

.proj-card__link:focus-visible {
  outline: 3px solid var(--proj-red);
  outline-offset: 3px;
}

.proj-card__media {
  position: absolute;
  inset: 0;
  overflow: hidden;
}

.proj-card__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transform: scale(1);
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.proj-card__link:hover .proj-card__img,
.proj-card__link:focus-visible .proj-card__img {
  transform: scale(1.06);
}

/* Bottom shade for the text */
.proj-card__media::after {
  content: '';
  position: absolute;
  inset: 0;
  /* strong enough to read over the white watermark baked into the photos */
  background: linear-gradient(to bottom, rgba(0, 0, 0, 0) 25%, rgba(0, 0, 0, 0.45) 55%, rgba(0, 0, 0, 0.86) 100%);
}

.proj-card__body {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  padding: clamp(1.25rem, 2.2vw, 2rem);
}

.proj-card__estado {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-bottom: 0.35rem;
  font-size: 0.62rem;
  font-weight: 700;
  letter-spacing: 0.22em;
  text-transform: uppercase;
}

.proj-card__estado::before {
  content: '';
  width: 18px;
  height: 2px;
  background: var(--proj-red);
}

.proj-card__name {
  margin: 0;
  font-size: clamp(1.25rem, 1.8vw, 1.6rem);
  font-weight: 700;
  line-height: 1.15;
}

.proj-card--lead .proj-card__name {
  font-size: clamp(1.5rem, 2.6vw, 2.3rem);
}

.proj-card__place {
  margin: 0;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.85rem;
  font-weight: 500;
}

.proj-card__specs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0.15rem 0 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.78rem;
  font-weight: 600;
}

.proj-card__more {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  margin-top: 0.75rem;
  padding-bottom: 0.2rem;
  border-bottom: 2px solid var(--proj-red);
  font-size: 0.7rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.proj-card__more-icon {
  width: 14px;
  height: 14px;
}

/* ===== FOOTER ===== */
.proj__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1.5rem;
  margin-top: clamp(2rem, 3.5vw, 3rem);
  padding-top: 1.5rem;
  border-top: 1px solid rgba(14, 14, 16, 0.1);
}

.proj__count {
  margin: 0;
  color: var(--proj-text);
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.proj__all {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0 1.6rem;
  border-radius: 2px;
  background: var(--proj-ink);
  color: #FFFFFF;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background-color 0.2s ease;
}

.proj__all:hover {
  background: var(--proj-red);
}

.proj__all:focus-visible {
  outline: 2px solid var(--proj-red);
  outline-offset: 3px;
}

.proj__all-icon {
  width: 16px;
  height: 16px;
}

@media (prefers-reduced-motion: reduce) {
  .proj-card__img,
  .proj__all {
    transition: none;
  }

  .proj-card__link:hover .proj-card__img,
  .proj-card__link:focus-visible .proj-card__img {
    transform: none;
  }
}

/* ===== TABLET: lead project full width, two below ===== */
@media (max-width: 1023px) {
  .proj__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-template-rows: none;
    grid-auto-rows: auto;
  }

  .proj-card--lead {
    grid-row: auto;
    grid-column: 1 / -1;
  }

  .proj-card__link {
    height: auto;
    aspect-ratio: 4 / 3;
  }

  .proj-card--lead .proj-card__link {
    aspect-ratio: 16 / 9;
  }
}

/* ===== MOBILE (< 768px): single column ===== */
@media (max-width: 767px) {
  .proj__arc--corner {
    display: block;
    top: 1.25rem;
    right: 1rem;
    width: 64px;
    height: auto;
  }

  .proj__header {
    padding-right: 4.5rem;
  }

  .proj__grid {
    grid-template-columns: 1fr;
  }

  .proj-card__link,
  .proj-card--lead .proj-card__link {
    aspect-ratio: 4 / 5;
    max-height: 520px;
    width: 100%;
  }

  .proj__footer {
    flex-direction: column;
    align-items: stretch;
    text-align: center;
  }

  .proj__all {
    justify-content: center;
  }
}
`,C=[{number:"01",title:"Construcciones",description:"Ejecutamos proyectos residenciales, comerciales e institucionales con altos estándares de calidad.",alt:"Ingeniero revisando planos en una obra en construcción",img:"/ingeniero-revisando-planos.png",width:1122,height:1402,objectPosition:"center 30%"},{number:"02",title:"Diseños",description:"Desarrollamos propuestas arquitectónicas funcionales, estéticas y adaptadas a tus necesidades.",alt:"Planos y maqueta durante la planificación arquitectónica",img:"/servicios/disenos-640.webp",srcSet:"/servicios/disenos-640.webp 640w, /servicios/disenos-1200.webp 1200w",width:1200,height:800,objectPosition:"center center"},{number:"03",title:"Interiorismo",description:"Creamos espacios interiores que combinan diseño, confort y funcionalidad.",alt:"Profesional trabajando en el acondicionamiento de un espacio interior",img:"/trabajador-interiorismo.png",width:1122,height:1402,objectPosition:"center 20%"}],A="(max-width: 767px) 100vw, (max-width: 1023px) 34vw, 33vw";function L(){return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:D}),e.jsxs("section",{id:"servicios",className:"servicios-section","aria-labelledby":"servicios-title",children:[e.jsx("header",{className:"servicios-intro",children:e.jsxs("div",{className:"servicios-intro__content",children:[e.jsxs("p",{className:"servicios-intro__label",children:[e.jsx("span",{className:"servicios-intro__label-text",children:"Nuestros servicios"}),e.jsx("span",{className:"servicios-intro__label-line","aria-hidden":"true"})]}),e.jsxs("h2",{id:"servicios-title",className:"servicios-intro__title",children:[e.jsxs("span",{className:"servicios-intro__title-white",children:["Soluciones",e.jsx("br",{}),"eficientes"]}),e.jsx("br",{}),e.jsx("span",{className:"servicios-intro__title-red",children:"para tu proyecto."})]}),e.jsx("p",{className:"servicios-intro__desc",children:"Ofrecemos soluciones eficientes para hacer realidad tus proyectos inmobiliarios con la más alta calidad y profesionalismo."})]})}),e.jsx("ul",{className:"servicios-collage",children:C.map((i,o)=>e.jsxs("li",{className:"servicios-panel",children:[e.jsx("img",{src:i.img,srcSet:i.srcSet,sizes:A,width:i.width,height:i.height,alt:i.alt,className:"servicios-panel__img",style:{objectPosition:i.objectPosition},loading:"lazy",decoding:"async"}),o>0&&e.jsxs(e.Fragment,{children:[e.jsx("svg",{className:"servicios-panel__divider servicios-panel__divider--v","aria-hidden":"true",focusable:"false",children:e.jsx("line",{x1:"100%",y1:"0",x2:"0",y2:"100%"})}),e.jsx("svg",{className:"servicios-panel__divider servicios-panel__divider--h","aria-hidden":"true",focusable:"false",children:e.jsx("line",{x1:"0",y1:"100%",x2:"100%",y2:"0"})})]}),e.jsxs("div",{className:"servicios-panel__content",children:[e.jsx("span",{className:"servicios-panel__number","aria-hidden":"true",children:i.number}),e.jsx("h3",{className:"servicios-panel__title",children:i.title}),e.jsx("p",{className:"servicios-panel__desc",children:i.description})]})]},i.number))})]})]})}const D=`
/* ===== VARIABLES ===== */
.servicios-section {
  --srv-red: #DE0309;
  --srv-red-text: #FF5A5F; /* lighter red so small text keeps 4.5:1 contrast on the dark panel */
  --srv-white: #FFFFFF;
  --srv-dark: #071722;
  --srv-text-secondary: #B8C0C8;
  --srv-panel-height: clamp(620px, 52vw, 900px);
  --srv-skew: calc(var(--srv-panel-height) * 0.2); /* horizontal run of the vertical diagonals */
  --srv-skew-y: 36px;     /* vertical run of the mobile diagonals */
  --srv-divider: 2px;
}

/* ===== SECTION LAYOUT ===== */
.servicios-section {
  display: flex;
  width: 100%;
  overflow: hidden;
  min-height: var(--srv-panel-height);
  background-color: var(--srv-dark);
  font-family: var(--font-sans);
}

/* ===== INTRO PANEL ===== */
.servicios-intro {
  width: 32%;
  min-width: 300px;
  flex-shrink: 0;
  background: var(--srv-dark) url('/plano-arquitectonico-azul.webp') center / cover no-repeat;
  display: flex;
  align-items: center;
  /* the first photo overlaps the lower right corner along the diagonal */
  padding: 3.5rem calc(var(--srv-skew) * 0.6 + 1rem) 3.5rem 2.5rem;
}

.servicios-intro__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.5rem;
  max-width: 360px;
}

/* Label */
.servicios-intro__label {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0;
}

.servicios-intro__label-text {
  color: var(--srv-red-text);
  font-size: 0.7rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  white-space: nowrap;
}

.servicios-intro__label-line {
  display: block;
  width: 60px;
  height: 1px;
  background-color: var(--srv-red);
}

/* Title */
.servicios-intro__title {
  font-size: clamp(2.2rem, 3.6vw, 3.6rem);
  font-weight: 800;
  line-height: 1.05;
  margin: 0;
  letter-spacing: -0.02em;
}

.servicios-intro__title-white {
  color: var(--srv-white);
}

.servicios-intro__title-red {
  color: var(--srv-red);
}

/* Description */
.servicios-intro__desc {
  color: var(--srv-text-secondary);
  font-size: 0.9rem;
  line-height: 1.7;
  max-width: 300px;
  margin: 0;
}

/* ===== COLLAGE ===== */
.servicios-collage {
  display: flex;
  flex: 1;
  list-style: none;
  margin: 0;
  padding: 0;
  min-height: var(--srv-panel-height);
}

/* ===== INDIVIDUAL PANEL ===== */
.servicios-panel {
  position: relative;
  flex: 1;
  overflow: hidden;
}

/* Every panel overlaps the one before it (the first one overlaps the intro) and is cut diagonally */
.servicios-panel {
  margin-left: calc(-1 * var(--srv-skew));
  clip-path: polygon(var(--srv-skew) 0, 100% 0, 100% 100%, 0 100%);
}

.servicios-panel__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

/* Bottom shade, only as strong as the text needs */
.servicios-panel::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(
    to bottom,
    rgba(4, 12, 20, 0) 35%,
    rgba(4, 12, 20, 0.55) 62%,
    rgba(4, 12, 20, 0.92) 100%
  );
  pointer-events: none;
}

/* Diagonal separator — the stroke is centered on the clip edge, so half of it shows */
.servicios-panel__divider {
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  overflow: visible;
  pointer-events: none;
  stroke: var(--srv-white);
  stroke-width: calc(var(--srv-divider) * 2);
}

.servicios-panel__divider--v {
  width: var(--srv-skew);
  height: 100%;
}

.servicios-panel__divider--h {
  display: none;
  width: 100%;
  height: var(--srv-skew-y);
}

/* Text content */
.servicios-panel__content {
  position: absolute;
  top: 62%; /* same start on every panel so 01/02/03 line up */
  left: 0;
  right: 0;
  /* left: clear the diagonal at text height; right: clear the next panel's overlap */
  padding: 2.5rem calc(var(--srv-skew) + 1rem) 3rem calc(var(--srv-skew) * 0.4 + 1.25rem);
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.servicios-panel:last-child .servicios-panel__content {
  padding-right: 1.8rem;
}

.servicios-panel__number {
  color: var(--srv-red);
  font-size: 2.2rem;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.02em;
}

.servicios-panel__title {
  color: var(--srv-white);
  font-size: 1.5rem;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
}

.servicios-panel__desc {
  color: rgba(255, 255, 255, 0.85);
  font-size: 0.85rem;
  line-height: 1.6;
  margin: 0.25rem 0 0;
  max-width: 280px;
}

/* ===== RESPONSIVE: TABLET ===== */
@media (max-width: 1023px) {
  .servicios-section {
    --srv-panel-height: 420px;
    --srv-skew: 36px;
  }

  .servicios-section {
    flex-direction: column;
    min-height: auto;
  }

  .servicios-intro {
    width: 100%;
    min-width: unset;
    justify-content: center;
    padding: 3rem 2rem;
    min-height: 320px;
  }

  /* The intro sits above the photos here, so the first photo starts straight */
  .servicios-panel:first-child {
    margin-left: 0;
    clip-path: none;
  }

  .servicios-intro__content {
    max-width: 600px;
    text-align: center;
    align-items: center;
  }

  .servicios-intro__label {
    justify-content: center;
  }

  .servicios-intro__title {
    font-size: clamp(2rem, 5vw, 3rem);
  }

  .servicios-intro__desc {
    max-width: 480px;
  }

  .servicios-panel__content {
    top: auto;
    bottom: 0;
    padding: 1.5rem calc(1.2rem + var(--srv-skew)) 1.5rem 1.2rem;
  }

  .servicios-panel + .servicios-panel .servicios-panel__content {
    padding-left: calc(1.2rem + var(--srv-skew) / 2);
  }

  .servicios-panel:last-child .servicios-panel__content {
    padding-right: 1.2rem;
  }

  .servicios-panel__number {
    font-size: 1.8rem;
  }

  .servicios-panel__title {
    font-size: 1.25rem;
  }

  .servicios-panel__desc {
    font-size: 0.8rem;
  }
}

/* ===== RESPONSIVE: MOBILE ===== */
@media (max-width: 767px) {
  .servicios-intro {
    padding: 2.5rem 1rem;
    min-height: 280px;
  }

  .servicios-intro__title {
    font-size: 2rem;
  }

  .servicios-intro__desc {
    font-size: 0.85rem;
  }

  .servicios-collage {
    flex-direction: column;
    min-height: auto;
  }

  .servicios-panel {
    flex: none;
    height: 320px;
  }

  /* Stacked panels overlap vertically and are cut by a gentle diagonal */
  .servicios-panel + .servicios-panel {
    margin-left: 0;
    margin-top: calc(-1 * var(--srv-skew-y));
    clip-path: polygon(0 var(--srv-skew-y), 100% 0, 100% 100%, 0 100%);
  }

  .servicios-panel__divider--v {
    display: none;
  }

  .servicios-panel__divider--h {
    display: block;
  }

  .servicios-panel__content,
  .servicios-panel + .servicios-panel .servicios-panel__content,
  .servicios-panel:last-child .servicios-panel__content {
    padding: 1.5rem 1rem;
  }

  .servicios-panel__number {
    font-size: 2rem;
  }

  .servicios-panel__title {
    font-size: 1.4rem;
  }

  .servicios-panel__desc {
    font-size: 0.85rem;
    max-width: 100%;
  }
}

/* ===== LARGE SCREENS ===== */
@media (min-width: 1400px) {
  .servicios-intro {
    padding-top: 4rem;
    padding-bottom: 4rem;
    padding-left: 3rem;
  }

  .servicios-panel__number {
    font-size: 2.6rem;
  }

  .servicios-panel__title {
    font-size: 1.7rem;
  }

  .servicios-panel__desc {
    font-size: 0.9rem;
  }
}
`,P=[{icon:y,label:["Diseño"]},{icon:j,label:["Construcción","de alta calidad"]},{icon:u,label:["Desarrollo","con visión"]}],h="M398 6C250 18 118 118 74 290 54 368 58 446 74 514 70 440 80 366 108 300 164 168 274 72 398 6Z";function T(){const i=()=>{var o;return(o=document.getElementById("proyectos"))==null?void 0:o.scrollIntoView({behavior:"smooth"})};return e.jsxs("section",{id:"inicio",className:"hero","aria-labelledby":"hero-title",children:[e.jsx("style",{children:O}),e.jsxs("div",{className:"hero__media",children:[e.jsx("img",{src:"/hero/portada-1536.webp",srcSet:"/hero/portada-960.webp 960w, /hero/portada-1536.webp 1536w",sizes:"(max-width: 1023px) 100vw, 62vw",width:1536,height:1024,alt:"Residencia contemporánea de concreto y madera iluminada al atardecer",className:"hero__img",fetchPriority:"high",decoding:"async"}),e.jsx("svg",{className:"hero__swoosh hero__swoosh--media",viewBox:"0 0 400 520","aria-hidden":"true",focusable:"false",children:e.jsx("path",{d:h})})]}),e.jsxs("div",{className:"hero__inner",children:[e.jsxs("div",{className:"hero__content",children:[e.jsxs("p",{className:"hero__eyebrow",children:[e.jsx("span",{children:"Diseño"}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:"Construcción"}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:"Desarrollo"}),e.jsx("span",{className:"hero__eyebrow-line","aria-hidden":"true"})]}),e.jsxs("h1",{id:"hero-title",className:"hero__title",children:["Construimos espacios que ",e.jsx("span",{className:"hero__title-red",children:"trascienden."})]}),e.jsx("p",{className:"hero__desc",children:"Diseñamos, construimos y desarrollamos proyectos que mejoran vidas, creando espacios funcionales, estéticos y con valor a largo plazo."}),e.jsxs("div",{className:"hero__actions",children:[e.jsxs("button",{type:"button",className:"hero__btn hero__btn--primary",onClick:i,children:["Conoce nuestros proyectos",e.jsx(l,{"aria-hidden":"true",className:"hero__btn-icon"})]}),e.jsx("a",{href:v,target:"_blank",rel:"noopener noreferrer",className:"hero__btn hero__btn--secondary",children:"Cotiza tu proyecto"})]}),e.jsx("ul",{className:"hero__features",children:P.map(({icon:o,label:t})=>e.jsxs("li",{className:"hero__feature",children:[e.jsx(o,{"aria-hidden":"true",className:"hero__feature-icon",strokeWidth:1.6}),e.jsxs("span",{children:[t[0],t[1]&&e.jsxs(e.Fragment,{children:[e.jsx("br",{}),t[1]]})]})]},t[0]))})]}),e.jsx("div",{className:"hero__swoosh-slot","aria-hidden":"true",children:e.jsx("svg",{className:"hero__swoosh",viewBox:"0 0 400 520",focusable:"false",children:e.jsx("path",{d:h})})})]})]})}const O=`
.hero {
  --hero-red: #D0101B;
  --hero-red-deep: #A90C14;
  --hero-ink: #13213A;
  --hero-text: #4A5260;
  --hero-text-w: 600px;
  position: relative;
  isolation: isolate;
  overflow: hidden;
  min-height: min(100svh, 900px);
  padding-top: var(--nav-h, 76px);
  display: flex;
  align-items: center;
  background: linear-gradient(180deg, #FFFFFF 0%, #F5F5F6 100%);
  font-family: var(--font-sans);
  color: var(--hero-ink);
}

/* ===== MEDIA (right) ===== */
.hero__media {
  position: absolute;
  top: var(--nav-h, 76px);
  right: 0;
  bottom: 0;
  width: 62%;
  z-index: 0;
}

.hero__img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  object-position: 62% 50%;
  /* fade the left edge into the page */
  -webkit-mask-image: linear-gradient(to right, transparent 0%, #000 26%);
  mask-image: linear-gradient(to right, transparent 0%, #000 26%);
}

.hero__swoosh {
  display: block;
  fill: var(--hero-red);
  pointer-events: none;
}

/* Only used by the stacked (tablet/mobile) layout */
.hero__swoosh--media {
  display: none;
}

/* ===== CONTENT (left) + SWOOSH COLUMN ===== */
/* Two columns: the text column has a fixed maximum and the swoosh sits in the second one,
   separated by a column gap, so it cannot overlap the text or buttons at any size. */
.hero__inner {
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1rem, 3vw, 2.5rem);
  display: grid;
  grid-template-columns: minmax(0, var(--hero-text-w)) minmax(0, 1fr);
  column-gap: clamp(2.5rem, 4vw, 4.5rem);
}

.hero__swoosh-slot {
  position: relative;
}

/* Smaller and raised toward the top-left of its column; the column gap still keeps it off the text */
.hero__swoosh-slot .hero__swoosh {
  position: absolute;
  top: -6%;
  left: -1rem;
  height: 62%;
  width: auto;
  max-width: 100%;
}

.hero__content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1.6rem;
}

.hero__eyebrow {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.6rem;
  margin: 0;
  color: var(--hero-red);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.hero__eyebrow-line {
  display: block;
  width: 48px;
  height: 1px;
  margin-left: 0.4rem;
  background: var(--hero-red);
}

.hero__title {
  margin: 0;
  font-size: clamp(2.4rem, 5.2vw, 4.6rem);
  font-weight: 700;
  line-height: 1.04;
  letter-spacing: -0.025em;
  color: var(--hero-ink);
}

.hero__title-red {
  display: block;
  color: var(--hero-red);
  font-weight: 800;
}

.hero__desc {
  margin: 0;
  max-width: 30rem;
  color: var(--hero-text);
  font-size: clamp(1rem, 1.3vw, 1.15rem);
  font-weight: 500;
  line-height: 1.6;
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: 1rem;
  padding-top: 0.25rem;
}

.hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  min-height: 52px;
  padding: 0 1.6rem;
  border-radius: 2px;
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease, border-color 0.2s ease;
}

.hero__btn--primary {
  border: 1px solid var(--hero-red);
  background: var(--hero-red);
  color: #FFFFFF;
}

.hero__btn--primary:hover {
  background: var(--hero-red-deep);
  border-color: var(--hero-red-deep);
}

.hero__btn--secondary {
  border: 1px solid var(--hero-ink);
  background: #FFFFFF;
  color: var(--hero-ink);
}

.hero__btn--secondary:hover {
  background: var(--hero-ink);
  color: #FFFFFF;
}

.hero__btn:focus-visible {
  outline: 2px solid var(--hero-ink);
  outline-offset: 3px;
}

.hero__btn-icon {
  width: 16px;
  height: 16px;
}

/* Features strip */
.hero__features {
  list-style: none;
  margin: 1.25rem 0 0;
  padding: 1rem 0;
  display: grid;
  grid-template-columns: repeat(3, auto);
  gap: 2.25rem;
  background: rgba(255, 255, 255, 0.82);
  border-top: 1px solid rgba(19, 33, 58, 0.08);
}

.hero__feature {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--hero-ink);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.1em;
  line-height: 1.45;
  text-transform: uppercase;
}

.hero__feature-icon {
  flex-shrink: 0;
  width: 26px;
  height: 26px;
  color: var(--hero-red);
}

@media (prefers-reduced-motion: reduce) {
  .hero__btn {
    transition: none;
  }
}

/* Narrow desktop: give the text its own half so the swoosh never crosses it */
@media (min-width: 1024px) and (max-width: 1279px) {
  .hero__media {
    width: 54%;
  }

  .hero {
    --hero-text-w: 46vw;
  }

  .hero__eyebrow-line {
    display: none;
  }

  .hero__features {
    grid-template-columns: 1fr;
    gap: 0.75rem;
    padding: 1rem 0 0;
    background: transparent;
  }
}

/* ===== TABLET & MOBILE: photo on top, content below ===== */
@media (max-width: 1023px) {
  .hero {
    flex-direction: column;
    align-items: stretch;
    min-height: 0;
  }

  .hero__media {
    position: relative;
    top: auto;
    width: 100%;
    height: clamp(260px, 52vw, 460px);
  }

  .hero__img {
    object-position: 70% 50%;
    -webkit-mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000 72%, transparent 100%);
  }

  .hero__swoosh--media {
    display: block;
    position: absolute;
    top: 4%;
    left: -4%;
    width: 40%;
    height: auto;
    z-index: 1;
  }

  .hero__swoosh-slot {
    display: none;
  }

  .hero__inner {
    display: block;
    padding-top: 0.5rem;
    padding-bottom: 3rem;
  }

  .hero__content {
    max-width: 640px;
  }
}

@media (max-width: 600px) {
  .hero__title {
    font-size: clamp(2.1rem, 9.5vw, 2.6rem);
  }

  .hero__eyebrow {
    font-size: 0.64rem;
    letter-spacing: 0.22em;
  }

  .hero__eyebrow-line {
    display: none;
  }

  .hero__actions,
  .hero__btn {
    width: 100%;
  }

  .hero__features {
    grid-template-columns: 1fr;
    gap: 0.9rem;
    padding: 1.25rem 0 0;
    background: transparent;
  }
}
`;function M(){const i=n.useRef(null),[o,t]=n.useState(!1);return n.useEffect(()=>{const r=()=>{if(i.current){const s=i.current.getBoundingClientRect().top,a=window.innerHeight;t(s<=a)}};return window.addEventListener("scroll",r),()=>window.removeEventListener("scroll",r)},[]),e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        html {
          scroll-behavior: smooth;
        }
      `}),e.jsxs(g,{children:[e.jsx(T,{}),e.jsx(x,{}),e.jsx(L,{}),e.jsx(E,{})]})]})}export{M as default};
