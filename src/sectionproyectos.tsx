"use client"

import { useMemo } from "react"
import { useNavigate } from "react-router-dom"
import { ArrowRight } from "lucide-react"
import { proyectosData, srcSetGaleria, type Proyecto } from "./data/ProyectosData"

/* ───────────────── Data ───────────────── */

const FEATURED_COUNT = 3

/* Featured projects: those flagged `destacado` if the data ever has the flag,
   otherwise the first three in their current order. The rest stay in the full catalog. */
const pickFeatured = (list: Proyecto[]) => {
  const flagged = list.filter((p) => (p as Proyecto & { destacado?: boolean }).destacado)
  return (flagged.length ? flagged : list).slice(0, FEATURED_COUNT)
}

const ARC_PATH =
  "M2 6C150 18 282 118 326 290 346 368 342 446 326 514 330 440 320 366 292 300 236 168 126 72 2 6Z"


const estadoLabel =(estado: string) => estado.replace("-", " · ")

/* "Marina Blanca 13/14 playa nueva Romana, República Dominicana" → "Marina Blanca 13/14 playa nueva Romana" */
const shortLocation = (ubicacion: string) => ubicacion.split(",")[0].trim()

/* ───────────────── Component ───────────────── */

export default function ProyectosSection() {
  const navigate = useNavigate()
  const featured = useMemo(() => pickFeatured(proyectosData), [])

  /* Same state payload as before, so the detail page keeps receiving its data */
  const openProject = (proyecto: Proyecto) => {
    navigate(`/proyectos/${proyecto.id}`, {
      state: {
        imagenPrincipal: proyecto.imagenPrincipal,
        imagenesInteriores: proyecto.imagenesInteriores,
        caracteristicas: {
          nombre: proyecto.nombre,
          tipo: proyecto.tipo,
          estado: proyecto.estado,
          ubicacion: proyecto.ubicacion,
          precio: proyecto.precio,
          habitaciones: proyecto.habitaciones,
          banos: proyecto.banos,
          garaje: proyecto.garaje,
          area: proyecto.area,
          amenidades: proyecto.amenidades,
          descripcion: proyecto.descripcion,
        },
      },
    })
  }

  return (
    <section id="proyectos" className="proj" aria-labelledby="proyectos-title">
      <style>{proyectosStyles}</style>

      {/* Red arc — mobile: top-right corner of the section */}
      <svg className="proj__arc proj__arc--corner" viewBox="0 0 400 520" aria-hidden="true" focusable="false">
        <path d={ARC_PATH} />
      </svg>

      <div className="proj__inner">
        <div className="proj__head">
          <header className="proj__header">
            <p className="proj__eyebrow">
              <span>Proyectos</span>
              <span className="proj__eyebrow-line" aria-hidden="true" />
            </p>
            <h2 id="proyectos-title" className="proj__title">
              Obras que hablan <span className="proj__title-red">por nosotros.</span>
            </h2>
            <p className="proj__desc">
              Descubre las villas y residencias que hemos construido con pasión, dedicación y los más
              altos estándares de calidad.
            </p>
          </header>
        </div>

        <ul className="proj__grid">
          {featured.map((p, idx) => {
            return (
              <li key={p.id} className={`proj-card${idx === 0 ? " proj-card--lead" : ""}`}>
                <a
                  href={`/proyectos/${p.id}`}
                  className="proj-card__link"
                  onClick={(e) => {
                    /* keep new-tab / modified clicks as normal links */
                    if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                    e.preventDefault()
                    openProject(p)
                  }}
                >
                  <div className="proj-card__media">
                    <img
                      src={p.imagenPrincipal}
                      srcSet={srcSetGaleria(p.imagenPrincipal)}
                      sizes={idx === 0 ? "(max-width: 1023px) 100vw, 58vw" : "(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 40vw"}
                      alt={`${p.nombre}, ${p.tipo.toLowerCase()} en ${shortLocation(p.ubicacion)}`}
                      width={1280}
                      height={853}
                      className="proj-card__img"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="proj-card__body">
                    <span className="proj-card__estado">{estadoLabel(p.estado)}</span>
                    <h3 className="proj-card__name">{p.nombre}</h3>
                    <p className="proj-card__place">{shortLocation(p.ubicacion)}</p>
                    <p className="proj-card__specs">
                      <span>{p.habitaciones} hab.</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.banos} baños</span>
                      <span aria-hidden="true">·</span>
                      <span>{p.area.trim()}</span>
                    </p>
                    <span className="proj-card__more">
                      Ver proyecto
                      <ArrowRight aria-hidden="true" className="proj-card__more-icon" />
                    </span>
                  </div>
                </a>
              </li>
            )
          })}
        </ul>

        <div className="proj__footer">
          <p className="proj__count">
            {featured.length} de {proyectosData.length} proyectos
          </p>
          <a
            href="/proyectos/all"
            className="proj__all"
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
              e.preventDefault()
              navigate("/proyectos/all")
            }}
          >
            Ver todos los proyectos
            <ArrowRight aria-hidden="true" className="proj__all-icon" />
          </a>
        </div>
      </div>
    </section>
  )
}

/* ───────────────── Styles ───────────────── */

const proyectosStyles = `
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
`
