import{u as N,r as m,j as e}from"./index-OyY7qxEI.js";import{c as x,p,C as F,s as y,f as k,A as C}from"./ProyectosData-Bvy-TXW3.js";/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],h=x("rotate-ccw",S);/**
 * @license lucide-react v0.513.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z=[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]],$=x("search",z),v={precioMin:"",precioMax:"",habitaciones:"",banos:"",busqueda:""},_=["1","2","3","4","5"],u=new Intl.NumberFormat("es-DO",{style:"currency",currency:"USD",minimumFractionDigits:0,maximumFractionDigits:0}),f=s=>typeof s=="string"&&/m²|m2/i.test(s),b=s=>typeof s=="number"?s:Number.parseFloat(s.replace(/[^\d.]/g,"")),E=s=>{const i=b(s);return Number.isNaN(i)?"Precio a consultar":f(s)?`${u.format(i)} / m²`:u.format(i)},g=s=>s.split(",")[0].trim(),I=()=>{const s=N(),i=m.useId(),[a,c]=m.useState(v),w=Object.values(a).some(Boolean),l=m.useMemo(()=>{const r=a.busqueda.trim().toLowerCase();return p.filter(t=>{const n=f(t.precio)?Number.NaN:b(t.precio);return a.precioMin&&!Number.isNaN(n)&&Number(a.precioMin)>n||a.precioMax&&!Number.isNaN(n)&&Number(a.precioMax)<n||a.habitaciones&&t.habitaciones<Number(a.habitaciones)||a.banos&&t.banos<Number(a.banos)?!1:r?[t.nombre,t.ubicacion,t.tipo].some(d=>d.toLowerCase().includes(r)):!0})},[a]),o=(r,t)=>c(n=>({...n,[r]:t})),j=r=>{const{imagenPrincipal:t,imagenesInteriores:n,...d}=r;s(`/proyectos/${r.id}`,{state:{imagenPrincipal:t,imagenesInteriores:n,caracteristicas:d}})};return e.jsxs(F,{children:[e.jsx("style",{children:M}),e.jsx("div",{className:"vt",children:e.jsxs("div",{className:"vt__inner",children:[e.jsxs("header",{className:"vt__header",children:[e.jsxs("p",{className:"vt__eyebrow",children:[e.jsx("span",{children:"Catálogo de proyectos"}),e.jsx("span",{className:"vt__eyebrow-line","aria-hidden":"true"})]}),e.jsxs("h1",{className:"vt__title",children:["Encuentra tu ",e.jsx("span",{className:"vt__title-red",children:"villa ideal."})]}),e.jsx("p",{className:"vt__desc",children:"Explora nuestra colección de villas y residencias. Filtra por precio, habitaciones o ubicación para encontrar la propiedad perfecta para ti."})]}),e.jsxs("form",{className:"vt__filters",role:"search","aria-label":"Filtrar proyectos",onSubmit:r=>r.preventDefault(),children:[e.jsxs("div",{className:"vt__field vt__field--search",children:[e.jsx("label",{htmlFor:`${i}-q`,children:"Buscar"}),e.jsxs("div",{className:"vt__search",children:[e.jsx($,{"aria-hidden":"true"}),e.jsx("input",{id:`${i}-q`,type:"search",placeholder:"Nombre, ubicación o tipo",value:a.busqueda,onChange:r=>o("busqueda",r.target.value)})]})]}),e.jsxs("div",{className:"vt__field",children:[e.jsx("label",{htmlFor:`${i}-hab`,children:"Habitaciones"}),e.jsxs("select",{id:`${i}-hab`,value:a.habitaciones,onChange:r=>o("habitaciones",r.target.value),children:[e.jsx("option",{value:"",children:"Todas"}),_.map(r=>e.jsxs("option",{value:r,children:[r,"+"]},r))]})]}),e.jsxs("div",{className:"vt__field",children:[e.jsx("label",{htmlFor:`${i}-ban`,children:"Baños"}),e.jsxs("select",{id:`${i}-ban`,value:a.banos,onChange:r=>o("banos",r.target.value),children:[e.jsx("option",{value:"",children:"Todos"}),_.map(r=>e.jsxs("option",{value:r,children:[r,"+"]},r))]})]}),e.jsxs("div",{className:"vt__field",children:[e.jsx("label",{htmlFor:`${i}-min`,children:"Precio mínimo (US$)"}),e.jsx("input",{id:`${i}-min`,type:"number",inputMode:"numeric",min:0,step:1e4,placeholder:"Sin mínimo",value:a.precioMin,onChange:r=>o("precioMin",r.target.value)})]}),e.jsxs("div",{className:"vt__field",children:[e.jsx("label",{htmlFor:`${i}-max`,children:"Precio máximo (US$)"}),e.jsx("input",{id:`${i}-max`,type:"number",inputMode:"numeric",min:0,step:1e4,placeholder:"Sin máximo",value:a.precioMax,onChange:r=>o("precioMax",r.target.value)})]})]}),e.jsxs("div",{className:"vt__bar",children:[e.jsxs("p",{className:"vt__count",role:"status","aria-live":"polite",children:[l.length," de ",p.length," proyectos"]}),w&&e.jsxs("button",{type:"button",className:"vt__clear",onClick:()=>c(v),children:[e.jsx(h,{"aria-hidden":"true"}),"Limpiar filtros"]})]}),l.length>0?e.jsx("ul",{className:"vt__grid",children:l.map(r=>e.jsx("li",{className:"vt-card",children:e.jsxs("a",{href:`/proyectos/${r.id}`,className:"vt-card__link",onClick:t=>{t.metaKey||t.ctrlKey||t.shiftKey||t.button!==0||(t.preventDefault(),j(r))},children:[e.jsxs("div",{className:"vt-card__media",children:[e.jsx("img",{src:k(r.imagenPrincipal,"thumb"),srcSet:y(r.imagenPrincipal),sizes:"(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw",alt:`${r.nombre}, ${r.tipo.toLowerCase()} en ${g(r.ubicacion)}`,width:720,height:480,loading:"lazy",decoding:"async"}),e.jsx("span",{className:"vt-card__estado",children:r.estado.replace("-"," · ")})]}),e.jsxs("div",{className:"vt-card__body",children:[e.jsx("p",{className:"vt-card__tipo",children:r.tipo}),e.jsx("h2",{className:"vt-card__name",children:r.nombre}),e.jsx("p",{className:"vt-card__place",children:g(r.ubicacion)}),e.jsxs("p",{className:"vt-card__specs",children:[e.jsxs("span",{children:[r.habitaciones," hab."]}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsxs("span",{children:[r.banos," baños"]}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:r.garaje?`${r.garaje} garaje${r.garaje>1?"s":""}`:"Sin garaje"}),e.jsx("span",{"aria-hidden":"true",children:"·"}),e.jsx("span",{children:r.area.trim()})]}),e.jsxs("div",{className:"vt-card__foot",children:[e.jsx("span",{className:"vt-card__price",children:E(r.precio)}),e.jsxs("span",{className:"vt-card__more",children:["Ver proyecto",e.jsx(C,{"aria-hidden":"true"})]})]})]})]})},r.id))}):e.jsxs("div",{className:"vt__empty",children:[e.jsx("h2",{children:"No hay proyectos con esos criterios"}),e.jsx("p",{children:"Prueba a ampliar el rango de precio o a reducir el número de habitaciones o baños."}),e.jsxs("button",{type:"button",className:"vt__btn",onClick:()=>c(v),children:[e.jsx(h,{"aria-hidden":"true"}),"Limpiar filtros"]})]})]})})]})},M=`
.vt {
  --vt-red: #D0101B;
  --vt-red-deep: #A90C14;
  --vt-ink: #0E0E10;
  --vt-text: #4B4F57;
  --vt-muted: #6B7079;
  --vt-line: rgba(14, 14, 16, 0.12);
  --vt-tint: #F5F5F6;
  min-height: 100vh;
  padding-top: var(--nav-h, 76px);
  background: #FFFFFF;
  color: var(--vt-ink);
  font-family: var(--font-sans);
}

.vt__inner {
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(2.5rem, 5vw, 4.5rem) clamp(1rem, 3vw, 2.5rem) clamp(3rem, 6vw, 5rem);
}

/* ===== HEADER ===== */
.vt__header {
  max-width: 680px;
  margin-bottom: clamp(2rem, 4vw, 3rem);
}

