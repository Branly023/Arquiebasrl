"use client"

import { useState, useEffect, useRef } from "react"
import { ArrowRight, ChartNoAxesColumnIncreasing, HardHat, Layers } from "lucide-react"
import CustomNavbar, { QUOTE_URL } from "./Customnavbar"
import { NosotrosSection } from "./seccionnosotros"

import ProyectosSection from "./sectionproyectos"
import ServiciosSection from "./servicios"

/* ───────────────── Hero ───────────────── */

const heroFeatures = [
  { icon: Layers, label: ["Diseño"] },
  { icon: HardHat, label: ["Construcción", "de alta calidad"] },
  { icon: ChartNoAxesColumnIncreasing, label: ["Desarrollo", "con visión"] },
]

/* Brand swoosh (drawn inline: the supplied SVG file only contains a filled rectangle) */
const SWOOSH_PATH =
  "M398 6C250 18 118 118 74 290 54 368 58 446 74 514 70 440 80 366 108 300 164 168 274 72 398 6Z"

function HeroSection() {
  const goToProjects = () => document.getElementById("proyectos")?.scrollIntoView({ behavior: "smooth" })

  return (
    <section id="inicio" className="hero" aria-labelledby="hero-title">
      <style>{heroStyles}</style>

      {/* Photo + swoosh */}
      <div className="hero__media">
        <img
          src="/hero/portada-1536.webp"
          srcSet="/hero/portada-960.webp 960w, /hero/portada-1536.webp 1536w"
          sizes="(max-width: 1023px) 100vw, 62vw"
          width={1536}
          height={1024}
          alt="Residencia contemporánea de concreto y madera iluminada al atardecer"
          className="hero__img"
          fetchPriority="high"
          decoding="async"
        />
        {/* Stacked layouts: swoosh over the photo */}
        <svg className="hero__swoosh hero__swoosh--media" viewBox="0 0 400 520" aria-hidden="true" focusable="false">
          <path d={SWOOSH_PATH} />
        </svg>
      </div>

      <div className="hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow">
            <span>Diseño</span>
            <span aria-hidden="true">·</span>
            <span>Construcción</span>
            <span aria-hidden="true">·</span>
            <span>Desarrollo</span>
            <span className="hero__eyebrow-line" aria-hidden="true" />
          </p>

          <h1 id="hero-title" className="hero__title">
            Construimos espacios que <span className="hero__title-red">trascienden.</span>
          </h1>

          <p className="hero__desc">
            Diseñamos, construimos y desarrollamos proyectos que mejoran vidas, creando espacios
            funcionales, estéticos y con valor a largo plazo.
          </p>

          <div className="hero__actions">
            <button type="button" className="hero__btn hero__btn--primary" onClick={goToProjects}>
              Conoce nuestros proyectos
              <ArrowRight aria-hidden="true" className="hero__btn-icon" />
            </button>
            <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="hero__btn hero__btn--secondary">
              Cotiza tu proyecto
            </a>
          </div>

          <ul className="hero__features">
            {heroFeatures.map(({ icon: Icon, label }) => (
              <li key={label[0]} className="hero__feature">
                <Icon aria-hidden="true" className="hero__feature-icon" strokeWidth={1.6} />
                <span>
                  {label[0]}
                  {label[1] && (
                    <>
                      <br />
                      {label[1]}
                    </>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Desktop: the swoosh lives in its own column, so it can never overlap the text or buttons */}
        <div className="hero__swoosh-slot" aria-hidden="true">
          <svg className="hero__swoosh" viewBox="0 0 400 520" focusable="false">
            <path d={SWOOSH_PATH} />
          </svg>
        </div>
      </div>
    </section>
  )
}

const heroStyles = `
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
  font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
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
`

/* ───────────────── Page ───────────────── */

function LandingPage() {
  const footerRef = useRef<HTMLDivElement>(null)
  const [showFooter, setShowFooter] = useState(false)

  useEffect(() => {
    const onScroll = () => {
      if (footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top
        const windowHeight = window.innerHeight
        setShowFooter(footerTop <= windowHeight)
      }
    }

    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <>
      {/* Estilo general para scroll suave */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      <CustomNavbar>
        {/* Hero principal */}
        <HeroSection />

        {/* Sección Quiénes Somos (incluye la franja de estadísticas) */}
        <NosotrosSection />

        {/* Sección de Servicios */}
        <ServiciosSection />

        {/* Sección de Proyectos */}
        <ProyectosSection />

        {/* Footer */}
      </CustomNavbar>
    </>
  )
}

export default LandingPage


