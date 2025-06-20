export interface Proyecto {
  id: number;
  nombre: string;
  tipo: string;
  ubicacion: string;
  precio: number;               // era number, ahora string para "$1,850,000"
  habitaciones: number;
  banos: number;
  garaje: number;               // nuevo campo
  area: string;                 // nuevo campo
  amenidades: string[];         // nuevo campo
  descripcion: string;
  imagenPrincipal: string;      // en vez de `imagen`
  imagenesInteriores: string[]; // nuevo campo
}


export const proyectosData: Proyecto[] = [
  {
    "id": 1,
    "nombre": "Villa Jardines del Sol",
    "tipo": "Villa Duplex",
    "ubicacion": "Santo Domingo, República Dominicana",
    "precio": 4850000,
    "habitaciones": 3,
    "banos": 3,
    "garaje": 2,
    "area": "420 m²",
    "amenidades": ["Piscina comunitaria", "Área de juegos", "WiFi", "Aire acondicionado", "Cocina moderna", "Terraza", "Seguridad 24/7", "Gimnasio"],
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
      "/proyectos2/grupo-de-2-objetos-11.webp",
    ]
  },
  {
    "id": 2,
    "nombre": "Villa Los Pinos",
    "tipo": "Villa de lujo",
    "ubicacion": "La Romana, República Dominicana",
    "precio": 3200000,
    "habitaciones": 4,
    "banos": 5,
    "garaje": 3,
    "area": "850 m²",
    "amenidades": ["Piscina privada", "Jardín tropical", "WiFi", "Aire acondicionado", "Cocina gourmet", "Terraza panorámica", "Seguridad 24/7", "Cancha de tenis"],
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

    ]
  },
  {
  "id": 4,
  "nombre": "Villa Tai",
  "tipo": "Villa de lujo",
  "ubicacion": "Residencial Carey 04, Playa Nueva Romana, República Dominicana",
  "precio": 32505000,
  "habitaciones": 4,
  "banos": 4.5,
  "garaje": 2,
  "area": "310 m² construcción",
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
  "descripcion": "Villa contemporánea a estrenar en Playa Nueva Romana. Diseño abierto con acabados premium, piscina y amplias áreas sociales. Financiamiento flexible: 10 % inicial, 40 % durante la construcción y 50 % contra entrega (febrero 2024). Perfecta para quienes buscan confort y exclusividad cerca del mar.",
  "imagenPrincipal": "/proyectos3/RenderFrente.jpeg",
  "imagenesInteriores": [
    "/proyectos3/Render1.jpeg",
    "/proyectos3/Render2.jpeg",
    "/proyectos3/Render3.jpeg",
    "/proyectos3/Render4.jpeg"
  ]
}

];