.vt__eyebrow {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0 0 1.25rem;
  color: var(--vt-red);
  font-size: 0.72rem;
  font-weight: 700;
  letter-spacing: 0.28em;
  text-transform: uppercase;
}

.vt__eyebrow-line {
  display: block;
  width: 48px;
  height: 1px;
  background: var(--vt-red);
}

.vt__title {
  margin: 0 0 1.1rem;
  font-size: clamp(2.2rem, 4.4vw, 3.8rem);
  font-weight: 700;
  line-height: 1.05;
  letter-spacing: -0.02em;
}

.vt__title-red {
  color: var(--vt-red);
  font-weight: 800;
}

.vt__desc {
  margin: 0;
  max-width: 34rem;
  color: var(--vt-text);
  font-size: clamp(1rem, 1.2vw, 1.1rem);
  font-weight: 500;
  line-height: 1.65;
}

/* ===== FILTERS ===== */
.vt__filters {
  display: grid;
  grid-template-columns: minmax(0, 2fr) repeat(4, minmax(0, 1fr));
  gap: 1rem;
  padding: 1.25rem;
  border: 1px solid var(--vt-line);
  border-radius: 6px;
  background: var(--vt-tint);
}

.vt__field {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
}

.vt__field label {
  color: var(--vt-muted);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.vt__field input,
.vt__field select {
  width: 100%;
  height: 46px;
  padding: 0 0.85rem;
  border: 1px solid var(--vt-line);
  border-radius: 4px;
  background: #FFFFFF;
  color: var(--vt-ink);
  font: inherit;
  font-size: 0.9rem;
  font-weight: 500;
  transition: border-color 0.2s ease;
}

.vt__field select {
  appearance: none;
  padding-right: 2.25rem;
  background: #FFFFFF url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%230E0E10' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E") right 0.85rem center no-repeat;
  cursor: pointer;
}

.vt__field input::placeholder {
  color: #9A9EA6;
}

.vt__field input:hover,
.vt__field select:hover {
  border-color: rgba(14, 14, 16, 0.3);
}

.vt__field input:focus-visible,
.vt__field select:focus-visible {
  outline: 2px solid var(--vt-red);
  outline-offset: 1px;
  border-color: var(--vt-red);
}

.vt__search {
  position: relative;
}

.vt__search svg {
  position: absolute;
  left: 0.85rem;
  top: 50%;
  width: 18px;
  height: 18px;
  transform: translateY(-50%);
  color: var(--vt-muted);
  pointer-events: none;
}

.vt__search input {
  padding-left: 2.6rem;
}

/* ===== RESULTS BAR ===== */
.vt__bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  min-height: 44px;
  margin: clamp(1.75rem, 3vw, 2.5rem) 0 1.25rem;
}

