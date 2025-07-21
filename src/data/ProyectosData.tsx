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


export const proyectosData: Proyecto[] = [
  {
    "id": 1,
    "nombre": "Villa Elena Duplex",
    "tipo": "Villa Duplex",
    "estado": "Vendida",
    "ubicacion": "Marina Blanca 13/14 playa nueva Romana, República Dominicana",
    "precio": 350000,
    "habitaciones": 3,
    "banos": 3.5,
    "garaje": 2,
    "area": "280 m²",
    "amenidades": ["Piscina comunitaria", "Área de juegos", "WiFi", "Aire acondicionado", "Cocina moderna", "Terraza", "Seguridad 24/7",],
    "descripcion": "Elegante residencial ubicado en una zona privilegiada de Santo Domingo. Con amplios espacios y acabados de primera calidad, ofrece la perfecta combinación entre comodidad y estilo de vida moderno.",
    "imagenPrincipal": "/proyectos2/grupo-de-objetos-9.avif",
    "imagenesInteriores": [
      "/proyectos2/grupo-de-2-objetos-15.avif",
      "/proyectos2/grupo-de-2-objetos-35.webp",
      "/proyectos2/grupo-de-2-objetos-38.webp",
      "/proyectos2/grupo-de-2-objetos-16.webp",
      "/proyectos2/grupo-de-2-objetos-18.webp",
      "/proyectos2/grupo-de-2-objetos-37.avif",
      "/proyectos2/grupo-de-2-objetos-26.webp",
      "/proyectos2/grupo-de-2-objetos-20.webp",
      "/proyectos2/grupo-de-2-objetos-21.webp",
      "/proyectos2/grupo-de-2-objetos-7.webp",
    ]
  },
  {
    "id": 2,
    "nombre": "Villa Espada",
    "tipo": "Villa de lujo, Encargo",
    "estado": "Construida",
    "ubicacion": "Playa Nueva Romana, República Dominicana",
    "precio": 1225,
    "habitaciones": 6,
    "banos": 7.5,
    "garaje": 4,
    "area": "645 m² costo metro ",
    "amenidades": ["Piscina privada", "Jardín tropical", "WiFi", "Aire acondicionado", "Cocina gourmet", "Terraza panorámica", "Seguridad 24/7", "Cancha de tenis", "Cocina fria","Cocina caliente","Marquesina 4","Area BBQ","Terraza"],
    "descripcion": "Majestuosa villa rodeada de exuberante vegetación tropical. Diseño arquitectónico único que combina lujo y naturaleza, ofreciendo privacidad total y vistas espectaculares.",
    "imagenPrincipal": "/proyectos/grupo-de-2-objetos-4.webp",
    "imagenesInteriores": [
      "/proyectos/grupo-de-2-objetos-41.webp",
      "/proyectos/grupo-de-2-objetos-50.webp",
      "/proyectos/grupo-de-2-objetos-51.webp",
      "/proyectos/grupo-de-2-objetos-52.webp",
      "/proyectos/grupo-de-2-objetos-53.webp",
      "/proyectos/grupo-de-2-objetos-48.webp",
      "/proyectos/grupo-de-2-objetos-47.webp",
      "/proyectos/grupo-de-2-objetos-62.webp",
      "/proyectos/grupo-de-2-objetos-60.webp",
      "/proyectos/grupo-de-2-objetos-73.webp",
      "/proyectos/grupo-de-2-objetos-77.webp",
      "/proyectos/grupo-de-2-objetos-45.webp",
      "/proyectos/grupo-de-2-objetos-67.webp",
      "/proyectos/grupo-de-2-objetos-57.webp",
      "/proyectos/grupo-de-2-objetos-99.webp",


    ]
  },
  {
    "id": 3,
    "nombre": "Villa Marina Azul 54",
    "tipo": "Villa de lujo",
    "estado": "Vendida",
    "ubicacion": "Playa Nueva Romana, República Dominicana",
    "precio": 350000,
    "habitaciones": 4,
    "banos": 4.5,
    "garaje": 2,
    "area": "310 m² construcción",
    "amenidades": ["Piscina privada", "Terraza", "Sala,Comedor", "Cocina moderna", "WiFi", "Aire acondicionado", "Seguridad24/7"],
    "descripcion": "Hermosa villa ubicada en una zona privilegiada de Playa Nueva Romana. Con amplios espacios sociales que incluyen sala, comedor y cocina moderna, además de una terraza con piscina privada que ofrece vistas espectaculares al mar.",
    "imagenPrincipal": "/proyectos4/marina-azul-0.avif",
    "imagenesInteriores": [
      "/proyectos4/marina-azul-1.webp",
      "/proyectos4/marina-azul-2.avif",
      "/proyectos4/marina-azul-3.avif",
      "/proyectos4/marina-azul-4.avif",
      "/proyectos4/marina-azul-7.avif"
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
  "area": "340 m² construcción",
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
  "imagenPrincipal": "/proyectos3/RenderFrente.jpeg",
  "imagenesInteriores": [
    "/proyectos3/Render1.jpeg",
    "/proyectos3/Render2.jpeg",
    "/proyectos3/Render3.jpeg",
    "/proyectos3/Render4.jpeg",
    "/proyectos3/Render5.avif",
    "/proyectos3/Render6.avif",
    "/proyectos3/Render7.avif"
    
  ]
},


];