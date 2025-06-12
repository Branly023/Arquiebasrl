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
    "nombre": "Residencial El Mirador",
    "tipo": "Residencial",
    "ubicacion": "Santo Domingo, República Dominicana",
    "precio": 1850000,
    "habitaciones": 4,
    "banos": 3,
    "garaje": 2,
    "area": "420 m²",
    "amenidades": ["Piscina comunitaria", "Área de juegos", "WiFi", "Aire acondicionado", "Cocina moderna", "Terraza", "Seguridad 24/7", "Gimnasio"],
    "descripcion": "Elegante residencial ubicado en una zona privilegiada de Santo Domingo. Con amplios espacios y acabados de primera calidad, ofrece la perfecta combinación entre comodidad y estilo de vida moderno.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1600607688960-e095e31f8de4?w=400&h=300&fit=crop"
    ]
  },
  {
    "id": 2,
    "nombre": "Villa Los Pinos",
    "tipo": "Villa de lujo",
    "ubicacion": "La Romana, República Dominicana",
    "precio": 3200000,
    "habitaciones": 6,
    "banos": 5,
    "garaje": 3,
    "area": "850 m²",
    "amenidades": ["Piscina privada", "Jardín tropical", "WiFi", "Aire acondicionado", "Cocina gourmet", "Terraza panorámica", "Seguridad 24/7", "Cancha de tenis"],
    "descripcion": "Majestuosa villa rodeada de exuberante vegetación tropical. Diseño arquitectónico único que combina lujo y naturaleza, ofreciendo privacidad total y vistas espectaculares.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1493809842364-78817add7ffb?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1618219908412-a29a1bb7b86e?w=800&h=600&fit=crop"
    ]
  },
  {
    "id": 3,
    "nombre": "Torre Central",
    "tipo": "Apartamento de lujo",
    "ubicacion": "Distrito Nacional, República Dominicana",
    "precio": 2450000,
    "habitaciones": 3,
    "banos": 2,
    "garaje": 2,
    "area": "180 m²",
    "amenidades": ["Piscina en azotea", "Gym moderno", "WiFi", "Aire acondicionado", "Cocina integrada", "Balcón", "Seguridad 24/7", "Área social"],
    "descripcion": "Moderno apartamento en el corazón de la ciudad. Torre de lujo con acabados premium y vistas panorámicas. Perfecta ubicación para el estilo de vida urbano.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1560448204-61dc36dc98c8?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1560448204-e1c5b0b4b4f4?w=400&h=300&fit=crop"
    ]
  },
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
    "precio": "$1,250,000",
    "habitaciones": 2,
    "banos": 2,
    "garaje": 1,
    "area": "120 m²",
    "amenidades": ["Piscina", "Elevador", "WiFi", "Aire acondicionado", "Cocina moderna", "Balcón", "Seguridad 24/7", "Área de BBQ"],
    "descripcion": "Apartamento contemporáneo en edificio boutique. Diseño minimalista con espacios amplios y mucha luz natural. Perfecto para parejas o profesionales jóvenes.",
    "imagenPrincipal": "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop",
    "imagenesInteriores": [
      "https://images.unsplash.com/photo-1586105251261-72a756497a11?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1586105251234-89a756497a11?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1586105251207-95a756497a11?w=400&h=300&fit=crop",
      "https://images.unsplash.com/photo-1586105251180-101a756497a11?w=400&h=300&fit=crop"
    ]
  },
  {
    "id": 6,
    "nombre": "Proyecto VistaMar",
    "tipo": "Apartamento frente al mar",
    "ubicacion": "Boca Chica, República Dominicana",
    "precio": "$2,100,000",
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