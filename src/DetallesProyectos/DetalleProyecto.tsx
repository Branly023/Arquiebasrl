import React, { useState, useEffect } from 'react';
import { Card, CardBody, Button, Chip, Skeleton } from '@heroui/react';
import { ChevronLeft, ChevronRight, MapPin, Bed, Bath, Car, Maximize, Wifi, Utensils, TreePine, MessageCircle } from 'lucide-react';
import type { JSX } from 'react/jsx-runtime';
import {Image} from "@heroui/react";
import CustomNavbar from '../Customnavbar';
import { useLocation, useParams } from 'react-router-dom';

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

interface ProyectoConCarruselProps {
  imagenPrincipal?: string;
  imagenesInteriores?: string[];
  caracteristicas?: CaracteristicasVilla;
}

const ProyectoConCarrusel: React.FC<ProyectoConCarruselProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set());
  const { state } = useLocation();
  const { id } = useParams();

  const { imagenPrincipal, imagenesInteriores, caracteristicas } = state || {};
  const handleImageLoad = (url: string) => {
    setLoadedImages(prev => {
      const newSet = new Set(prev);
      newSet.add(url);
      return newSet;
    });
  };

  const itemsPerPage = 4;
  const totalPages = Math.ceil(imagenesInteriores.length / itemsPerPage);

  // Simular carga inicial
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Precargar todas las imágenes del carrusel
  useEffect(() => {
    imagenesInteriores.forEach(url => {
      const img = new window.Image();
      img.onload = () => handleImageLoad(url);
      img.onerror = () => handleImageLoad(url); // También marcamos como cargada en caso de error
      img.src = url;
    });
  }, [imagenesInteriores]);

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const getCurrentImages = () => {
    const start = currentIndex * itemsPerPage;
    return imagenesInteriores.slice(start, start + itemsPerPage);
  };

  const getIcon = (amenidad: string) => {
    const iconMap: Record<string, JSX.Element> = {
      'WiFi': <Wifi className="w-4 h-4" />,
      'Cocina gourmet': <Utensils className="w-4 h-4" />,
      'Jardín tropical': <TreePine className="w-4 h-4" />,
    };
    return iconMap[amenidad] || null;
  };

  return (
    <CustomNavbar>
      <div className="max-w-7xl mx-auto p-4 sm:p-6 bg-gradient-to-br from-blue-50 to-gray-100 min-h-screen">
        <div className="grid grid-cols-1 lg:grid-cols-2 mt-14 gap-6 lg:gap-8 items-start">

          {/* Sección Izquierda - Imagen y Carrusel */}
          <div className="space-y-4 sm:space-y-6">
            {/* Imagen Principal */}
            <Card className="overflow-hidden shadow-2xl">
              <CardBody className="p-0">
               <div className="relative w-full h-64 sm:h-80 lg:h-96">
                <img
                  src={imagenPrincipal}
                  alt="Principal"
                  loading="eager"
                  className="w-full h-full object-cover"
                  onLoad={() => handleImageLoad(imagenPrincipal)}
                />
                {!loadedImages.has(imagenPrincipal) && (
                  <Skeleton className="absolute inset-0 animate-pulse bg-gray-200" />
                )}
              </div>

              </CardBody>
            </Card>

            {/* Carrusel de Imágenes Interiores */}
            <Card className="shadow-xl">
              <CardBody className="p-3 sm:p-4">
                <div className="flex items-center justify-between mb-3 sm:mb-4">
                  {isLoading ? (
                    <Skeleton className="w-32 h-6 animate-pulse bg-gray-200" />
                  ) : (
                    <h3 className="text-base sm:text-lg font-semibold text-gray-800">
                      Galería Interior
                    </h3>
                  )}
                  <div className="flex gap-2">
                    <Button
                      isIconOnly
                      size="sm"
                      variant="flat"
                      onPress={prevSlide}
                      isDisabled={totalPages <= 1 || isLoading}
                      className="bg-white/80 hover:bg-white"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </Button>
                    <Button
                      isIconOnly
                      size="sm"
                      variant="flat"
                      onPress={nextSlide}
                      isDisabled={totalPages <= 1 || isLoading}
                      className="bg-white/80 hover:bg-white"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-2 gap-2 sm:gap-3">
                  {getCurrentImages().map((imagen, index) => (
                    <div
                      key={`${currentIndex}-${index}`}
                      className="relative overflow-hidden rounded-lg group cursor-pointer w-full"
                    >
                      {!loadedImages.has(imagen) ? (
                        <Skeleton className="w-full h-24 sm:h-32 animate-pulse bg-gray-200" />
                      ) : (
                        <>
                          <img
                            src={imagen}
                            alt={`Interior ${currentIndex * itemsPerPage + index + 1}`}
                            className="w-full h-24 sm:h-32 object-cover transition-transform duration-300 group-hover:scale-110"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                        </>
                      )}
                    </div>
                  ))}
                </div>

                {totalPages > 1 && !isLoading && (
                  <div className="flex justify-center mt-3 sm:mt-4 gap-2">
                    {Array.from({ length: totalPages }, (_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentIndex(i)}
                        className={`w-2 h-2 rounded-full transition-colors ${
                          i === currentIndex ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                )}
              </CardBody>
            </Card>
          </div>

          {/* Sección Derecha - Características */}
          <div className="space-y-4 sm:space-y-6">
            <Card className="shadow-2xl">
              <CardBody className="p-4 sm:p-6">
                {/* Encabezado */}
                <div className="mb-4 sm:mb-6">
                  {isLoading ? (
                    <>
                      <Skeleton className="w-3/4 h-8 mb-2 animate-pulse bg-gray-200" />
                      <Skeleton className="w-1/2 h-5 mb-4 animate-pulse bg-gray-200" />
                      <Skeleton className="w-1/3 h-10 animate-pulse bg-gray-200" />
                    </>
                  ) : (
                    <>
                      <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-2">
                        {caracteristicas.nombre}
                      </h1>
                      <div className="flex items-center text-gray-600 mb-4">
                        <MapPin className="w-4 h-4 mr-2" />
                        <span className="text-sm sm:text-base">{caracteristicas.ubicacion}</span>
                      </div>
                      <div className="text-3xl sm:text-4xl font-bold text-blue-600">
                        {caracteristicas.precio}
                      </div>
                    </>
                  )}
                </div>

                {/* Especificaciones Principales */}
                <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-2 gap-3 sm:gap-4 mb-4 sm:mb-6">
                  {isLoading ? (
                    Array.from({ length: 4 }, (_, i) => (
                      <Skeleton key={i} className="h-20 sm:h-24 rounded-lg animate-pulse bg-gray-200" />
                    ))
                  ) : (
                    <>
                      <div className="flex items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg">
                        <Bed className="w-5 h-5 sm:w-6 sm:h-6 text-blue-600 mr-2 sm:mr-3" />
                        <div>
                          <div className="font-semibold text-base sm:text-lg">{caracteristicas.habitaciones}</div>
                          <div className="text-xs sm:text-sm text-gray-600">Habitaciones</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg">
                        <Bath className="w-5 h-5 sm:w-6 sm:h-6 text-green-600 mr-2 sm:mr-3" />
                        <div>
                          <div className="font-semibold text-base sm:text-lg">{caracteristicas.banos}</div>
                          <div className="text-xs sm:text-sm text-gray-600">Baños</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg">
                        <Car className="w-5 h-5 sm:w-6 sm:h-6 text-purple-600 mr-2 sm:mr-3" />
                        <div>
                          <div className="font-semibold text-base sm:text-lg">{caracteristicas.garaje}</div>
                          <div className="text-xs sm:text-sm text-gray-600">Garajes</div>
                        </div>
                      </div>

                      <div className="flex items-center justify-center p-3 sm:p-4 bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg">
                        <Maximize className="w-5 h-5 sm:w-6 sm:h-6 text-orange-600 mr-2 sm:mr-3" />
                        <div>
                          <div className="font-semibold text-base sm:text-lg">{caracteristicas.area}</div>
                          <div className="text-xs sm:text-sm text-gray-600">Área total</div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                {/* Descripción */}
                <div className="mb-4 sm:mb-6">
                  {isLoading ? (
                    <>
                      <Skeleton className="w-1/3 h-6 mb-3 animate-pulse bg-gray-200" />
                      <Skeleton className="w-full h-4 mb-2 animate-pulse bg-gray-200" />
                      <Skeleton className="w-full h-4 mb-2 animate-pulse bg-gray-200" />
                      <Skeleton className="w-3/4 h-4 animate-pulse bg-gray-200" />
                    </>
                  ) : (
                    <>
                      <h3 className="text-lg sm:text-xl font-semibold mb-3 text-gray-800">Descripción</h3>
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                        {caracteristicas.descripcion}
                      </p>
                    </>
                  )}
                </div>

                {/* Amenidades */}
                <div className="mb-4 sm:mb-6">
                  {isLoading ? (
                    <>
                      <Skeleton className="w-1/4 h-6 mb-4 animate-pulse bg-gray-200" />
                      <div className="flex flex-wrap gap-2">
                        {Array.from({ length: 6 }, (_, i) => (
                          <Skeleton key={i} className="w-24 h-8 rounded-full animate-pulse bg-gray-200" />
                        ))}
                      </div>
                    </>
                  ) : (
                    <>
                      <h3 className="text-lg sm:text-xl font-semibold mb-4 text-gray-800">Amenidades</h3>
                      <div className="flex flex-wrap gap-2">
                        {caracteristicas.amenidades.map((amenidad, index) => (
                          <Chip
                            key={index}
                            variant="flat"
                            color="primary"
                            startContent={getIcon(amenidad)}
                            className="text-xs sm:text-sm"
                          >
                            {amenidad}
                          </Chip>
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Botones de Acción */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {isLoading ? (
                    <>
                      <Skeleton className="h-12 sm:h-14 flex-1 rounded-lg animate-pulse bg-gray-200" />
                      <Skeleton className="h-12 sm:h-14 flex-1 rounded-lg animate-pulse bg-gray-200" />
                    </>
                  ) : (
                     <>
                      <Button
                        className="flex-1 sm:flex-1 bg-[#274589] text-white font-semibold sm:py-2"
                        startContent={<MessageCircle className="w-5 h-5" />}
                        onPress={() => window.open('https://wa.me/1234567890?text=Hola, estoy interesado en la propiedad ' + caracteristicas.nombre, '_blank')}
                      >
                        Contactar por WhatsApp
                      </Button>
                    </>
                  )}
                </div>
              </CardBody>
            </Card>
          </div>
        </div>
      </div>
    </CustomNavbar>
  );
};

export default ProyectoConCarrusel;