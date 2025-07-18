"use client"

import type React from "react"

import { useState } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/navbar"
import { Button, Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Link } from "@heroui/react"
import { ChevronDown, Phone, Mail, MapPin, Instagram, Facebook, Linkedin } from "lucide-react"

export const AcmeLogo = () => {
  const navigate = useNavigate()

  const handleLogoClick = () => {
    navigate("/")
  }

  return (
    <img
      src="/Arquieba-1.svg"
      alt="Logo de Arquieba"
      className="w-40 h-40 sm:w-48 sm:h-48 cursor-pointer hover:opacity-80 transition-opacity"
      onClick={handleLogoClick}
    />
  )
}

const navItems = [
  { id: "", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Servicios" },
]

const servicioOptions = [
  {
    key: "servicios",
    label: "Lo que hacemos",
    description: "Conoce lo que ofrecemos",
  },
  {
    key: "proyectos",
    label: "Nuestros proyectos destacados",
    description: "Explora nuestro trabajo",
  },
]

const CustomNavbar = ({ children }: { children: React.ReactNode }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const [activeItem, setActiveItem] = useState("inicio")
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const handleClick = (id: string) => {
    setActiveItem(id)
    
    // Ver si tamo en la página de inicio
    if (location.pathname === "/") {
      // Estamos en la página de inicio, solo desplazamos a la sección
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // Si tamo en una página diferente, navegamos a la página de inicio primero y luego desplazamos
      navigate("/")
      setTimeout(() => {
        const section = document.getElementById(id)
        if (section) {
          section.scrollIntoView({ behavior: "smooth" })
        }
      }, 100) // dilei
    }
  }

  const handleMobileClick = (id: string) => {
    setActiveItem(id)
    setIsMenuOpen(false) // Cerrar el menú móvil
    
    // Ver si tamo en la página de inicio
    if (location.pathname === "/") {
      // Si estamos en la página de inicio, solo desplazamos a la sección
      const section = document.getElementById(id)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // Si tamo en una página diferente, navegamos a la página de inicio primero y luego desplazamos
      navigate("/")
      setTimeout(() => {
        const section = document.getElementById(id)
        if (section) {
          section.scrollIntoView({ behavior: "smooth" })
        }
      }, 100) // Delay
    }
  }

  const handleServicioChange: (key: React.Key) => void = (key) => {
    const keyStr = String(key)
    setActiveItem(keyStr)
    
    // Ver si tamo en la página de inicio
    if (location.pathname === "/") {
      // Si estamos en la página de inicio, solo desplazamos a la sección
      const section = document.getElementById(keyStr)
      if (section) {
        section.scrollIntoView({ behavior: "smooth" })
      }
    } else {
      // Si tamo en una página diferente, navegamos a la página de inicio primero y luego desplazamos
      navigate("/")
      setTimeout(() => {
        const section = document.getElementById(keyStr)
        if (section) {
          section.scrollIntoView({ behavior: "smooth" })
        }
      }, 100) // Small delay to ensure page has loaded
    }
  }

  return (
    <>
      {/* Navbar */}
      <Navbar
        isBordered={false}
        isMenuOpen={isMenuOpen}
        onMenuOpenChange={setIsMenuOpen}
        className="fixed top-0 left-0 right-0 bg-white text-black z-50 shadow-md"
        classNames={{
          item: [
            "flex",
            "relative",
            "h-full",
            "items-center",
            "data-[active=true]:after:content-['']",
            "data-[active=true]:after:absolute",
            "data-[active=true]:after:bottom-0",
            "data-[active=true]:after:left-0",
            "data-[active=true]:after:right-0",
            "data-[active=true]:after:h-[2px]",
            "data-[active=true]:after:rounded-[2px]",
            "data-[active=true]:after:bg-primary",
          ],
        }}
      >
        <NavbarBrand>
          <AcmeLogo />
        </NavbarBrand>

        <NavbarContent className="hidden sm:flex gap-6" justify="end">
          {navItems.map((item) =>
            item.id !== "servicios" && item.id !== "testimonios" ? (
              <NavbarItem key={item.id} isActive={activeItem === item.id}>
                <Link
                  href={`#${item.id}`}
                  color="foreground"
                  className="text-black text-lg font-extrabold hover:text-primary transition"
                  onClick={() => handleClick(item.id)}
                >
                  {item.label}
                </Link>
              </NavbarItem>
            ) : item.id === "servicios" ? (
              <NavbarItem key="servicios">
                <Dropdown>
                  <DropdownTrigger>
                    <Button
                      disableRipple
                      className="p-0 bg-transparent data-[hover=true]:bg-transparent text-black text-lg font-extrabold"
                      endContent={<ChevronDown />}
                      radius="sm"
                      variant="light"
                    >
                      Servicios
                    </Button>
                  </DropdownTrigger>
                  <DropdownMenu
                    aria-label="Opciones de servicios"
                    itemClasses={{ base: "gap-2" }}
                    onAction={handleServicioChange}
                  >
                    {servicioOptions.map((servicio) => (
                      <DropdownItem key={servicio.key} description={servicio.description}>
                        {servicio.label}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </NavbarItem>
            ) : null
          )}
        </NavbarContent>

        <NavbarContent justify="end">
          <NavbarMenuToggle className="sm:hidden text-black" />
        </NavbarContent>

        <NavbarMenu className="bg-white text-black sm:hidden">
          {navItems.filter(item => item.id !== "testimonios").map((item) => (
            <NavbarMenuItem key={item.id}>
              <button
                className="block px-4 py-2 w-full text-lg font-extrabold hover:text-[#20317a] transition-colors text-left"
                onClick={() => handleMobileClick(item.id)}
              >
                {item.label}
              </button>
            </NavbarMenuItem>
          ))}
        </NavbarMenu>
      </Navbar>

      {/* Contenido dinámico de la página */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-[#1e2a47] text-white py-10 px-6 mt-12">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/Arquieba-1.svg" alt="Logo de Arquieba" className="w-12 h-12" />
              <h3 className="font-bold text-lg">Arquieba SRL</h3>
            </div>
            <p>Nos encargamos de construir la villa de tu sueños.</p>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">Contacto</h3>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <p>(829) 962-7481</p>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <p>contacto@arquieba.com</p>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                <p>C/ Paseo Tobago #4 Playa Nueva Romana</p>
              </div>
            </div>
          </div>
          <div>
            <h3 className="font-bold mb-4 text-lg">Síguenos</h3>
            <div className="space-y-3">
              <a
                href="https://www.instagram.com/arquieba.srl"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-4 h-4" />
                <span>Instagram</span>
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-blue-400 transition-colors">
                <Facebook className="w-4 h-4" />
                <span>Facebook</span>
              </a>
              <a href="#" className="flex items-center gap-2 hover:text-blue-300 transition-colors">
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn</span>
              </a>
            </div>
          </div>
        </div>
        <div className="text-center mt-8 text-xs text-gray-400">
          © {new Date().getFullYear()} Arquieba SRL. Todos los derechos reservados.
        </div>
      </footer>
    </>
  )
}

export default CustomNavbar
