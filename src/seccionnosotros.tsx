import { useEffect, useRef, useState } from "react"
import { useNavigate } from "react-router-dom"

/* ───────────────── Data ───────────────── */

interface StatData {
  end: number
  prefix?: string
  suffix?: string
  label: string
}

const stats: StatData[] = [
  { end: 12, prefix: "+", label: "Años de experiencia" },
  { end: 18, prefix: "+", label: "Proyectos realizados" },
  { end: 5000, suffix: " m²", label: "Metros cuadrados construidos" },
]


/*
 * Both portraits are 1145×1374, but in the helmet photo the head sits lower and slightly larger.
 * Measured on the pupils and mouth: scale 0.965 and shift (-4.7px, -43.4px) put the helmet face
 * exactly over the base face. Expressed as % of the image box so it holds at any rendered size.
 */
const HELMET_ALIGN = "translate(-0.41%, -3.16%) scale(0.965)"

/* Where the lens rests when the cursor is elsewhere: beside the right shoulder, as a hint */
const LENS_REST = { x: 0.8, y: 0.36 }

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches

const formatNumber = (n: number) => n.toLocaleString("en-US")

/* ───────────────── Counter ───────────────── */

/* Renders the final value first; it only drops to 0 once it is sure the count-up can run */
function StatCounter({ end, prefix = "", suffix = "" }: StatData) {
  const ref = useRef<HTMLSpanElement>(null)
  const [value, setValue] = useState(end)

  useEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion() || !("IntersectionObserver" in window)) return

    let frame = 0
    setValue(0)
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const start = performance.now()
        const duration = 1600
        const tick = (now: number) => {
          const t = Math.min((now - start) / duration, 1)
          setValue(Math.round(end * (1 - Math.pow(1 - t, 3))))
          if (t < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    observer.observe(el)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
      setValue(end)
    }
  }, [end])

  return (
    <span ref={ref} className="nos-stat__value" aria-hidden="true">
      {prefix}
      {formatNumber(value)}
      {suffix && <span className="nos-stat__unit">{suffix}</span>}
    </span>
  )
}

/* ───────────────── Component ───────────────── */

