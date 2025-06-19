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
    "imagenPrincipal": "/proyectos2/grupo-de-2-objetos-9.png",
    "imagenesInteriores": [
      "/proyectos2/grupo-de-2-objetos-15.png",
      "/proyectos2/grupo-de-2-objetos-35.png",
      "/proyectos2/grupo-de-2-objetos-38.png",
      "/proyectos2/grupo-de-2-objetos-16.png",
      "/proyectos2/grupo-de-2-objetos-18.png",
      "/proyectos2/grupo-de-2-objetos-37.png",
      "/proyectos2/grupo-de-2-objetos-26.png",
      "/proyectos2/grupo-de-2-objetos-20.png",
      "/proyectos2/grupo-de-2-objetos-21.png",
      "/proyectos2/grupo-de-2-objetos-7.png",
      "/proyectos2/grupo-de-2-objetos-11.png",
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
    "imagenPrincipal": "/proyectos/grupo-de-2-objetos-4.png",
    "imagenesInteriores": [
      "/proyectos/grupo-de-2-objetos-41.png",
      "/proyectos/grupo-de-2-objetos-50.png",
      "/proyectos/grupo-de-2-objetos-51.png",
      "/proyectos/grupo-de-2-objetos-52.png",
      "/proyectos/grupo-de-2-objetos-53.png",
      "/proyectos/grupo-de-2-objetos-48.png",
      "/proyectos/grupo-de-2-objetos-47.png",
      "/proyectos/grupo-de-2-objetos-62.png",
      "/proyectos/grupo-de-2-objetos-60.png",
      "/proyectos/grupo-de-2-objetos-73.png",
      "/proyectos/grupo-de-2-objetos-77.png",
      "/proyectos/grupo-de-2-objetos-45.png",
      "/proyectos/grupo-de-2-objetos-67.png",
      "/proyectos/grupo-de-2-objetos-57.png",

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
,
  {
    "id": 4,
    "nombre": "Casa del Lago",
    "tipo": "Casa de campo",
    "ubicacion": "Jarabacoa, República Dominicana",
    "precio": 1680000,
    "habitaciones": 4,
    "banos": 3,
    "garaje": 2,
    "area": "380 m²",
    "amenidades": ["Vista al lago", "Muelle privado", "WiFi", "Calefacción", "Cocina rústica", "Terraza de madera", "Seguridad", "Área de fogata"],
    "descripcion": "Refugio perfecto en las montañas dominicanas. Casa de campo con vistas espectaculares al lago y ambiente natural único. Ideal para escapadas y relajación total.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1571079570759-36aa732f3b8d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1571079570735-42aa732f3b8d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1571079570711-48aa732f3b8d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1571079570687-54aa732f3b8d?w=400&h=300&fit=crop"
    ]
  },
  {
    "id": 5,
    "nombre": "Edificio Aurora",
    "tipo": "Apartamento moderno",
    "ubicacion": "Santiago, República Dominicana",
    "precio": 1250000,
    "habitaciones": 2,
    "banos": 2,
    "garaje": 1,
    "area": "120 m²",
    "amenidades": ["Piscina", "Elevador", "WiFi", "Aire acondicionado", "Cocina moderna", "Balcón", "Seguridad 24/7", "Área de BBQ"],
    "descripcion": "Apartamento contemporáneo en edificio boutique. Diseño minimalista con espacios amplios y mucha luz natural. Perfecto para parejas o profesionales jóvenes.",
    "imagenPrincipal": "/proyectos/grupo-de-2-objetos-5.png",
    "imagenesInteriores": [
      "/proyectos/grupo-de-2-objetos-1.png",
      "/proyectos/grupo-de-2-objetos-2.png",
      "/proyectos/grupo-de-2-objetos-3.png",
      "/proyectos/grupo-de-2-objetos-4.png",
      "/proyectos/grupo-de-2-objetos-6.png",
      "/proyectos/grupo-de-2-objetos-7.png"
    ]
  },
  {
    "id": 6,
    "nombre": "Proyecto VistaMar",
    "tipo": "Apartamento frente al mar",
    "ubicacion": "Boca Chica, República Dominicana",
    "precio": 2100000,
    "habitaciones": 3,
    "banos": 3,
    "garaje": 2,
    "area": "220 m²",
    "amenidades": ["Vista al mar", "Piscina infinita", "WiFi", "Aire acondicionado", "Cocina gourmet", "Terraza", "Seguridad 24/7", "Acceso a playa"],
    "descripcion": "Apartamento frente al mar con vistas panorámicas al Caribe. Ubicación privilegiada con acceso directo a la playa y todas las comodidades modernas.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1581858726788-75bc0f6a952d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1581858726764-81bc0f6a952d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1581858726740-87bc0f6a952d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1581858726716-93bc0f6a952d?w=400&h=300&fit=crop"
    ]
  }
];