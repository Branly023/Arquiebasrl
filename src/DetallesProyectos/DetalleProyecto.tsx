"use client"

import type React from "react"
import { useState, useEffect, useCallback, useMemo, useTransition } from "react"
import { Card, CardBody, Button, Chip, Skeleton, Modal, ModalContent, ModalBody } from "@heroui/react"
import {
  ChevronLeft,
  ChevronRight,
  MapPin,
  Bed,
  Bath,
  Car,
  Maximize,
  Wifi,
  Utensils,
  TreePine,
  MessageCircle,
  X,
  ZoomIn,
  Share2,
  Heart,
  Home,
  Check,
} from "lucide-react"
import type { JSX } from "react/jsx-runtime"
import CustomNavbar from "../Customnavbar"
import { useLocation, useParams } from "react-router-dom"

interface CaracteristicasVilla {
  nombre: string
  tipo?: string
  estado?: string
  ubicacion: string
  precio: string | number
  habitaciones: number
  banos: number
  garaje: number
  area: string
  amenidades: string[]
  descripcion: string
}

interface ProyectoConCarruselProps {
  imagenPrincipal?: string
  imagenesInteriores?: string[]
  caracteristicas?: CaracteristicasVilla
}

const ProyectoConCarrusel: React.FC<ProyectoConCarruselProps> = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isLoading, setIsLoading] = useState(true)
  const [loadedImages, setLoadedImages] = useState<Set<string>>(new Set())
  const [isLightboxOpen, setIsLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const [isFavorite, setIsFavorite] = useState(false)
  const [shareSuccess, setShareSuccess] = useState(false)
  const [isPending, startTransition] = useTransition()
  const { state } = useLocation()
  const { id } = useParams()

  const { imagenPrincipal, imagenesInteriores, caracteristicas } = state || {}

  // Memoizar las imágenes para evitar recálculos
  const allImages = useMemo(() => [imagenPrincipal, ...imagenesInteriores], [imagenPrincipal, imagenesInteriores])

  // Función optimizada para formatear precio
  const formatearPrecio = useCallback((precio: string | number): string => {
    if (typeof precio === "string") {
      if (precio.toLowerCase().includes("por m²")) {
        const numericPrice = Number.parseFloat(precio.replace(/[^\d.-]/g, ""))
        if (!isNaN(numericPrice)) {
          return `US$ ${numericPrice.toLocaleString("en-US")} x m²`
        }
      }
      if (precio.includes("US$")) return precio
      const numericPrice = Number.parseFloat(precio.replace(/[^\d.-]/g, ""))
      if (!isNaN(numericPrice)) {
        return `US$ ${numericPrice.toLocaleString("en-US")}`
      }
      return precio
    }
    if (typeof precio === "number") {
      return `US$ ${precio.toLocaleString("en-US")}`
    }
    return "Precio no disponible"
  }, [])

  const handleImageLoad = useCallback((url: string) => {
    setLoadedImages((prev) => {
      const newSet = new Set(prev)
      newSet.add(url)
      return newSet
    })
  }, [])

  const itemsPerPage = 4
  const totalPages = Math.ceil(imagenesInteriores?.length / itemsPerPage) || 0

  // Reducir tiempo de carga simulada
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 800)
    return () => clearTimeout(timer)
  }, [])

  // Precargar solo imagen principal y primeras 4 imágenes
  useEffect(() => {
    if (imagenesInteriores && imagenesInteriores.length > 0) {
      // Precargar imagen principal primero
      if (imagenPrincipal) {
        const mainImg = new window.Image()
        mainImg.onload = () => handleImageLoad(imagenPrincipal)
        mainImg.onerror = () => handleImageLoad(imagenPrincipal)
        mainImg.src = imagenPrincipal
      }

      // Precargar solo las primeras 4 imágenes interiores
      const initialImages = imagenesInteriores.slice(0, 7)
      initialImages.forEach((url: string, index: number) => {
        if (url) {
          setTimeout(() => {
            const img = new window.Image()
            img.onload = () => handleImageLoad(url)
            img.onerror = () => handleImageLoad(url)
            img.src = url
          }, index * 50)
        }
      })
    }
  }, [imagenPrincipal, imagenesInteriores, handleImageLoad])

  // Precargar imágenes de la página siguiente cuando se cambia de página
  useEffect(() => {
    const start = currentIndex * itemsPerPage
    const end = start + itemsPerPage
    const currentPageImages = imagenesInteriores?.slice(start, end) || []

    currentPageImages.forEach((url: string) => {
      if (url && !loadedImages.has(url)) {
        const img = new window.Image()
        img.onload = () => handleImageLoad(url)
        img.onerror = () => handleImageLoad(url)
        img.src = url
      }
    })
  }, [currentIndex, imagenesInteriores, loadedImages, handleImageLoad, itemsPerPage])

  const nextSlide = useCallback(() => {
    startTransition(() => {
      setCurrentIndex((prev) => (prev + 1) % totalPages)
    })
  }, [totalPages])

  const prevSlide = useCallback(() => {
    startTransition(() => {
      setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages)
    })
  }, [totalPages])

  const getCurrentImages = useCallback(() => {
    const start = currentIndex * itemsPerPage
    return imagenesInteriores?.slice(start, start + itemsPerPage) || []
  }, [currentIndex, itemsPerPage, imagenesInteriores])

  // Función para compartir mejorada
  const handleShare = useCallback(async () => {
    const shareData = {
      title: caracteristicas?.nombre || "Propiedad Exclusiva",
      text: `Mira esta increíble propiedad: ${caracteristicas?.nombre} - ${formatearPrecio(caracteristicas?.precio)}`,
      url: window.location.href,
    }

    try {
      // Intentar usar la Web Share API si está disponible
      if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
        await navigator.share(shareData)
        setShareSuccess(true)
        setTimeout(() => setShareSuccess(false), 2000)
      } else {
        // Fallback: copiar URL al portapapeles
        await navigator.clipboard.writeText(window.location.href)
        setShareSuccess(true)
        setTimeout(() => setShareSuccess(false), 2000)
      }
    } catch (error) {
      // Fallback adicional si clipboard API no funciona
      const textArea = document.createElement("textarea")
      textArea.value = window.location.href
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand("copy")
      document.body.removeChild(textArea)
      setShareSuccess(true)
      setTimeout(() => setShareSuccess(false), 2000)
    }
  }, [caracteristicas, formatearPrecio])

  // Funciones del lightbox optimizadas
  const openLightbox = useCallback((index: number) => {
    setLightboxIndex(index)
    setIsLightboxOpen(true)
    // Prevenir scroll del body
    document.body.style.overflow = "hidden"
  }, [])

  const closeLightbox = useCallback(() => {
    setIsLightboxOpen(false)
    // Restaurar scroll del body
    document.body.style.overflow = "unset"
  }, [])

  const getIcon = useCallback((amenidad: string) => {
    const iconMap: Record<string, JSX.Element> = {
      WiFi: <Wifi className="w-4 h-4" />,
      "Cocina gourmet": <Utensils className="w-4 h-4" />,
      "Jardín tropical": <TreePine className="w-4 h-4" />,
    }
    return iconMap[amenidad] || null
  }, [])

  // Hook para precarga inteligente en lightbox
  const preloadLightboxImage = useCallback(
    (index: number) => {
      const imageUrl = allImages[index]
      if (imageUrl && !loadedImages.has(imageUrl)) {
        const img = new window.Image()
        img.onload = () => handleImageLoad(imageUrl)
        img.onerror = () => handleImageLoad(imageUrl)
        img.src = imageUrl
      }
    },
    [allImages, loadedImages, handleImageLoad],
  )

  // Precargar imágenes adyacentes en lightbox
  useEffect(() => {
    if (isLightboxOpen) {
      // Precargar imagen actual
      preloadLightboxImage(lightboxIndex)
      // Precargar imagen siguiente
      if (lightboxIndex + 1 < allImages.length) {
        preloadLightboxImage(lightboxIndex + 1)
      }
      // Precargar imagen anterior
      if (lightboxIndex - 1 >= 0) {
        preloadLightboxImage(lightboxIndex - 1)
      }
    }
  }, [isLightboxOpen, lightboxIndex, preloadLightboxImage, allImages.length])

  const nextLightboxImage = useCallback(() => {
    const nextIndex = (lightboxIndex + 1) % allImages.length
    setLightboxIndex(nextIndex)
    // Precargar la siguiente imagen
    const preloadIndex = (nextIndex + 1) % allImages.length
    preloadLightboxImage(preloadIndex)
  }, [lightboxIndex, allImages.length, preloadLightboxImage])

  const prevLightboxImage = useCallback(() => {
    const prevIndex = (lightboxIndex - 1 + allImages.length) % allImages.length
    setLightboxIndex(prevIndex)
    // Precargar la imagen anterior
    const preloadIndex = (prevIndex - 1 + allImages.length) % allImages.length
    preloadLightboxImage(preloadIndex)
  }, [lightboxIndex, allImages.length, preloadLightboxImage])

  // Manejar teclas del teclado para el lightbox
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      if (isLightboxOpen) {
        if (e.key === "ArrowLeft") prevLightboxImage()
        if (e.key === "ArrowRight") nextLightboxImage()
        if (e.key === "Escape") closeLightbox()
      }
    }

    if (isLightboxOpen) {
      window.addEventListener("keydown", handleKeyPress)
    }

    return () => window.removeEventListener("keydown", handleKeyPress)
  }, [isLightboxOpen, prevLightboxImage, nextLightboxImage, closeLightbox])

  const currentImages = useMemo(() => getCurrentImages(), [getCurrentImages])

  return (
    <CustomNavbar>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50/30 relative">
        {/* Elementos decorativos simplificados */}
        <div className="hidden lg:block absolute top-0 left-0 w-64 h-64 bg-[#20317a]/3 rounded-full blur-2xl -translate-x-32 -translate-y-32"></div>
        <div className="hidden lg:block absolute bottom-0 right-0 w-64 h-64 bg-blue-400/3 rounded-full blur-2xl translate-x-32 translate-y-32"></div>

        <div className="relative max-w-7xl mx-auto p-4 sm:p-6">
          {/* Header simplificado */}
          <div className="text-center mb-8 mt-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-2xl mb-6 shadow-lg">
              <Home className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Detalles del{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] to-blue-600">
                Proyecto
              </span>
            </h1>
            <p className="text-gray-600 max-w-2xl mx-auto">Explora cada detalle de esta exclusiva propiedad</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
            {/* Sección Izquierda - Imagen y Carrusel */}
            <div className="space-y-6">
              {/* Imagen Principal Optimizada */}
              <Card className="group overflow-hidden shadow-xl bg-white border border-gray-200 hover:shadow-2xl transition-shadow duration-300">
                <CardBody className="p-0 relative">
                  <div className="relative w-full h-64 sm:h-80 lg:h-96 overflow-hidden">
                    <img
                      src={imagenPrincipal || "/placeholder.svg"}
                      alt="Principal"
                      loading="eager"
                      className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 cursor-pointer ${
                        loadedImages.has(imagenPrincipal) ? "opacity-100" : "opacity-0"
                      }`}
                      onLoad={() => handleImageLoad(imagenPrincipal)}
                      onClick={() => openLightbox(0)}
                    />
                    {!loadedImages.has(imagenPrincipal) && <Skeleton className="absolute inset-0 bg-gray-200" />}

                    {/* Overlay simplificado */}
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300">
                      <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="flex gap-2">
                          <Button
                            isIconOnly
                            size="sm"
                            className="bg-white/95 hover:bg-white text-gray-700 shadow-lg"
                            onClick={(e) => {
                              e.stopPropagation()
                              openLightbox(0)
                            }}
                          >
                            <ZoomIn className="w-4 h-4" />
                          </Button>
                          <Button
                            isIconOnly
                            size="sm"
                            className="bg-white/95 hover:bg-white text-gray-700 shadow-lg"
                            onClick={(e) => {
                              e.stopPropagation()
                              setIsFavorite(!isFavorite)
                            }}
                          >
                            <Heart className={`w-4 h-4 ${isFavorite ? "fill-red-500 text-red-500" : ""}`} />
                          </Button>
                        </div>
                        <Button
                          isIconOnly
                          size="sm"
                          className="bg-white/95 hover:bg-white text-gray-700 shadow-lg"
                          onClick={(e) => {
                            e.stopPropagation()
                            handleShare()
                          }}
                        >
                          {shareSuccess ? <Check className="w-4 h-4 text-green-600" /> : <Share2 className="w-4 h-4" />}
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardBody>
              </Card>

              {/* Carrusel Optimizado */}
              <Card className="shadow-xl bg-white border border-gray-200">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    {isLoading ? (
                      <Skeleton className="w-32 h-6 bg-gray-200" />
                    ) : (
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-lg">
                          <ZoomIn className="w-4 h-4 text-white" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">Galería Interior</h3>
                          <p className="text-sm text-gray-600">{imagenesInteriores?.length || 0} imágenes</p>
                        </div>
                      </div>
                    )}
                    <div className="flex gap-2">
                      <Button
                        isIconOnly
                        size="sm"
                        className="bg-gray-100 hover:bg-[#20317a] hover:text-white transition-colors duration-300"
                        onPress={prevSlide}
                        isDisabled={totalPages <= 1 || isLoading}
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </Button>
                      <Button
                        isIconOnly
                        size="sm"
                        className="bg-gray-100 hover:bg-[#20317a] hover:text-white transition-colors duration-300"
                        onPress={nextSlide}
                        isDisabled={totalPages <= 1 || isLoading}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    {currentImages.map((imagen: string, index: number) => {
                      const globalIndex = currentIndex * itemsPerPage + index + 1
                      const isImageLoaded = loadedImages.has(imagen)

                      return (
                        <div
                          key={`${currentIndex}-${index}`}
                          className="relative overflow-hidden rounded-xl group cursor-pointer bg-white shadow-md hover:shadow-lg transition-shadow duration-300"
                          onClick={() => openLightbox(globalIndex)}
                        >
                          {!isImageLoaded ? (
                            <div className="w-full h-32 sm:h-36 bg-gray-200 animate-pulse rounded-xl flex items-center justify-center">
                              <div className="text-gray-400 text-sm">Cargando...</div>
                            </div>
                          ) : (
                            <>
                              <img
                                src={imagen || "/placeholder.svg"}
                                alt={`Interior ${globalIndex}`}
                                className={`w-full h-32 sm:h-36 object-cover transition-all duration-300 group-hover:scale-105 ${
                                  isImageLoaded ? "opacity-100" : "opacity-0"
                                }`}
                                loading="lazy"
                              />
                              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
                              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <div className="p-2 bg-white/95 rounded-full shadow-lg">
                                  <ZoomIn className="w-4 h-4 text-gray-700" />
                                </div>
                              </div>
                            </>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {totalPages > 1 && !isLoading && (
                    <div className="flex justify-center mt-6 gap-2">
                      {Array.from({ length: totalPages }, (_, i) => (
                        <button
                          key={i}
                          onClick={() => startTransition(() => setCurrentIndex(i))}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            i === currentIndex ? "bg-[#20317a] scale-125" : "bg-gray-300 hover:bg-gray-400"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </CardBody>
              </Card>
            </div>

            {/* Sección Derecha - Características Optimizada */}
            <div className="space-y-6">
              <Card className="shadow-xl bg-white border border-gray-200">
                <CardBody className="p-6">
                  {/* Encabezado */}
                  <div className="mb-8">
                    {isLoading ? (
                      <>
                        <Skeleton className="w-3/4 h-8 mb-3 bg-gray-200" />
                        <Skeleton className="w-1/2 h-5 mb-4 bg-gray-200" />
                        <Skeleton className="w-1/3 h-10 bg-gray-200" />
                      </>
                    ) : (
                      <>
                        <div className="mb-4">
                          <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3">
                            {caracteristicas?.nombre}
                          </h1>
                          {/* Mostrar tipo y estado del proyecto */}
                          <div className="flex flex-wrap items-center gap-2 mb-2">
                            {caracteristicas?.tipo && (
                              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-blue-100 text-blue-700 border border-blue-200">
                                {caracteristicas.tipo}
                              </span>
                            )}
                            {caracteristicas?.estado && (
                              <span
                                className={`inline-block px-3 py-1 rounded-full text-xs font-semibold border
                                  ${caracteristicas.estado === 'Construida-Vendida' ? 'bg-red-100 text-red-700 border-red-200' : ''}
                                  ${caracteristicas.estado === 'Construida' ? 'bg-green-100 text-green-700 border-green-200' : ''}
                                  ${caracteristicas.estado === 'En construcción' ? 'bg-yellow-100 text-yellow-800 border-yellow-200' : ''}
                                  ${!['Construida-Vendida','Construida','En construcción'].includes(caracteristicas.estado) ? 'bg-gray-100 text-gray-700 border-gray-200' : ''}
                                `}
                                title={caracteristicas.estado}
                              >
                                {caracteristicas.estado}
                              </span>
                            )}
                          </div>
                          <div className="flex items-center text-gray-600 mb-4">
                            <div className="p-1 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-md mr-2">
                              <MapPin className="w-3 h-3 text-white" />
                            </div>
                            <span className="text-sm sm:text-base font-medium">{caracteristicas?.ubicacion}</span>
                          </div>
                        </div>
                        <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-xl shadow-lg">
                          <span className="text-2xl sm:text-3xl font-bold text-white">
                            {formatearPrecio(caracteristicas?.precio)}
                          </span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Especificaciones Principales */}
                  <div className="grid grid-cols-2 gap-4 mb-8">
                    {isLoading ? (
                      Array.from({ length: 4 }, (_, i) => <Skeleton key={i} className="h-24 rounded-xl bg-gray-200" />)
                    ) : (
                      <>
                        <div className="p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl hover:shadow-md transition-shadow duration-300">
                          <div className="flex items-center">
                            <div className="p-2 bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg mr-3">
                              <Bed className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-bold text-lg text-gray-900">{caracteristicas?.habitaciones}</div>
                              <div className="text-sm text-gray-600">Habitaciones</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-cyan-50 to-cyan-100 rounded-xl hover:shadow-md transition-shadow duration-300">
                          <div className="flex items-center">
                            <div className="p-2 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-lg mr-3">
                              <Bath className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-bold text-lg text-gray-900">{caracteristicas?.banos}</div>
                              <div className="text-sm text-gray-600">Baños</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl hover:shadow-md transition-shadow duration-300">
                          <div className="flex items-center">
                            <div className="p-2 bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg mr-3">
                              <Car className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-bold text-lg text-gray-900">{caracteristicas?.garaje}</div>
                              <div className="text-sm text-gray-600">Garajes</div>
                            </div>
                          </div>
                        </div>

                        <div className="p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl hover:shadow-md transition-shadow duration-300">
                          <div className="flex items-center">
                            <div className="p-2 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg mr-3">
                              <Maximize className="w-5 h-5 text-white" />
                            </div>
                            <div>
                              <div className="font-bold text-lg text-gray-900">{caracteristicas?.area}</div>
                              <div className="text-sm text-gray-600">Área total</div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Descripción */}
                  <div className="mb-8">
                    {isLoading ? (
                      <>
                        <Skeleton className="w-1/3 h-6 mb-4 bg-gray-200" />
                        <Skeleton className="w-full h-4 mb-2 bg-gray-200" />
                        <Skeleton className="w-full h-4 mb-2 bg-gray-200" />
                        <Skeleton className="w-3/4 h-4 bg-gray-200" />
                      </>
                    ) : (
                      <div className="p-6 bg-gray-50 rounded-xl border border-gray-100">
                        <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                          <div className="w-2 h-2 bg-[#20317a] rounded-full"></div>
                          Descripción
                        </h3>
                        <p className="text-gray-700 leading-relaxed">{caracteristicas?.descripcion}</p>
                      </div>
                    )}
                  </div>

                  {/* Amenidades */}
                  <div className="mb-8">
                    {isLoading ? (
                      <>
                        <Skeleton className="w-1/4 h-6 mb-4 bg-gray-200" />
                        <div className="flex flex-wrap gap-2">
                          {Array.from({ length: 6 }, (_, i) => (
                            <Skeleton key={i} className="w-24 h-8 rounded-full bg-gray-200" />
                          ))}
                        </div>
                      </>
                    ) : (
                      <>
                        <h3 className="text-xl font-bold mb-4 text-gray-900 flex items-center gap-2">
                          <div className="w-2 h-2 bg-[#20317a] rounded-full"></div>
                          Amenidades
                        </h3>
                        <div className="flex flex-wrap gap-3">
                          {caracteristicas?.amenidades?.map((amenidad: string, index: number) => (
                            <Chip
                              key={index}
                              className="bg-[#20317a]/10 border border-[#20317a]/20 text-[#20317a] font-semibold hover:bg-[#20317a] hover:text-white transition-colors duration-300"
                              startContent={getIcon(amenidad)}
                            >
                              {amenidad}
                            </Chip>
                          ))}
                        </div>
                      </>
                    )}
                  </div>

                  {/* Botones de Acción */}
                  <div className="space-y-4">
                    {isLoading ? (
                      <>
                        <Skeleton className="h-14 w-full rounded-xl bg-gray-200" />
                        <Skeleton className="h-12 w-full rounded-xl bg-gray-200" />
                      </>
                    ) : (
                      <>
                        <Button
                          className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white font-bold py-4 text-lg shadow-lg hover:shadow-xl transition-all duration-300"
                          startContent={<MessageCircle className="w-5 h-5" />}
                          onPress={() =>
                            window.open(
                              "https://wa.me/8299627481?text=Hola, estoy interesado en la propiedad " +
                                caracteristicas?.nombre,
                              "_blank",
                            )
                          }
                        >
                          Contactar por WhatsApp
                        </Button>

                        <Button
                          className="w-full bg-gradient-to-r from-[#20317a] to-blue-600 hover:from-[#20317a]/90 hover:to-blue-600/90 text-white font-bold py-3 shadow-lg hover:shadow-xl transition-all duration-300"
                          startContent={shareSuccess ? <Check className="w-5 h-5" /> : <Share2 className="w-5 h-5" />}
                          onPress={handleShare}
                        >
                          {shareSuccess ? "Enlace Copiado!" : "Compartir Propiedad"}
                        </Button>
                      </>
                    )}
                  </div>
                </CardBody>
              </Card>
            </div>
          </div>
        </div>

        {/* Notificación de compartir exitoso */}
        {shareSuccess && (
          <div className="fixed top-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-lg flex items-center gap-2 animate-in slide-in-from-right duration-300">
            <Check className="w-5 h-5" />
            <span>¡Enlace copiado al portapapeles!</span>
          </div>
        )}

        {/* Modal Lightbox Optimizado */}
        <Modal
          isOpen={isLightboxOpen}
          onClose={closeLightbox}
          size="full"
          hideCloseButton
          classNames={{
            base: "bg-black/95",
            backdrop: "bg-black/80",
          }}
        >
          <ModalContent>
            <ModalBody className="p-0 flex items-center justify-center relative">
              {/* Botón cerrar */}
              <Button
                isIconOnly
                className="absolute top-4 right-4 z-50 bg-white/20 hover:bg-white/30 text-white border border-white/20"
                onPress={closeLightbox}
              >
                <X className="w-6 h-6" />
              </Button>

              {/* Contador de imágenes */}
              <div className="absolute top-4 left-4 z-50 px-4 py-2 bg-black/70 rounded-full text-white text-sm font-medium">
                {lightboxIndex + 1} / {allImages.length}
              </div>

              {/* Imagen principal con loading optimizado */}
              <div className="relative w-full h-full flex items-center justify-center p-8">
                {loadedImages.has(allImages[lightboxIndex]) ? (
                  <img
                    src={allImages[lightboxIndex] || "/placeholder.svg"}
                    alt={`Imagen ${lightboxIndex + 1}`}
                    className={`max-w-[90vw] max-h-[80vh] w-auto h-auto object-contain rounded-lg shadow-2xl transition-opacity duration-300 ${
                      loadedImages.has(allImages[lightboxIndex]) ? "opacity-100" : "opacity-0"
                    }`}
                    style={{ maxWidth: "90vw", maxHeight: "80vh" }}
                  />
                ) : (
                  <div className="flex items-center justify-center w-96 h-64 bg-gray-800 rounded-lg">
                    <div className="text-white text-center">
                      <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mx-auto mb-2"></div>
                      <p className="text-sm">Cargando imagen...</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Botones de navegación */}
              <Button
                isIconOnly
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border border-white/20 w-12 h-12"
                onPress={prevLightboxImage}
                isDisabled={allImages.length <= 1}
              >
                <ChevronLeft className="w-6 h-6" />
              </Button>

              <Button
                isIconOnly
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 hover:bg-white/30 text-white border border-white/20 w-12 h-12"
                onPress={nextLightboxImage}
                isDisabled={allImages.length <= 1}
              >
                <ChevronRight className="w-6 h-6" />
              </Button>

              {/* Miniaturas virtualizadas - solo mostrar las cercanas */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 max-w-[90vw] overflow-x-auto px-4 scrollbar-hide">
                {allImages.map((img, index) => {
                  // Solo renderizar miniaturas cercanas al índice actual para mejor rendimiento
                  const distance = Math.abs(index - lightboxIndex)
                  const shouldRender = distance <= 3 || allImages.length <= 8

                  if (!shouldRender) {
                    return (
                      <div
                        key={index}
                        className="flex-shrink-0 w-16 h-12 rounded-lg bg-gray-700 border border-white/30"
                      />
                    )
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => setLightboxIndex(index)}
                      className={`flex-shrink-0 w-16 h-12 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        index === lightboxIndex
                          ? "border-white scale-110"
                          : "border-white/30 hover:border-white/60 opacity-70 hover:opacity-100"
                      }`}
                    >
                      {loadedImages.has(img) ? (
                        <img
                          src={img || "/placeholder.svg"}
                          alt={`Miniatura ${index + 1}`}
                          className={`w-full h-full object-cover transition-opacity duration-300 ${
                            loadedImages.has(img) ? "opacity-100" : "opacity-0"
                          }`}
                        />
                      ) : (
                        <div className="w-full h-full bg-gray-700 flex items-center justify-center">
                          <div className="w-4 h-4 border border-white/50 border-t-transparent rounded-full animate-spin"></div>
                        </div>
                      )}
                    </button>
                  )
                })}
              </div>
            </ModalBody>
          </ModalContent>
        </Modal>
      </div>
    </CustomNavbar>
  )
}

export default ProyectoConCarrusel


