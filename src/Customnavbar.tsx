"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, NavbarMenu, NavbarMenuItem, NavbarMenuToggle } from "@heroui/navbar"
import { ArrowRight, Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react"

/* WhatsApp quote request (Dominican Republic number with its country code) */
export const QUOTE_URL = `https://wa.me/18299627481?text=${encodeURIComponent(
  "Hola, me gustaría cotizar un proyecto con Arquieba."
)}`

export const AcmeLogo = () => {
  const navigate = useNavigate()

  return (
    <a
      href="/"
      className="nav-logo"
      aria-label="Arquieba Construcciones, ir al inicio"
      onClick={(e) => {
        e.preventDefault()
        navigate("/")
        window.scrollTo({ top: 0, behavior: "smooth" })
      }}
    >
      <img
        src="/brand/logo-arquieba-160.webp"
        srcSet="/brand/logo-arquieba-160.webp 1x, /brand/logo-arquieba-320.webp 2x"
        alt=""
        width={160}
        height={129}
      />
    </a>
  )
}

const navItems = [
  { id: "inicio", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "proyectos", label: "Proyectos" },
  { id: "servicios", label: "Servicios" },
  { id: "contacto", label: "Contacto" },
]

const CustomNavbar = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate()
  const location = useLocation()
  /* Home starts on Inicio; project pages highlight Proyectos; other pages none */
  const [activeItem, setActiveItem] = useState(() =>
    location.pathname === "/" ? "inicio" : location.pathname.startsWith("/proyectos") ? "proyectos" : ""
  )
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  /* Highlight the section currently in view (home page only) */
  useEffect(() => {
    if (location.pathname !== "/" || !("IntersectionObserver" in window)) return
    const sections = navItems
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => el !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveItem(entry.target.id)
        })
      },
      { rootMargin: "-45% 0px -50% 0px" }
    )
    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [location.pathname])

  // Refactorización de la lógica de navegación
  const handleNavigation = (id: string) => {
    setActiveItem(id)
    setIsMenuOpen(false) // Cierra el menú móvil si está abierto

    if (location.pathname === "/") {
      // Si ya estamos en la página de inicio, solo desplazamos
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // Si estamos en otra página, navegamos al home y pasamos el ID de la sección
      navigate(`/#${id}`)
    }
  }

  // Efecto para manejar el scroll después de la navegación
  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1)
      const section = document.getElementById(id)
      if (section) {
        // Usamos un pequeño delay para asegurar que la página se haya renderizado
        setTimeout(() => {
          section.scrollIntoView({ behavior: "smooth" })
        }, 100)
      }
    }
  }, [location])

  return (
    <>
      <style>{navStyles}</style>

      {/* Navbar */}
      <Navbar
        isBordered={false}
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        maxWidth="full"
        height="var(--nav-h)"
        shouldHideOnScroll={false}
        className="site-nav"
        classNames={{ wrapper: "site-nav__wrapper" }}
      >
        <NavbarBrand className="site-nav__brand">
          <AcmeLogo />
        </NavbarBrand>

        <NavbarContent className="site-nav__links" justify="center">
          {navItems.map((item) => (
            <NavbarItem key={item.id} isActive={activeItem === item.id}>
              <a
                href={`/#${item.id}`}
                className="site-nav__link"
                aria-current={activeItem === item.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavigation(item.id)
                }}
              >
                {item.label}
              </a>
            </NavbarItem>
          ))}
        </NavbarContent>

        <NavbarContent justify="end" className="site-nav__end">
          <NavbarItem className="site-nav__cta-item">
            <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="site-nav__cta">
              Cotiza tu proyecto
              <ArrowRight aria-hidden="true" className="site-nav__cta-icon" />
            </a>
          </NavbarItem>
          <NavbarMenuToggle
            className="site-nav__toggle"
            aria-label={isMenuOpen ? "Cerrar menú" : "Abrir menú"}
          />
        </NavbarContent>

        <NavbarMenu className="site-nav__menu">
          {navItems.map((item) => (
            <NavbarMenuItem key={item.id} isActive={activeItem === item.id}>
              <a
                href={`/#${item.id}`}
                className="site-nav__menu-link"
                aria-current={activeItem === item.id ? "true" : undefined}
                onClick={(e) => {
                  e.preventDefault()
                  handleNavigation(item.id)
                }}
              >
                {item.label}
              </a>
            </NavbarMenuItem>
          ))}
          <NavbarMenuItem>
            <a href={QUOTE_URL} target="_blank" rel="noopener noreferrer" className="site-nav__cta site-nav__cta--block">
              Cotiza tu proyecto
              <ArrowRight aria-hidden="true" className="site-nav__cta-icon" />
            </a>
          </NavbarMenuItem>
        </NavbarMenu>
      </Navbar>

      {/* Contenido dinámico de la página */}
      <main>{children}</main>

      {/* Footer */}
      <footer id="contacto" className="site-footer">
        {/* Decorative building outline, bottom-right */}
        <svg className="site-footer__mark" viewBox="0 0 160 120" fill="none" aria-hidden="true" focusable="false">
          <path d="M8 120V34l46-26v112M54 8l46 30v82M100 38l52 30v52" />
          <path className="site-footer__mark-red" d="M54 14v106" />
        </svg>

        <div className="site-footer__inner">
          <div className="site-footer__cols">
            <div className="site-footer__brand">
              <img
                src="/brand/logo-arquieba-blanco-180.webp"
                srcSet="/brand/logo-arquieba-blanco-180.webp 1x, /brand/logo-arquieba-blanco-360.webp 2x"
                alt="Arquieba Construcciones"
                width={180}
                height={145}
                className="site-footer__logo"
                loading="lazy"
              />
              <span className="site-footer__rule" aria-hidden="true" />
              <p className="site-footer__tagline">
                Nos encargamos de construir
                <br />
                la villa de tus sueños.
              </p>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Contacto</h2>
              <ul className="site-footer__list">
                <li>
                  <a href="tel:+18299627481" className="site-footer__item">
                    <span className="site-footer__icon"><Phone aria-hidden="true" /></span>
                    (829) 962-7481
                  </a>
                </li>
                <li>
                  <a href="mailto:contacto@arquieba.com" className="site-footer__item">
                    <span className="site-footer__icon"><Mail aria-hidden="true" /></span>
                    contacto@arquieba.com
                  </a>
                </li>
                <li>
                  <span className="site-footer__item">
                    <span className="site-footer__icon"><MapPin aria-hidden="true" /></span>
                    C/ Paseo Tobago #4 Playa Nueva Romana
                  </span>
                </li>
              </ul>
            </div>

            <div className="site-footer__col">
              <h2 className="site-footer__heading">Síguenos</h2>
              <ul className="site-footer__list">
                <li>
                  <a href="https://www.instagram.com/arquieba.srl" target="_blank" rel="noopener noreferrer" className="site-footer__item">
                    <span className="site-footer__icon"><Instagram aria-hidden="true" /></span>
                    Instagram
                  </a>
                </li>
                <li>
                  <a href="#" className="site-footer__item">
                    <span className="site-footer__icon"><Facebook aria-hidden="true" /></span>
                    Facebook
                  </a>
                </li>
                <li>
                  <a href="#" className="site-footer__item">
                    <span className="site-footer__icon"><Linkedin aria-hidden="true" /></span>
                    LinkedIn
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <p className="site-footer__copy">
            © {new Date().getFullYear()} Arquieba SRL. Todos los derechos reservados.
          </p>
        </div>
      </footer>
    </>
  )
}

