"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenu,
  NavbarMenuItem,
  NavbarMenuToggle,
} from "@heroui/navbar";
import {
  Button,
  Dropdown,
  DropdownItem,
  DropdownMenu,
  DropdownTrigger,
  Link,
} from "@heroui/react";
import { ChevronDown } from "lucide-react";

export const AcmeLogo = () => (
  <img
    src="/Arquieba-1.svg"
    alt="Logo de Arquieba"
    className="w-40 h-40 sm:w-48 sm:h-48"
  />
);

const navItems = [
  { id: "", label: "Inicio" },
  { id: "nosotros", label: "Nosotros" },
  { id: "servicios", label: "Servicios" },
  { id: "clientes", label: "Clientes" },
];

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
];
 const CustomNavbar = ({ children }: { children: React.ReactNode }) => {
   const [activeItem, setActiveItem] = useState("inicio");

  const handleClick = (id: string) => {
    setActiveItem(id);
  };

  const handleServicioChange = (key: React.Key) => {
    const keyStr = String(key);
    const section = document.getElementById(keyStr);
    setActiveItem(keyStr);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };
  return (
    <>
      {/* Navbar */}
         {/* Navbar */}
      <Navbar
        isBordered={false}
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
            item.id !== "servicios" ? (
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
            ) : (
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
                      <DropdownItem
                        key={servicio.key}
                        description={servicio.description}
                      >
                        {servicio.label}
                      </DropdownItem>
                    ))}
                  </DropdownMenu>
                </Dropdown>
              </NavbarItem>
            )
          )}
        </NavbarContent>

        <NavbarContent justify="end">
          <NavbarMenuToggle className="sm:hidden text-black" />
        </NavbarContent>

        <NavbarMenu className="bg-white text-black sm:hidden">
          {navItems.map((item) => (
            <NavbarMenuItem key={item.id}>
              <Link
                href={`#${item.id}`}
                className="block px-4 py-2 w-full text-lg font-extrabold hover:text-[#20317a] transition-colors"
                onClick={() => handleClick(item.id)}
              >
                {item.label}
              </Link>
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
            <h3 className="font-bold mb-2 text-lg">Arquieba SRL</h3>
            <p>Nos especializamos en hacer realidad tus sueños arquitectónicos.</p>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-lg">Contacto</h3>
            <p>Tel: (809) 555-1234</p>
            <p>Email: contacto@arquieba.com</p>
            <p>Dirección: Av. Los Proceres #45, Sto. Dgo.</p>
          </div>
          <div>
            <h3 className="font-bold mb-2 text-lg">Síguenos</h3>
            <a href="https://www.instagram.com/arquieba.srl" target="_blank" rel="noreferrer" className="hover:underline">Instagram</a><br />
            <a href="#" className="hover:underline">Facebook</a><br />
            <a href="#" className="hover:underline">LinkedIn</a>
          </div>
        </div>
        <div className="text-center mt-8 text-xs text-gray-400">
          © {new Date().getFullYear()} Arquieba SRL. Todos los derechos reservados.
        </div>
      </footer>
    </>
  );
};

export default CustomNavbar;
