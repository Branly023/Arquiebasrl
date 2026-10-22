"use client"

import type React from "react"
import { useId, useMemo, useState } from "react"
import { ArrowRight, RotateCcw, Search } from "lucide-react"
import CustomNavbar from "../Customnavbar"
import { fotoOptimizada, proyectosData, srcSetGaleria, type Proyecto } from "../data/ProyectosData"
import { useNavigate } from "react-router-dom"

interface Filtros {
  precioMin: string
  precioMax: string
  habitaciones: string
  banos: string
  busqueda: string
}

const FILTROS_VACIOS: Filtros = { precioMin: "", precioMax: "", habitaciones: "", banos: "", busqueda: "" }

const MINIMOS = ["1", "2", "3", "4", "5"]

const formatoUSD = new Intl.NumberFormat("es-DO", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
})

// Precios pueden ser un total (350000) o un texto por metro cuadrado ("1225 por m²")
const esPrecioPorM2 = (precio: string | number) => typeof precio === "string" && /m²|m2/i.test(precio)

const valorPrecio = (precio: string | number): number =>
  typeof precio === "number" ? precio : Number.parseFloat(precio.replace(/[^\d.]/g, ""))

const formatearPrecio = (precio: string | number): string => {
  const valor = valorPrecio(precio)
  if (Number.isNaN(valor)) return "Precio a consultar"
  return esPrecioPorM2(precio) ? `${formatoUSD.format(valor)} / m²` : formatoUSD.format(valor)
}

/* "Marina Blanca 13/14 playa nueva Romana, República Dominicana" → "Marina Blanca 13/14 playa nueva Romana" */
const ubicacionCorta = (ubicacion: string) => ubicacion.split(",")[0].trim()