export const NosotrosSection = () => {
  const navigate = useNavigate()
  const sectionRef = useRef<HTMLElement>(null)
  const visualRef = useRef<HTMLDivElement>(null)
  const figureRef = useRef<HTMLDivElement>(null)

  /* Photo fill: the section starts filled; it is only emptied once the reveal can actually run */
  useEffect(() => {
    const section = sectionRef.current
    if (!section || prefersReducedMotion() || !("IntersectionObserver" in window)) return

    section.classList.add("is-armed")
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        section.classList.add("is-in")
        observer.disconnect()
      },
      { threshold: 0.35 }
    )
    observer.observe(section)
    return () => {
      observer.disconnect()
      section.classList.remove("is-armed", "is-in")
    }
  }, [])

  /* Lens: follows the pointer over the photo area and returns to its resting spot on leave.
     CSS variables are updated in rAF, so there is no React re-render per pointer move. */
  useEffect(() => {
    const visual = visualRef.current
    const figure = figureRef.current
    if (!visual || !figure) return

    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let frame = 0
    let following = false
    const ease = prefersReducedMotion() ? 1 : 0.18

    const apply = () => {
      visual.style.setProperty("--nos-x", `${current.x}px`)
      visual.style.setProperty("--nos-y", `${current.y}px`)
    }

    const render = () => {
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease
      apply()
      frame =
        Math.abs(target.x - current.x) > 0.3 || Math.abs(target.y - current.y) > 0.3
          ? requestAnimationFrame(render)
          : 0
    }

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render)
    }

    /* Resting spot beside the shoulder, kept fully inside the photo area on narrow screens */
    const restPoint = () => {
      const v = visual.getBoundingClientRect()
      const f = figure.getBoundingClientRect()
      const r = (visual.querySelector<HTMLElement>(".nos-cursor")?.offsetWidth ?? 0) / 2 + 8
      const x = f.left - v.left + f.width * LENS_REST.x
      const y = f.top - v.top + f.height * LENS_REST.y
      return { x: Math.min(Math.max(x, r), v.width - r), y: Math.min(Math.max(y, r), v.height - r) }
    }

    const toPointer = (e: PointerEvent) => {
      const v = visual.getBoundingClientRect()
      target.x = e.clientX - v.left
      target.y = e.clientY - v.top
    }

    const placeAtRest = () => {
      const rest = restPoint()
      target.x = current.x = rest.x
      target.y = current.y = rest.y
      apply()
    }

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      following = true
      visual.classList.add("is-following")
      toPointer(e)
      kick()
    }

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "mouse" && !following) return
      toPointer(e)
      kick()
    }

    /* Touch: move the lens to where the finger lands */
    const onDown = (e: PointerEvent) => {
      if (e.pointerType === "mouse") return
      toPointer(e)
      kick()
    }

    const onLeave = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return
      following = false
      visual.classList.remove("is-following")
      const rest = restPoint()
      target.x = rest.x
      target.y = rest.y
      kick()
    }

    const onResize = () => {
      if (!following) placeAtRest()
    }

    placeAtRest()
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(visual)
    visual.addEventListener("pointerenter", onEnter)
    visual.addEventListener("pointermove", onMove)
    visual.addEventListener("pointerdown", onDown)
    visual.addEventListener("pointerleave", onLeave)
    return () => {
      resizeObserver.disconnect()
      visual.removeEventListener("pointerenter", onEnter)
      visual.removeEventListener("pointermove", onMove)
      visual.removeEventListener("pointerdown", onDown)
      visual.removeEventListener("pointerleave", onLeave)
      cancelAnimationFrame(frame)
    }
  }, [])

  return (
    <>
      <style>{nosotrosStyles}</style>

      <section ref={sectionRef} id="nosotros" className="nos" aria-labelledby="nosotros-title">
        {/* Decorative architectural lines behind the copy */}
        <svg className="nos-lines" viewBox="0 0 600 600" fill="none" aria-hidden="true" focusable="false">
          <path d="M120 560V180l220-90 200 90v380" />
          <path d="M120 180l220 90 200-90M340 270v290" />
          <path d="M170 260v300M220 240v320M390 290v270M440 270v290M490 250v310" />
          <path d="M120 330l220 90 200-90M120 450l220 90 200-90" />
          <path d="M40 560h560M60 80h40M80 60v40" />
        </svg>

        <p className="nos-brand" aria-hidden="true">
          ARQUIEBA
        </p>

        <div className="nos-grid">
          {/* ─── Área visual ─── */}
          <div ref={visualRef} className="nos-visual">
            <div className="nos-mark" aria-hidden="true">
              <div className="nos-mark__silhouette" />
              <div className="nos-mark__photo" />
              <img src="/nosotros/logo-arco.webp" alt="" className="nos-mark__arc" width={1254} height={1254} />
            </div>

            <div ref={figureRef} className="nos-figure">
              <img
                src="/jefe-no-fondo.webp"
                alt="Nuestro equipo"
                width={1145}
                height={1374}
                className="nos-figure__img"
                loading="lazy"
                decoding="async"
              />
            </div>

            {/* Lens: the on-site version (helmet), visible only inside the circular mask.
                At rest it shows a thumbnail; while following the cursor it reveals the aligned portrait. */}
            <div className="nos-lens" aria-hidden="true">
              <div className="nos-lens__thumb" />
              <div className="nos-figure nos-lens__aligned">
                <img
                  src="/jefe-no-fondo-casco.webp"
                  alt=""
                  width={1145}
                  height={1374}
                  className="nos-figure__img"
                  style={{ transform: HELMET_ALIGN }}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </div>

            <span className="nos-cursor" aria-hidden="true">
              <svg className="nos-cursor__arrow" viewBox="0 0 32 32" focusable="false">
                <path d="M10 6v18l5-5 3.5 8 3-1.3-3.5-7.7h7z" />
                <path className="nos-cursor__click" d="M6 3l2 3M2 8l3.5 1M11 1v3.5" />
              </svg>
            </span>
          </div>

          {/* ─── Área de texto ─── */}
          <div className="nos-copy">
            <p className="nos-label">
              <span>Nosotros</span>
              <span className="nos-label__line" aria-hidden="true" />
            </p>

            <h2 id="nosotros-title" className="nos-title">
              <span className="nos-title__dark">Somos</span>
              <span className="nos-title__red">Arquieba</span>
            </h2>

            <span className="nos-rule" aria-hidden="true" />

            <p className="nos-desc">
              Una constructora que busca la solución eficaz a tu diseño y construcción. Con más de 12
              años de experiencia, nos enfocamos en hacerle un traje hecho a la medida de nuestros
              clientes, buscando la perfección en cada proyecto.
            </p>

            <button type="button" className="nos-button" onClick={() => navigate("/nosotros")}>
              Conócenos más
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M4 12h15M13 6l6 6-6 6" />
              </svg>
            </button>
          </div>
        </div>

        {/* ─── Franja de estadísticas ─── */}
        <div className="nos-band">
          <p className="nos-tagline">
            Construimos la villa <br className="nos-tagline__break" />
            de tus sueños
          </p>

          <ul className="nos-stats">
            {stats.map((s) => (
              <li key={s.label} className="nos-stat">
                <span className="nos-stat__line" aria-hidden="true" />
                <StatCounter {...s} />
                <span className="nos-stat__label">{s.label}</span>
                <span className="sr-only">
                  {`${s.prefix ?? ""}${formatNumber(s.end)}${s.suffix ?? ""}`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}

/* ───────────────── Styles ───────────────── */

const nosotrosStyles = `
/* ===== VARIABLES ===== */
.nos {
  --nos-red: #D0101B;
  --nos-red-deep: #A90C14;
  --nos-navy: #13213A;
  --nos-text: #4A5260;
  --nos-muted: #8A919C;
  --nos-bg: #F6F6F7;
  --nos-serif: 'Playfair Display', Georgia, 'Times New Roman', serif;
  --nos-sans: 'Segoe UI', system-ui, -apple-system, sans-serif;
  --nos-lens-r: clamp(56px, 5.4vw, 92px);
  --nos-band-h: 128px;
}

/* ===== SECTION ===== */
.nos {
  position: relative;
  overflow: hidden;
  background: radial-gradient(120% 90% at 30% 20%, #FFFFFF 0%, var(--nos-bg) 70%);
  font-family: var(--nos-sans);
  color: var(--nos-navy);
}

.nos-lines {
  position: absolute;
  right: -4%;
  top: 4%;
  width: min(48vw, 680px);
  height: auto;
  stroke: var(--nos-navy);
  stroke-width: 0.8;
  opacity: 0.07;
  pointer-events: none;
}

.nos-brand {
  position: absolute;
  left: clamp(1rem, 2.4vw, 2.5rem);
  top: 3.5rem;
  margin: 0;
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  font-size: 0.65rem;
  font-weight: 600;
  letter-spacing: 0.4em;
  color: var(--nos-muted);
  z-index: 2;
}

.nos-brand::after {
  content: '';
  display: block;
  width: 1px;
  height: 48px;
  margin-top: 1rem;
  margin-inline: auto;
  background: var(--nos-muted);
  opacity: 0.6;
}

/* ===== TWO AREAS ===== */
.nos-grid {
  position: relative;
  display: grid;
  grid-template-columns: minmax(0, 1.25fr) minmax(0, 1fr);
  min-height: min(calc(100vh - 80px), 860px);
  padding-bottom: var(--nos-band-h);
}

/* ===== VISUAL AREA ===== */
.nos-visual {
  /* lens centre; JS overrides these with pixel values, the defaults keep the mask valid before that */
  --nos-x: 74%;
  --nos-y: 34%;
  position: relative;
  min-height: 560px;
  touch-action: pan-y;
}

/* Logo mark: square box (the logo artwork is 1254×1254). The A base sits at 87% of the box,
   so shifting it down 13% puts the base on the band; the arc top lands near the top of the area. */
.nos-mark {
  position: absolute;
  left: 1%;
  bottom: 0;
  height: 114%;
  aspect-ratio: 1;
  transform: translateY(13%);
}

.nos-mark__silhouette,
.nos-mark__photo {
  position: absolute;
  inset: 0;
  -webkit-mask: url('/nosotros/logo-a-mascara.png') center / contain no-repeat;
  mask: url('/nosotros/logo-a-mascara.png') center / contain no-repeat;
}

.nos-mark__silhouette {
  background: #E4E6EA;
}

.nos-mark__photo {
  background: url('/obra-fondo-nosotros.webp') 62% 50% / cover no-repeat;
  clip-path: inset(0 0 0 0);
}

/* Fill the silhouette from right to left once the section is in view.
   Only armed by JS, so without JS or with reduced motion the photo is simply there. */
.nos.is-armed .nos-mark__photo {
  clip-path: inset(0 0 0 100%);
}

.nos.is-armed.is-in .nos-mark__photo {
  clip-path: inset(0 0 0 0);
  transition: clip-path 1.8s cubic-bezier(0.65, 0, 0.35, 1) 0.15s;
}

.nos-mark__arc {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Portrait: same box for the base image and the lens copy so the faces line up.
   The bottom 7% is cropped to hide the helmet image's shorter edge after scaling. */
.nos-figure {
  position: absolute;
  left: 68%;
  bottom: 0;
  transform: translateX(-50%);
  height: 92%;
  aspect-ratio: 1145 / 1278;
  max-width: 100%;
  overflow: hidden;
  z-index: 1;
}

.nos-figure__img {
  display: block;
  width: 100%;
  height: auto;
  transform-origin: 0 0;
}

/* ===== LENS ===== */
.nos-lens {
  position: absolute;
  inset: 0;
  z-index: 2;
  background: radial-gradient(circle at var(--nos-x) var(--nos-y), #FFFFFF 0%, #ECEEF1 100%);
  -webkit-mask-image: radial-gradient(circle var(--nos-lens-r) at var(--nos-x) var(--nos-y), #000 98%, transparent 100%);
  mask-image: radial-gradient(circle var(--nos-lens-r) at var(--nos-x) var(--nos-y), #000 98%, transparent 100%);
  pointer-events: none;
}

/* Resting state: a head-and-shoulders thumbnail of the helmet portrait */
.nos-lens__thumb {
  position: absolute;
  left: calc(var(--nos-x) - var(--nos-lens-r));
  top: calc(var(--nos-y) - var(--nos-lens-r));
  width: calc(var(--nos-lens-r) * 2);
  height: calc(var(--nos-lens-r) * 2);
  background: url('/jefe-no-fondo-casco.webp') 50% 4% / 210% auto no-repeat;
  transition: opacity 0.3s ease;
}

/* Following state: the face-aligned portrait */
.nos-lens__aligned {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.nos-visual.is-following .nos-lens__thumb {
  opacity: 0;
}

.nos-visual.is-following .nos-lens__aligned {
  opacity: 1;
}

/* Ring + arrow drawn as the custom cursor */
.nos-cursor {
  position: absolute;
  left: 0;
  top: 0;
  z-index: 3;
  width: calc(var(--nos-lens-r) * 2);
  height: calc(var(--nos-lens-r) * 2);
  border: 3px solid var(--nos-red);
  border-radius: 50%;
  box-shadow: inset 0 0 0 2px #FFFFFF, 0 10px 24px rgba(19, 33, 58, 0.18);
  transform: translate(calc(var(--nos-x) - 50%), calc(var(--nos-y) - 50%));
  pointer-events: none;
}

.nos-cursor__arrow {
  position: absolute;
  right: -22px;
  top: -6px;
  width: 30px;
  height: 30px;
  overflow: visible;
}

.nos-cursor__arrow path {
  fill: var(--nos-navy);
  stroke: #FFFFFF;
  stroke-width: 1.2;
  stroke-linejoin: round;
}

.nos-cursor__arrow .nos-cursor__click {
  fill: none;
  stroke: var(--nos-red);
  stroke-width: 1.6;
  stroke-linecap: round;
}

/* While following a mouse, the ring itself is the cursor */
@media (hover: hover) and (pointer: fine) {
  .nos-visual.is-following {
    cursor: none;
  }
}

/* No mask support: hide the lens rather than show an unmasked copy */
@supports not ((mask-image: none) or (-webkit-mask-image: none)) {
  .nos-lens,
  .nos-cursor {
    display: none;
  }
}

/* ===== COPY AREA ===== */
.nos-copy {
  position: relative;
  z-index: 2;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: flex-start;
  gap: 1.5rem;
  padding: clamp(3rem, 5vw, 5rem) clamp(1.5rem, 5vw, 5.5rem) clamp(2rem, 4vw, 4rem) clamp(1rem, 2vw, 2rem);
  max-width: 600px;
}

.nos-label {
  display: flex;
  align-items: center;
  gap: 1rem;
  margin: 0;
  font-size: 0.68rem;
  font-weight: 600;
  letter-spacing: 0.35em;
  text-transform: uppercase;
  color: var(--nos-navy);
}

.nos-label__line {
  display: block;
  width: 56px;
  height: 1px;
  background: var(--nos-red);
}

.nos-title {
  display: flex;
  flex-direction: column;
  margin: 0;
  font-family: var(--nos-serif);
  font-size: clamp(2.8rem, 5.4vw, 5.4rem);
  font-weight: 700;
  line-height: 0.98;
  letter-spacing: -0.01em;
  text-transform: uppercase;
}

.nos-title__dark {
  color: var(--nos-navy);
}

.nos-title__red {
  color: var(--nos-red);
}

.nos-rule {
  display: block;
  width: 44px;
  height: 3px;
  background: var(--nos-red);
}

.nos-desc {
  margin: 0;
  max-width: 30rem;
  color: var(--nos-text);
  font-family: var(--nos-serif);
  font-weight: 600;
  font-size: clamp(1rem, 1.2vw, 1.12rem);
  line-height: 1.75;
}

.nos-button {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  margin-top: 0.5rem;
  padding: 0.95rem 1.9rem;
  border: 0;
  border-radius: 6px;
  background: var(--nos-red);
  color: #FFFFFF;
  font: inherit;
  font-family: var(--nos-serif);
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  box-shadow: 0 10px 22px rgba(208, 16, 27, 0.22);
  transition: background-color 0.2s ease;
}

.nos-button svg {
  width: 20px;
  height: 20px;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.8;
  stroke-linecap: round;
  stroke-linejoin: round;
}

.nos-button:hover {
  background: var(--nos-red-deep);
}

.nos-button:focus-visible {
  outline: 2px solid var(--nos-navy);
  outline-offset: 3px;
}

/* ===== STATS BAND ===== */
.nos-band {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 3;
  display: grid;
  grid-template-columns: minmax(150px, 0.45fr) minmax(0, 2fr);
  align-items: center;
  min-height: var(--nos-band-h);
  padding: 1.25rem clamp(1rem, 2.4vw, 2.5rem);
  background: rgba(255, 255, 255, 0.86);
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  border-top: 1px solid rgba(19, 33, 58, 0.08);
}

.nos-tagline {
  margin: 0;
  white-space: nowrap;
  font-size: 0.6rem;
  font-weight: 600;
  letter-spacing: 0.3em;
  line-height: 2;
  text-transform: uppercase;
  color: var(--nos-muted);
}

.nos-stats {
  list-style: none;
  margin: 0;
  padding: 0;
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
}

.nos-stat {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.4rem;
  padding: 0 1rem;
  text-align: center;
}

.nos-stat + .nos-stat {
  border-left: 1px solid rgba(19, 33, 58, 0.14);
}

.nos-stat__line {
  display: block;
  width: 32px;
  height: 2px;
  background: var(--nos-red);
}

.nos-stat__value {
  font-family: var(--nos-serif);
  font-size: clamp(2rem, 3vw, 2.9rem);
  font-weight: 700;
  line-height: 1.05;
  color: var(--nos-navy);
  font-variant-numeric: tabular-nums;
}

.nos-stat__unit {
  font-size: 0.8em;
}

.nos-stat__label {
  font-family: var(--nos-serif);
  font-size: 0.95rem;
  font-weight: 600;
  color: var(--nos-navy);
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip: rect(0 0 0 0);
  white-space: nowrap;
  border: 0;
}

@media (prefers-reduced-motion: reduce) {
  .nos-button,
  .nos-lens__thumb,
  .nos-lens__aligned {
    transition: none;
  }
}

/* ===== RESPONSIVE: TABLET & MOBILE ===== */
@media (max-width: 1023px) {
  .nos {
    --nos-band-h: 0px;
  }

  .nos-grid {
    grid-template-columns: 1fr;
    min-height: 0;
  }

  .nos-brand,
  .nos-lines {
    display: none;
  }

  .nos-visual {
    min-height: 0;
    height: min(110vw, 620px);
  }

  .nos-mark {
    left: -5%;
    height: 108%;
  }

  .nos-figure {
    left: 64%;
    height: 94%;
  }

  .nos-copy {
    max-width: 640px;
    margin: 0 auto;
    align-items: center;
    text-align: center;
    padding: 3rem 1.5rem 2.5rem;
  }

  .nos-label {
    justify-content: center;
  }

  .nos-band {
    position: relative;
    grid-template-columns: 1fr;
    gap: 1.5rem;
    padding: 2rem 1rem 2.5rem;
  }

  .nos-tagline {
    white-space: normal;
    text-align: center;
  }

  .nos-tagline__break {
    display: none;
  }
}

@media (max-width: 767px) {
  .nos-cursor__arrow {
    display: none;
  }

  .nos-stat {
    padding: 0 0.4rem;
  }

  .nos-stat__value {
    font-size: 1.6rem;
  }

  .nos-stat__label {
    font-size: 0.75rem;
  }
}
`

export default function NosotrosPage() {
  return <NosotrosSection />
}