.vt__count {
  margin: 0;
  color: var(--vt-text);
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
}

.vt__clear,
.vt__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font: inherit;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  cursor: pointer;
}

.vt__clear {
  padding: 0.5rem 0;
  border: 0;
  border-bottom: 2px solid var(--vt-red);
  background: none;
  color: var(--vt-ink);
}

.vt__clear svg,
.vt__btn svg {
  width: 15px;
  height: 15px;
}

.vt__clear:focus-visible,
.vt__btn:focus-visible,
.vt-card__link:focus-visible {
  outline: 2px solid var(--vt-red);
  outline-offset: 3px;
}

/* ===== GRID ===== */
.vt__grid {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: clamp(1rem, 2vw, 1.75rem);
}

.vt-card__link {
  display: flex;
  flex-direction: column;
  height: 100%;
  border: 1px solid var(--vt-line);
  border-radius: 6px;
  overflow: hidden;
  background: #FFFFFF;
  color: var(--vt-ink);
  text-decoration: none;
  transition: border-color 0.2s ease, box-shadow 0.2s ease;
}

.vt-card__link:hover {
  border-color: rgba(14, 14, 16, 0.24);
  box-shadow: 0 14px 30px rgba(14, 14, 16, 0.08);
}

.vt-card__media {
  position: relative;
  aspect-ratio: 3 / 2;
  overflow: hidden; /* keeps the zoomed photo inside the card */
  background: var(--vt-tint);
}