/* ───────────────── Styles ───────────────── */

const navStyles = `
:root {
  --nav-h: 76px;
  --nav-red: #D0101B;
  --nav-red-deep: #A90C14;
  --nav-ink: #13213A;
}

/* Sections land below the fixed bar when scrolled to */
section[id], #inicio, #contacto {
  scroll-margin-top: var(--nav-h);
}

.site-nav {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 50;
  background: #FFFFFF;
  box-shadow: 0 1px 0 rgba(19, 33, 58, 0.08);
  font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
}

.site-nav__wrapper {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 clamp(1rem, 3vw, 2.5rem);
  gap: 1.5rem;
}

/* HeroUI gives the brand flex-basis 0; size it by its content instead */
.site-nav__brand {
  flex: 0 0 auto;
}

.nav-logo {
  display: block;
  line-height: 0;
}

/* The logo artwork is 1.24:1; sized by height so it never crowds the bar */
.nav-logo img {
  height: 58px;
  width: auto;
}

.site-nav__links {
  display: flex;
  flex: 1 1 auto;
  justify-content: center;
  gap: clamp(1.25rem, 2.6vw, 2.75rem);
}

.site-nav__link {
  position: relative;
  display: inline-block;
  padding: 0.5rem 0;
  color: var(--nav-ink);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.2s ease;
}

.site-nav__link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--nav-red);
  transform: scaleX(0);
  transition: transform 0.2s ease;
}

.site-nav__link:hover,
.site-nav__link[aria-current="true"] {
  color: var(--nav-red);
}

.site-nav__link[aria-current="true"]::after {
  transform: scaleX(1);
}

.site-nav__link:focus-visible,
.site-nav__menu-link:focus-visible,
.site-nav__cta:focus-visible,
.nav-logo:focus-visible {
  outline: 2px solid var(--nav-ink);
  outline-offset: 4px;
  border-radius: 2px;
}

.site-nav__end {
  flex-grow: 0;
  gap: 0.75rem;
}

.site-nav__cta {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.75rem;
  padding: 0.85rem 1.4rem;
  border-radius: 2px;
  background: var(--nav-red);
  color: #FFFFFF;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s ease;
}

.site-nav__cta:hover {
  background: var(--nav-red-deep);
}

.site-nav__cta-icon {
  width: 16px;
  height: 16px;
}

.site-nav__toggle {
  display: none;
  width: 40px;
  height: 40px;
  color: var(--nav-ink);
}

.site-nav__menu {
  background: #FFFFFF;
  padding-top: 1.5rem;
  gap: 0.25rem;
  font-family: 'Montserrat', 'Segoe UI', system-ui, sans-serif;
}

.site-nav__menu-link {
  display: block;
  width: 100%;
  padding: 0.85rem 0;
  border-bottom: 1px solid rgba(19, 33, 58, 0.08);
  color: var(--nav-ink);
  font-size: 1.05rem;
  font-weight: 600;
  text-decoration: none;
}

.site-nav__menu-link[aria-current="true"] {
  color: var(--nav-red);
}

.site-nav__cta--block {
  width: 100%;
  margin-top: 1.25rem;
  padding: 1rem;
}

/* ===== FOOTER ===== */
.site-footer {
  --ft-bg: #0F1724;
  --ft-red: #E0141E;
  --ft-text: rgba(255, 255, 255, 0.86);
  --ft-muted: rgba(255, 255, 255, 0.55);
  --ft-line: rgba(255, 255, 255, 0.1);
  --ft-serif: 'Playfair Display', Georgia, 'Times New Roman', serif;
  position: relative;
  overflow: hidden;
  margin-top: 3rem;
  background: radial-gradient(120% 140% at 0% 0%, #172133 0%, var(--ft-bg) 55%);
  color: var(--ft-text);
  font-family: var(--ft-serif);
  font-weight: 400;
}

.site-footer__mark {
  position: absolute;
  right: clamp(-1rem, 1vw, 1rem);
  bottom: 0;
  width: clamp(110px, 12vw, 170px);
  height: auto;
  stroke: rgba(255, 255, 255, 0.14);
  stroke-width: 1.2;
  pointer-events: none;
}

.site-footer__mark-red {
  stroke: var(--ft-red);
  stroke-width: 2;
}

.site-footer__inner {
  position: relative;
  max-width: 1320px;
  margin: 0 auto;
  padding: clamp(2.5rem, 4vw, 3.25rem) clamp(1rem, 6vw, 5.75rem) 2rem;
}

.site-footer__cols {
  display: grid;
  grid-template-columns: minmax(0, 0.95fr) minmax(0, 1.35fr) minmax(0, 0.7fr);
  padding-bottom: clamp(2rem, 3vw, 2.5rem);
  border-bottom: 1px solid var(--ft-line);
}

.site-footer__brand,
.site-footer__col {
  padding: 0.25rem clamp(1.5rem, 3.5vw, 3rem);
}

.site-footer__brand {
  padding-left: 0;
}

.site-footer__col {
  border-left: 1px solid var(--ft-line);
}

.site-footer__logo {
  display: block;
  width: 150px;
  height: auto;
}

.site-footer__rule {
  display: block;
  width: 30px;
  height: 2px;
  margin: 1.1rem 0 1rem;
  background: var(--ft-red);
}

.site-footer__tagline {
  margin: 0;
  font-size: 1.1rem;
  line-height: 1.5;
  color: var(--ft-text);
}

.site-footer__heading {
  margin: 0 0 1.5rem;
  padding-bottom: 0.85rem;
  font-size: 0.72rem;
  font-weight: 500;
  letter-spacing: 0.3em;
  text-transform: uppercase;
  color: var(--ft-text);
  background: linear-gradient(var(--ft-red), var(--ft-red)) left bottom / 30px 2px no-repeat;
}

.site-footer__list {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.site-footer__item {
  display: inline-flex;
  font-weight: 400;
  align-items: center;
  gap: 1rem;
  color: var(--ft-text);
  font-size: 0.98rem;
  text-decoration: none;
  transition: color 0.2s ease;
}

a.site-footer__item:hover {
  color: #FFFFFF;
}

a.site-footer__item:hover .site-footer__icon {
  background: var(--ft-red);
  color: #FFFFFF;
}

a.site-footer__item:focus-visible {
  outline: 2px solid var(--ft-red);
  outline-offset: 4px;
  border-radius: 2px;
}

.site-footer__icon {
  display: grid;
  place-items: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.07);
  color: var(--ft-red);
  transition: background-color 0.2s ease, color 0.2s ease;
}

.site-footer__icon svg {
  width: 16px;
  height: 16px;
}

.site-footer__copy {
  margin: 0;
  padding-top: 1.5rem;
  font-size: 0.78rem;
  letter-spacing: 0.06em;
  color: var(--ft-muted);
}

@media (max-width: 900px) {
  .site-footer__cols {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .site-footer__brand,
  .site-footer__col {
    padding: 0;
  }

  .site-footer__col {
    border-left: 0;
    padding-top: 2rem;
    border-top: 1px solid var(--ft-line);
  }

  .site-footer__copy {
    padding-right: 6rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .site-footer__item,
  .site-footer__icon,
  .site-nav__link,
  .site-nav__link::after,
  .site-nav__cta {
    transition: none;
  }
}

/* Tablet: links stay, CTA moves into the menu */
@media (max-width: 1100px) {
  .site-nav__links {
    gap: 1.25rem;
  }
}

@media (max-width: 1023px) {
  :root {
    --nav-h: 68px;
  }

  .site-nav__links,
  .site-nav__cta-item {
    display: none;
  }

  .site-nav__toggle {
    display: flex;
  }

  .nav-logo img {
    height: 46px;
  }
}
`

export default CustomNavbar
