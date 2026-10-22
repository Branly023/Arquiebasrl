"use client"

/* ───────────────── Data ───────────────── */

interface ServicioData {
  number: string
  title: string
  description: string
  alt: string
  img: string
  srcSet?: string
  width: number
  height: number
  objectPosition: string
}

const servicios: ServicioData[] = [
  {
    number: "01",
    title: "Construcciones",
    description:
      "Ejecutamos proyectos residenciales, comerciales e institucionales con altos estándares de calidad.",
    alt: "Ingeniero revisando planos en una obra en construcción",
    img: "/ingeniero-revisando-planos.png",
    width: 1122,
    height: 1402,
    objectPosition: "center 30%",
  },
  {
    number: "02",
    title: "Diseños",
    description:
      "Desarrollamos propuestas arquitectónicas funcionales, estéticas y adaptadas a tus necesidades.",
    alt: "Planos y maqueta durante la planificación arquitectónica",
    img: "/servicios/disenos-640.webp",
    srcSet: "/servicios/disenos-640.webp 640w, /servicios/disenos-1200.webp 1200w",
    width: 1200,
    height: 800,
    objectPosition: "center center",
  },
  {
    number: "03",
    title: "Interiorismo",
    description:
      "Creamos espacios interiores que combinan diseño, confort y funcionalidad.",
    alt: "Profesional trabajando en el acondicionamiento de un espacio interior",
    img: "/trabajador-interiorismo.png",
    width: 1122,
    height: 1402,
    objectPosition: "center 20%",
  },
]

/* Rendered width of each panel: full width on mobile, a third on tablet, about a third of the viewport on desktop (panels overlap) */
const imageSizes = "(max-width: 767px) 100vw, (max-width: 1023px) 34vw, 33vw"

/* ───────────────── Component ───────────────── */

function ServiciosSection() {
  return (
    <>
      <style>{serviciosStyles}</style>

      <section
        id="servicios"
        className="servicios-section"
        aria-labelledby="servicios-title"
      >
        {/* ─── Panel de presentación ─── */}
        <header className="servicios-intro">
          <div className="servicios-intro__content">
            <p className="servicios-intro__label">
              <span className="servicios-intro__label-text">Nuestros servicios</span>
              <span className="servicios-intro__label-line" aria-hidden="true" />
            </p>

            <h2 id="servicios-title" className="servicios-intro__title">
              <span className="servicios-intro__title-white">
                Soluciones
                <br />
                eficientes
              </span>
              <br />
              <span className="servicios-intro__title-red">para tu proyecto.</span>
            </h2>

            <p className="servicios-intro__desc">
              Ofrecemos soluciones eficientes para hacer realidad tus proyectos
              inmobiliarios con la más alta calidad y profesionalismo.
            </p>
          </div>
        </header>

        {/* ─── Collage de servicios ─── */}
        <ul className="servicios-collage">
          {servicios.map((s, idx) => (
            <li key={s.number} className="servicios-panel">
              <img
                src={s.img}
                srcSet={s.srcSet}
                sizes={imageSizes}
                width={s.width}
                height={s.height}
                alt={s.alt}
                className="servicios-panel__img"
                style={{ objectPosition: s.objectPosition }}
                loading="lazy"
                decoding="async"
              />

              {/* Thin white diagonal separator; vertical on desktop, horizontal on mobile */}
              {idx > 0 && (
                <>
                  <svg className="servicios-panel__divider servicios-panel__divider--v" aria-hidden="true" focusable="false">
                    <line x1="100%" y1="0" x2="0" y2="100%" />
                  </svg>
                  <svg className="servicios-panel__divider servicios-panel__divider--h" aria-hidden="true" focusable="false">
                    <line x1="0" y1="100%" x2="100%" y2="0" />
                  </svg>
                </>
              )}

              <div className="servicios-panel__content">
                <span className="servicios-panel__number" aria-hidden="true">{s.number}</span>
                <h3 className="servicios-panel__title">{s.title}</h3>
                <p className="servicios-panel__desc">{s.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}

/* ───────────────── Styles ───────────────── */

const serviciosStyles = `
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
  font-family: 'Inter', 'Segoe UI', system-ui, -apple-system, sans-serif;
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
`

export default ServiciosSection
