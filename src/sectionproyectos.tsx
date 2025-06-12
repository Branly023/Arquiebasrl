import { Button, Card, CardHeader, Image } from '@heroui/react';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { proyectosData } from './data/ProyectosData';

// Interfaz para las características de la villa
interface CaracteristicasVilla {
  nombre: string;
  ubicacion: string;
  precio: string;
  habitaciones: number;
  banos: number;
  garaje: number;
  area: string;
  amenidades: string[];
  descripcion: string;
}

// Interfaz para las props del componente de carrusel
interface ProyectoConCarruselProps {
  imagenPrincipal?: string;
  imagenesInteriores?: string[];
  caracteristicas?: CaracteristicasVilla;
}

// Datos de los proyectos (puedes mover esto a un archivo separado)


export default function ProyectosSection() {
  const navigate = useNavigate();
  const [visibleCards, setVisibleCards] = useState<boolean[]>([]);

  // Efecto para manejar la animación escalonada
  useEffect(() => {
    const timer = setTimeout(() => {
      proyectosData.forEach((_, index) => {
        setTimeout(() => {
          setVisibleCards(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 150); // Cada card aparece con 150ms de diferencia
      });
    }, 200); // Delay inicial de 200ms

    return () => clearTimeout(timer);
  }, []);

  // Función para manejar la navegación y pasar datos
  const handleProyectoClick = (proyecto: any, index: number) => {
    console.log('Navegando a proyecto:', proyecto.nombre);
    navigate(`/proyectos/${proyecto.id}`, { 
      state: {
        imagenPrincipal: proyecto.imagenPrincipal,
        imagenesInteriores: proyecto.imagenesInteriores,
        caracteristicas: {
          nombre: proyecto.nombre,
          ubicacion: proyecto.ubicacion,
          precio: proyecto.precio,
          habitaciones: proyecto.habitaciones,
          banos: proyecto.banos,
          garaje: proyecto.garaje,
          area: proyecto.area,
          amenidades: proyecto.amenidades,
          descripcion: proyecto.descripcion
        }
      }
    });
  };

  return (
    <section
      id="proyectos"
      className="px-6 pt-20 pb-16 mt-4 max-w-7xl mx-auto bg-gray-100"
    >
      {/* Encabezado */}
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#20317a] after:rounded">
          Nuestros Proyectos
        </h2>
      </div>

      {/* Grid de tarjetas con HeroUI y animaciones */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {proyectosData.slice(0, 12).map((proyecto, index) => (
          <div
            key={proyecto.id}
            className={`transform transition-all duration-700 ease-out ${
              visibleCards[index] 
                ? 'translate-x-0 opacity-100' 
                : '-translate-x-full opacity-0'
            }`}
            style={{
              transitionDelay: `${index * 50}ms` // Pequeño delay adicional para suavizar
            }}
          >
            <Card
            isPressable
              className="relative col-span-1 h-[300px] cursor-pointer transition-all duration-300 ease-in-out hover:opacity-80 hover:scale-[1.02] hover:shadow-xl"
              onPress={() => handleProyectoClick(proyecto, index)}
            >
              <CardHeader className="absolute z-10 top-1 flex-col !items-start">
                <p className="text-tiny text-white/60 uppercase font-bold">
                  {proyecto.ubicacion}
                </p>
                <h4 className="text-white font-medium text-lg">
                  {proyecto.nombre}
                </h4>
              </CardHeader>
              <Image
                removeWrapper
                alt={proyecto.nombre}
                className="z-0 w-full h-full object-cover transition-all duration-300"
                src={proyecto.imagenPrincipal}
              />
            </Card>
          </div>
        ))}
      </div>

      {/* Botón "VER TODOS" */}
      <div className="mt-12 text-center">
        <Button
          onPress={() => navigate('/proyectos/all')}
          className="sm:w-auto px-8 py-3 text-lg font-semibold bg-[#20317a] text-white hover:opacity-90 rounded-md shadow transition-all duration-300 hover:scale-105"
        >
          VER TODOS
        </Button>
      </div>
    </section>
  );
}
