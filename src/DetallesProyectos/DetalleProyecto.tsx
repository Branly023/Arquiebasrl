"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo } from "react"
import { Modal, ModalContent, ModalBody } from "@heroui/react"
import {
  ArrowRight,
  Bath,
  BedDouble,
  Car,
  Check,
  ChevronLeft,
  ChevronRight,
  CookingPot,
  Flame,
  Maximize,
  MapPin,
  Puzzle,
  Share2,
  ShieldCheck,
  Snowflake,
  Sofa,
  Sun,
  TreePine,
  Trophy,
  Waves,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react"
import CustomNavbar from "../Customnavbar"
import { Link, useLocation, useParams } from "react-router-dom"
import { fotoOptimizada, proyectosData, srcSetGaleria } from "../data/ProyectosData"

interface CaracteristicasVilla {
  nombre: string
  tipo?: string
  estado?: string
  ubicacion: string
  precio: string | number
  habitaciones: number
  banos: number
  garaje: number
  area: string
  amenidades: string[]
  descripcion: string
}

interface ProyectoConCarruselProps {
  imagenPrincipal?: string
  imagenesInteriores?: string[]
  caracteristicas?: CaracteristicasVilla
}

/* WhatsApp contact (Dominican Republic number with its country code) */
const WHATSAPP_NUMBER = "18299627481"

/* Amenity → icon, matched by keyword so variants ("Piscina privada", "Seguridad24/7") still match */
const AMENITY_ICONS: [RegExp, LucideIcon][] = [
  [/piscina/i, Waves],
  [/juego/i, Puzzle],
  [/wifi/i, Wifi],
  [/aire/i, Snowflake],
  [/cocina/i, CookingPot],
  [/terraza/i, Sun],
  [/seguridad/i, ShieldCheck],
  [/jard[ií]n/i, TreePine],
  [/cancha/i, Trophy],
  [/bbq/i, Flame],
  [/marquesina|garaje/i, Car],
  [/sala|comedor/i, Sofa],
]

const amenityIcon = (amenidad: string): LucideIcon =>
  AMENITY_ICONS.find(([re]) => re.test(amenidad))?.[1] ?? Check

const GALLERY_TILES = 4

const ProyectoConCarrusel: React.FC<ProyectoConCarruselProps> = () => {
  const [mainIndex, setMainIndex] = useState(0)
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [lightboxLoaded, setLightboxLoaded] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)
  const { state } = useLocation()
  const { id } = useParams()

  /* Direct visits / reloads arrive without router state: fall back to the project data by id */
  const fallback = useMemo(() => {
    const p = proyectosData.find((item) => String(item.id) === id)
    if (!p) return {}
    const { imagenPrincipal, imagenesInteriores, ...caracteristicas } = p
    return { imagenPrincipal, imagenesInteriores, caracteristicas }
  }, [id])

  const { imagenPrincipal, imagenesInteriores = [], caracteristicas } = state || fallback

  const allImages: string[] = useMemo(
    () => [imagenPrincipal, ...imagenesInteriores].filter(Boolean),
    [imagenPrincipal, imagenesInteriores]
  )


  const formatearPrecio = useCallback((precio: string | number | undefined): string => {
    if (typeof precio === "string") {
      if (precio.toLowerCase().includes("por m²")) {
        const numericPrice = Number.parseFloat(precio.replace(/[^\d.-]/g, ""))
        if (!isNaN(numericPrice)) {
          return `US$ ${numericPrice.toLocaleString("en-US")} x m²`
        }
      }
      if (precio.includes("US$")) return precio
      const numericPrice = Number.parseFloat(precio.replace(/[^\d.-]/g, ""))
      if (!isNaN(numericPrice)) {
        return `US$ ${numericPrice.toLocaleString("en-US")}`
      }
      return precio
    }
    if (typeof precio === "number") {
      return `US$ ${precio.toLocaleString("en-US")}`
    }
    return "Precio no disponible"
  }, [])

  const showMain = useCallback(
    (step: number) => setMainIndex((prev) => (prev + step + allImages.length) % allImages.length),
    [allImages.length]
  )

  const handleShare = useCallback(async () => {
    const shareData = {
      title: caracteristicas?.nombre || "Propiedad Exclusiva",
      text: `Mira esta increíble propiedad: ${caracteristicas?.nombre} - ${formatearPrecio(caracteristicas?.precio)}`,
      url: window.location.href,
    }

    try {
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
      } else {
        await navigator.clipboard.writeText(window.location.href)
      }
    } catch {
      // Fallback adicional si clipboard API no funciona
      const textArea = document.createElement("textarea")
      textArea.value = window.location.href
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
    }
    setShareSuccess(true)
    setTimeout(() => setShareSuccess(false), 2000)
  }, [caracteristicas, formatearPrecio])

  /* ── Lightbox ── */
  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    setLightboxLoaded(false)
    setIsLightboxOpen(true)
    document.body.style.overflow = "hidden"
  }, [])

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false)
    document.body.style.overflow = "unset"
  }, [])

  const stepLightbox = useCallback(
    (step: number) => {
      setLightboxLoaded(false)
      setLightboxIndex((prev) => (prev + step + allImages.length) % allImages.length)
    },
    [allImages.length]
  )

  /* Preload the neighbours of the open image */
  useEffect(() => {
    if (!isLightboxOpen) return
    ;[1, -1].forEach((step) => {
      const url = allImages[(lightboxIndex + step + allImages.length) % allImages.length]
      if (url) new window.Image().src = fotoOptimizada(url, "full")
    })
  }, [isLightboxOpen, lightboxIndex, allImages])

  useEffect(() => {
    if (!isLightboxOpen) return
    const handleKeyPress = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") stepLightbox(-1)
      if (e.key === "ArrowRight") stepLightbox(1)
      if (e.key === "Escape") closeLightbox()
    }
    window.addEventListener("keydown", handleKeyPress)
    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [isLightboxOpen, stepLightbox, closeLightbox])

  const tiles = imagenesInteriores.slice(0, GALLERY_TILES) as string[]
  const nombre = caracteristicas?.nombre ?? "Proyecto"
  /* Gallery photos use their optimized WebP versions (720px tiles/thumbnails, 1600px main/lightbox) */
  const mainOriginal = allImages[mainIndex]
  const mainSrc = fotoOptimizada(mainOriginal, "full")
  const mainSrcSet = srcSetGaleria(mainOriginal)

  const specs = [
    { icon: BedDouble, value: caracteristicas?.habitaciones, label: "Habitaciones" },
    { icon: Bath, value: caracteristicas?.banos, label: "Baños" },
    { icon: Car, value: caracteristicas?.garaje, label: "Garajes" },
    { icon: Maximize, value: caracteristicas?.area?.trim(), label: "Área total" },
  ]

  return (
    <CustomNavbar>
      <style>{detalleStyles}</style>

      <div className="pd">
        {!caracteristicas ? (
          <div className="pd__empty">
            <h1 className="pd__title">Proyecto no encontrado</h1>
            <Link to="/proyectos/all" className="pd__more">
              Ver todos los proyectos <ArrowRight aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div className="pd__grid">
            {/* ─── Galería ─── */}
            <section className="pd__gallery" aria-label="Galería de imágenes">
              <div className="pd__main">
                <button
                  type="button"
                  className="pd__main-btn"
                  onClick={() => openLightbox(mainIndex)}
                  aria-label={`Ampliar imagen ${mainIndex + 1} de ${allImages.length}`}
                >
                  <img
                    key={mainSrc}
                    src={mainSrc}
                    srcSet={mainSrcSet}
                    sizes="(max-width: 1023px) 100vw, 56vw"
                    alt={mainIndex === 0 ? `Fachada de ${nombre}` : `${nombre}, imagen ${mainIndex + 1}`}
                    className="pd__main-img"
                    fetchPriority="high"
                  />
                </button>

                <span className="pd__counter" aria-hidden="true">
                  {mainIndex + 1} / {allImages.length}
                </span>

                {allImages.length > 1 && (
                  <div className="pd__arrows">
                    <button type="button" className="pd__arrow" onClick={() => showMain(-1)} aria-label="Imagen anterior">
                      <ChevronLeft aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="pd__arrow pd__arrow--light"
                      onClick={() => showMain(1)}
                      aria-label="Imagen siguiente"
                    >
                      <ChevronRight aria-hidden="true" />
                    </button>
                  </div>
                )}
              </div>

              {tiles.length > 0 && (
                <ul className="pd__tiles">
                  {tiles.map((src, i) => (
                    <li key={src}>
                      <button
                        type="button"
                        className="pd__tile"
                        onClick={() => openLightbox(i + 1)}
                        aria-label={`Ampliar imagen ${i + 2} de ${allImages.length}`}
                      >
                        <img src={fotoOptimizada(src, "thumb")} alt="" loading="lazy" decoding="async" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}

              <div className="pd__gallery-foot">
                <span>Galería de imágenes</span>
                <button type="button" className="pd__more" onClick={() => openLightbox(0)}>
                  Ver todas las fotos <ArrowRight aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* ─── Ficha ─── */}
            <div className="pd__info">
              <nav className="pd__crumbs" aria-label="Ruta de navegación">
                <Link to="/">Inicio</Link>
                <ChevronRight aria-hidden="true" />
                <Link to="/#proyectos">Proyectos</Link>
                <ChevronRight aria-hidden="true" />
                <span aria-current="page">{nombre}</span>
              </nav>

              <h1 className="pd__title">{nombre}</h1>

              <div className="pd__chips">
                {caracteristicas.tipo && <span className="pd__chip">{caracteristicas.tipo}</span>}
                {caracteristicas.estado && (
                  <span className="pd__chip pd__chip--estado">{caracteristicas.estado.replace("-", " · ")}</span>
                )}
              </div>

              <p className="pd__location">
                <MapPin aria-hidden="true" />
                {caracteristicas.ubicacion}
              </p>

              <p className="pd__price">{formatearPrecio(caracteristicas.precio)}</p>

              <ul className="pd__specs">
                {specs.map(({ icon: Icon, value, label }) => (
                  <li key={label} className="pd__spec">
                    <Icon aria-hidden="true" className="pd__spec-icon" strokeWidth={1.5} />
                    <span>
                      <strong>{value}</strong>
                      <span className="pd__spec-label">{label}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <h2 className="pd__h2">Descripción</h2>
              <p className="pd__desc">{caracteristicas.descripcion}</p>

              {caracteristicas.amenidades?.length > 0 && (
                <>
                  <h2 className="pd__h2">Amenidades</h2>
                  <ul className="pd__amenities">
                    {caracteristicas.amenidades.map((amenidad: string) => {
                      const Icon = amenityIcon(amenidad)
                      return (
                        <li key={amenidad} className="pd__amenity">
                          <Icon aria-hidden="true" strokeWidth={1.6} />
                          {amenidad}
                        </li>
                      )
                    })}
                  </ul>
                </>
              )}

              <div className="pd__actions">
                <a
                  className="pd__btn pd__btn--primary"
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                    `Hola, estoy interesado en la propiedad ${nombre}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg viewBox="0 0 24 24" aria-hidden="true" className="pd__btn-icon">
                    <path
                      fill="currentColor"
                      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.6-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.4-.3Z"
                    />
                  </svg>
                  Contactar por WhatsApp
                </a>
                <button type="button" className="pd__btn pd__btn--secondary" onClick={handleShare}>
                  {shareSuccess ? <Check aria-hidden="true" className="pd__btn-icon" /> : <Share2 aria-hidden="true" className="pd__btn-icon" />}
                  {shareSuccess ? "Enlace copiado" : "Compartir propiedad"}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Aviso de compartir */}
        <div className="pd__toast" role="status" aria-live="polite">
          {shareSuccess && (
            <>
              <Check aria-hidden="true" /> ¡Enlace copiado al portapapeles!
            </>
          )}
        </div>
      </div>

      {/* ─── Visor ampliado ─── */}
      <Modal
        isOpen={isLightboxOpen}
        onClose={closeLightbox}
        size="full"
        hideCloseButton
        classNames={{ base: "bg-black/95", backdrop: "bg-black/80" }}
      >
        <ModalContent>
          <ModalBody className="p-0 flex items-center justify-center relative">
            <button type="button" className="pd-lb__close" onClick={closeLightbox} aria-label="Cerrar galería">
              <X aria-hidden="true" />
            </button>

            <div className="pd-lb__count">
              {lightboxIndex + 1} / {allImages.length}
            </div>

            <div className="pd-lb__stage">
              {!lightboxLoaded && <div className="pd-lb__spinner" aria-label="Cargando imagen" />}
              <img
                key={allImages[lightboxIndex]}
                src={fotoOptimizada(allImages[lightboxIndex], "full")}
                alt={`${nombre}, imagen ${lightboxIndex + 1} de ${allImages.length}`}
                className={`pd-lb__img${lightboxLoaded ? " is-loaded" : ""}`}
                onLoad={() => setLightboxLoaded(true)}
                onError={() => setLightboxLoaded(true)}
              />
            </div>

            {allImages.length > 1 && (
              <>
                <button type="button" className="pd-lb__nav pd-lb__nav--prev" onClick={() => stepLightbox(-1)} aria-label="Imagen anterior">
                  <ChevronLeft aria-hidden="true" />
                </button>
                <button type="button" className="pd-lb__nav pd-lb__nav--next" onClick={() => stepLightbox(1)} aria-label="Imagen siguiente">
                  <ChevronRight aria-hidden="true" />
                </button>
              </>
            )}

            <div className="pd-lb__thumbs">
              {allImages.map((img, index) => (
                <button
                  key={img}
                  type="button"
                  onClick={() => {
                    setLightboxLoaded(false)
                    setLightboxIndex(index)
                  }}
                  className={`pd-lb__thumb${index === lightboxIndex ? " is-active" : ""}`}
                  aria-label={`Ver imagen ${index + 1}`}
                  aria-current={index === lightboxIndex ? "true" : undefined}
                >
                  <img src={fotoOptimizada(img, "thumb")} alt="" loading="lazy" decoding="async" />
                </button>
              ))}
            </div>
          </ModalBody>
        </ModalContent>
      </Modal>
    </CustomNavbar>
  )
}

/* ───────────────── Styles ───────────────── */

const detalleStyles = `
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
`

export default ProyectoConCarrusel