.vt-card__media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.9s cubic-bezier(0.2, 0.7, 0.2, 1);
}

.vt-card__link:hover .vt-card__media img,
.vt-card__link:focus-visible .vt-card__media img {
  transform: scale(1.05);
}

.vt-card__estado {
  position: absolute;
  left: 1rem;
  top: 1rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.4rem 0.75rem;
  border-radius: 2px;
  background: rgba(14, 14, 16, 0.78);
  color: #FFFFFF;
  font-size: 0.6rem;
  font-weight: 700;
  letter-spacing: 0.18em;
  text-transform: uppercase;
}

.vt-card__estado::before {
  content: '';
  width: 14px;
  height: 2px;
  background: var(--vt-red);
}

.vt-card__body {
  display: flex;
  flex-direction: column;
  flex: 1;
  padding: 1.35rem 1.4rem 1.4rem;
}

.vt-card__tipo {
  margin: 0 0 0.4rem;
  color: var(--vt-red);
  font-size: 0.66rem;
  font-weight: 700;
  letter-spacing: 0.16em;
  text-transform: uppercase;
}

.vt-card__name {
  margin: 0 0 0.35rem;
  font-size: 1.3rem;
  font-weight: 700;
  line-height: 1.2;
}

.vt-card__place {
  margin: 0 0 0.9rem;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--vt-text);
  font-size: 0.88rem;
  font-weight: 500;
}

.vt-card__specs {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
  margin: 0 0 1.25rem;
  color: var(--vt-ink);
  font-size: 0.8rem;
  font-weight: 600;
}

.vt-card__foot {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid var(--vt-line);
}

.vt-card__price {
  color: var(--vt-red);
  font-family: var(--font-serif);
  font-size: 1.35rem;
  font-weight: 700;
  white-space: nowrap;
}

.vt-card__more {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 0.68rem;
  font-weight: 700;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  white-space: nowrap;
}

.vt-card__more svg {
  width: 14px;
  height: 14px;
  transition: transform 0.2s ease;
}

.vt-card__link:hover .vt-card__more svg {
  transform: translateX(3px);
}

/* ===== EMPTY STATE ===== */
.vt__empty {
  padding: clamp(3rem, 6vw, 4.5rem) 1.5rem;
  border: 1px dashed var(--vt-line);
  border-radius: 6px;
  text-align: center;
}

.vt__empty h2 {
  margin: 0 0 0.6rem;
  font-size: 1.4rem;
  font-weight: 700;
}

.vt__empty p {
  max-width: 28rem;
  margin: 0 auto 1.5rem;
  color: var(--vt-text);
  line-height: 1.6;
}

.vt__btn {
  min-height: 50px;
  padding: 0 1.5rem;
  border: 0;
  border-radius: 2px;
  background: var(--vt-ink);
  color: #FFFFFF;
  transition: background-color 0.2s ease;
}

.vt__btn:hover {
  background: var(--vt-red);
}

@media (prefers-reduced-motion: reduce) {
  .vt-card__media img,
  .vt-card__more svg,
  .vt-card__link,
  .vt__btn {
    transition: none;
  }

  .vt-card__link:hover .vt-card__media img,
  .vt-card__link:focus-visible .vt-card__media img {
    transform: none;
  }
}

/* ===== RESPONSIVE ===== */
@media (max-width: 1100px) {
  .vt__filters {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .vt__field--search {
    grid-column: 1 / -1;
  }
}

@media (max-width: 1023px) {
  .vt__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 767px) {
  .vt__grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 480px) {
  .vt__filters {
    grid-template-columns: 1fr;
    padding: 1rem;
  }
}
`;export{I as default};