const ProyectosConFiltros: React.FC = () => {
  const navigate = useNavigate()
  const ids = useId()
  const [filtros, setFiltros] = useState<Filtros>(FILTROS_VACIOS)

  const hayFiltros = Object.values(filtros).some(Boolean)

  const proyectosFiltrados = useMemo((): Proyecto[] => {
    const busqueda = filtros.busqueda.trim().toLowerCase()
    return proyectosData.filter((proyecto) => {
      // Los filtros de precio comparan precios totales; un precio por m² no se puede comparar y no se excluye
      const precioTotal = esPrecioPorM2(proyecto.precio) ? Number.NaN : valorPrecio(proyecto.precio)
      if (filtros.precioMin && !Number.isNaN(precioTotal) && Number(filtros.precioMin) > precioTotal) return false
      if (filtros.precioMax && !Number.isNaN(precioTotal) && Number(filtros.precioMax) < precioTotal) return false

      // Habitaciones y baños son mínimos ("3+" incluye 3, 4, 5…)
      if (filtros.habitaciones && proyecto.habitaciones < Number(filtros.habitaciones)) return false
      if (filtros.banos && proyecto.banos < Number(filtros.banos)) return false

      if (busqueda) {
        return [proyecto.nombre, proyecto.ubicacion, proyecto.tipo].some((t) => t.toLowerCase().includes(busqueda))
      }
      return true
    })
  }, [filtros])

  const actualizarFiltro = (campo: keyof Filtros, valor: string) => setFiltros((prev) => ({ ...prev, [campo]: valor }))

  /* Same state payload as the home section, so the detail page receives every field */
  const abrirProyecto = (proyecto: Proyecto) => {
    const { imagenPrincipal, imagenesInteriores, ...caracteristicas } = proyecto
    navigate(`/proyectos/${proyecto.id}`, { state: { imagenPrincipal, imagenesInteriores, caracteristicas } })
  }

  return (
    <CustomNavbar>
      <style>{verTodosStyles}</style>

      <div className="vt">
        <div className="vt__inner">
          {/* ─── Encabezado ─── */}
          <header className="vt__header">
            <p className="vt__eyebrow">
              <span>Catálogo de proyectos</span>
              <span className="vt__eyebrow-line" aria-hidden="true" />
            </p>
            <h1 className="vt__title">
              Encuentra tu <span className="vt__title-red">villa ideal.</span>
            </h1>
            <p className="vt__desc">
              Explora nuestra colección de villas y residencias. Filtra por precio, habitaciones o ubicación para
              encontrar la propiedad perfecta para ti.
            </p>
          </header>

          {/* ─── Filtros ─── */}
          <form className="vt__filters" role="search" aria-label="Filtrar proyectos" onSubmit={(e) => e.preventDefault()}>
            <div className="vt__field vt__field--search">
              <label htmlFor={`${ids}-q`}>Buscar</label>
              <div className="vt__search">
                <Search aria-hidden="true" />
                <input
                  id={`${ids}-q`}
                  type="search"
                  placeholder="Nombre, ubicación o tipo"
                  value={filtros.busqueda}
                  onChange={(e) => actualizarFiltro("busqueda", e.target.value)}
                />
              </div>
            </div>

            <div className="vt__field">
              <label htmlFor={`${ids}-hab`}>Habitaciones</label>
              <select
                id={`${ids}-hab`}
                value={filtros.habitaciones}
                onChange={(e) => actualizarFiltro("habitaciones", e.target.value)}
              >
                <option value="">Todas</option>
                {MINIMOS.map((n) => (
                  <option key={n} value={n}>
                    {n}+
                  </option>
                ))}
              </select>
            </div>

            <div className="vt__field">
              <label htmlFor={`${ids}-ban`}>Baños</label>
              <select id={`${ids}-ban`} value={filtros.banos} onChange={(e) => actualizarFiltro("banos", e.target.value)}>
                <option value="">Todos</option>
                {MINIMOS.map((n) => (
                  <option key={n} value={n}>
                    {n}+
                  </option>
                ))}
              </select>
            </div>

            <div className="vt__field">
              <label htmlFor={`${ids}-min`}>Precio mínimo (US$)</label>
              <input
                id={`${ids}-min`}
                type="number"
                inputMode="numeric"
                min={0}
                step={10000}
                placeholder="Sin mínimo"
                value={filtros.precioMin}
                onChange={(e) => actualizarFiltro("precioMin", e.target.value)}
              />
            </div>

            <div className="vt__field">
              <label htmlFor={`${ids}-max`}>Precio máximo (US$)</label>
              <input
                id={`${ids}-max`}
                type="number"
                inputMode="numeric"
                min={0}
                step={10000}
                placeholder="Sin máximo"
                value={filtros.precioMax}
                onChange={(e) => actualizarFiltro("precioMax", e.target.value)}
              />
            </div>
          </form>

          {/* ─── Resultados ─── */}
          <div className="vt__bar">
            <p className="vt__count" role="status" aria-live="polite">
              {proyectosFiltrados.length} de {proyectosData.length} proyectos
            </p>
            {hayFiltros && (
              <button type="button" className="vt__clear" onClick={() => setFiltros(FILTROS_VACIOS)}>
                <RotateCcw aria-hidden="true" />
                Limpiar filtros
              </button>
            )}
          </div>

          {proyectosFiltrados.length > 0 ? (
            <ul className="vt__grid">
              {proyectosFiltrados.map((p) => (
                <li key={p.id} className="vt-card">
                  <a
                    href={`/proyectos/${p.id}`}
                    className="vt-card__link"
                    onClick={(e) => {
                      /* keep new-tab / modified clicks as normal links */
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return
                      e.preventDefault()
                      abrirProyecto(p)
                    }}
                  >
                    <div className="vt-card__media">
                      <img
                        src={fotoOptimizada(p.imagenPrincipal, "thumb")}
                        srcSet={srcSetGaleria(p.imagenPrincipal)}
                        sizes="(max-width: 767px) 100vw, (max-width: 1023px) 50vw, 33vw"
                        alt={`${p.nombre}, ${p.tipo.toLowerCase()} en ${ubicacionCorta(p.ubicacion)}`}
                        width={720}
                        height={480}
                        loading="lazy"
                        decoding="async"
                      />
                      <span className="vt-card__estado">{p.estado.replace("-", " · ")}</span>
                    </div>

                    <div className="vt-card__body">
                      <p className="vt-card__tipo">{p.tipo}</p>
                      <h2 className="vt-card__name">{p.nombre}</h2>
                      <p className="vt-card__place">{ubicacionCorta(p.ubicacion)}</p>

                      <p className="vt-card__specs">
                        <span>{p.habitaciones} hab.</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.banos} baños</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.garaje ? `${p.garaje} garaje${p.garaje > 1 ? "s" : ""}` : "Sin garaje"}</span>
                        <span aria-hidden="true">·</span>
                        <span>{p.area.trim()}</span>
                      </p>

                      <div className="vt-card__foot">
                        <span className="vt-card__price">{formatearPrecio(p.precio)}</span>
                        <span className="vt-card__more">
                          Ver proyecto
                          <ArrowRight aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <div className="vt__empty">
              <h2>No hay proyectos con esos criterios</h2>
              <p>Prueba a ampliar el rango de precio o a reducir el número de habitaciones o baños.</p>
              <button type="button" className="vt__btn" onClick={() => setFiltros(FILTROS_VACIOS)}>
                <RotateCcw aria-hidden="true" />
                Limpiar filtros
              </button>
            </div>
          )}
        </div>
      </div>
    </CustomNavbar>
  )
}

/* ───────────────── Styles ───────────────── */

const verTodosStyles = `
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
`

export default ProyectosConFiltros
