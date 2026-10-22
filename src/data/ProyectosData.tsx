export interface Proyecto {
  id: number;
  nombre: string;
  tipo: string;
  estado: string;
  ubicacion: string;
  precio: string | number;      // Puede ser string o number
  habitaciones: number;
  banos: number;
  garaje: number;
  area: string;
  amenidades: string[];
  descripcion: string;
  imagenPrincipal: string;
  imagenesInteriores: string[];
}

/* Project photos live in /public/galerias as two WebP sizes: name-1600.webp (referenced below)
   and name-720.webp. Photos added in another format are used as they are. */
export const fotoOptimizada = (url: string, size: "thumb" | "full"): string =>
  size === "thumb" ? url.replace(/-1600\.webp$/, "-720.webp") : url

export const srcSetGaleria = (url: string): string | undefined =>
  /-1600\.webp$/.test(url) ? `${fotoOptimizada(url, "thumb")} 720w, ${url} 1600w` : undefined

export const proyectosData: Proyecto[] = [
  {
    "id": 1,
    "nombre": "Villa Elena Duplex",
    "tipo": "Villa Duplex",
    "estado": "Construida-Vendida",
    "ubicacion": "Marina Blanca 13/14 playa nueva Romana, República Dominicana",
    "precio": 350000,
    "habitaciones": 3,
    "banos": 3.5,
    "garaje": 2,
    "area": "280 m²",
    "amenidades": ["Piscina comunitaria", "Área de juegos", "WiFi", "Aire acondicionado", "Cocina moderna", "Terraza", "Seguridad 24/7",],
    "descripcion": "Elegante residencial ubicado en una zona privilegiada de Santo Domingo. Con amplios espacios y acabados de primera calidad, ofrece la perfecta combinación entre comodidad y estilo de vida moderno.",
    "imagenPrincipal": "/galerias/proyectos2/grupo-de-objetos-9-1600.webp",
    "imagenesInteriores": [
      "/galerias/proyectos2/grupo-de-2-objetos-15-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-35-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-38-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-16-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-18-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-37-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-26-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-20-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-21-1600.webp",
      "/galerias/proyectos2/grupo-de-2-objetos-7-1600.webp",
    ]
  },
  {
    "id": 2,
    "nombre": "Villa Espada",
    "tipo": "Villa de lujo, Encargo",
    "estado": "Construida",
    "ubicacion": "Playa Nueva Romana, República Dominicana",
    "precio": "1225 por m²",
    "habitaciones": 6,
    "banos": 7.5,
    "garaje": 4,
    "area": "645 m²",
    "amenidades": ["Piscina privada", "Jardín tropical", "WiFi", "Aire acondicionado", "Cocina gourmet", "Terraza panorámica", "Seguridad 24/7", "Cancha de tenis", "Cocina fria","Cocina caliente","Marquesina 4","Area BBQ","Terraza"],
    "descripcion": "Majestuosa villa rodeada de exuberante vegetación tropical. Diseño arquitectónico único que combina lujo y naturaleza, ofreciendo privacidad total y vistas espectaculares.",
    "imagenPrincipal": "/galerias/proyectos/grupo-de-2-objetos-4-1600.webp",
    "imagenesInteriores": [
      "/galerias/proyectos/grupo-de-2-objetos-41-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-50-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-51-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-52-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-53-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-48-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-47-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-62-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-60-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-73-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-77-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-45-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-67-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-57-1600.webp",
      "/galerias/proyectos/grupo-de-2-objetos-99-1600.webp",


    ]
  },
  {
    "id": 3,
    "nombre": "Villa Marina Azul 54",
    "tipo": "Villa de lujo",
    "estado": "Construida-Vendida",
    "ubicacion": "Playa Nueva Romana, República Dominicana",
    "precio": 350000,
    "habitaciones": 4,
    "banos": 4.5,
    "garaje": 2,
    "area": "310 m² ",
    "amenidades": ["Piscina privada", "Terraza", "Sala,Comedor", "Cocina moderna", "WiFi", "Aire acondicionado", "Seguridad24/7"],
    "descripcion": "Hermosa villa ubicada en una zona privilegiada de Playa Nueva Romana. Con amplios espacios sociales que incluyen sala, comedor y cocina moderna, además de una terraza con piscina privada que ofrece vistas espectaculares al mar.",
    "imagenPrincipal": "/galerias/proyectos4/marina-azul-0-1600.webp",
    "imagenesInteriores": [
      "/galerias/proyectos4/marina-azul-1-1600.webp",
      "/galerias/proyectos4/marina-azul-2-1600.webp",
      "/galerias/proyectos4/marina-azul-3-1600.webp",
      "/galerias/proyectos4/marina-azul-4-1600.webp",
      "/galerias/proyectos4/marina-azul-7-1600.webp"
    ]
  },
  {
  "id": 4,
  "nombre": "Villa Tai",
  "tipo": "Villa de lujo",
  "estado": "En construcción",
  "ubicacion": "Residencial Carey 04, Playa Nueva Romana, República Dominicana",
  "precio": 559000,
  "habitaciones": 4,
  "banos": 4.5,
  "garaje": 2,
  "area": "340 m²",
  "amenidades": [
    "Piscina privada",
    "Terraza destechada",
    "Sala de estar (Family room)",
    "Instalaciones de aire acondicionado",
    "Línea blanca incluida",
    "Puertas de madera de roble",
    "Gabinetes en melamina y roble",
    "Clósets laminados",
    "Topes de cuarzo",
    "Escalera flotante de hierro, madera y/o vidrio",
    "Pisos de mármol y porcelanato"
  ],
  "descripcion": "Villa contemporánea a estrenar en Playa Nueva Romana. Diseño abierto con acabados premium, piscina y amplias áreas sociales. Financiamiento flexible: 10 % inicial, 40 % durante la construcción y 50 % contra entrega (Diciembre 2025). Perfecta para quienes buscan confort y exclusividad cerca del mar.",
  "imagenPrincipal": "/galerias/proyectos3/RenderFrente-1600.webp",
  "imagenesInteriores": [
    "/galerias/proyectos3/Render1-1600.webp",
    "/galerias/proyectos3/Render2-1600.webp",
    "/galerias/proyectos3/Render3-1600.webp",
    "/galerias/proyectos3/Render4-1600.webp",
    "/galerias/proyectos3/Render5-1600.webp",
    "/galerias/proyectos3/Render6-1600.webp",
    "/galerias/proyectos3/Render7-1600.webp"
    
  ]
},


];