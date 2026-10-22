"use client"

import type React from "react"
import { useState, useMemo } from "react"
import {
  Card,
  CardBody,
  CardHeader,
  Image,
  Chip,
  Select,
  SelectItem,
  Button,
  Input,
  type Selection,
  CardFooter,
} from "@heroui/react"
import { Bath, Bed, MapPin, DollarSign, Search, RotateCcw, Filter, Home, Sparkles } from "lucide-react"
import CustomNavbar from "../Customnavbar"
import { fotoOptimizada, proyectosData, type Proyecto } from "../data/ProyectosData"
import { motion, AnimatePresence } from "framer-motion"
import { useNavigate } from "react-router-dom"

interface Filtros {
  precioMin: string
  precioMax: string
  habitaciones: string
  banos: string
  busqueda: string
}

interface OpcionSelect {
  key: string
  label: string
}

const ProyectosConFiltros: React.FC = () => {
  const navigate = useNavigate()
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)
  const [filtros, setFiltros] = useState<Filtros>({
    precioMin: "",
    precioMax: "",
    habitaciones: "",
    banos: "",
    busqueda: "",
  })

  // Opciones para los selects
  const opcionesHabitaciones: OpcionSelect[] = [
    { key: "1", label: "1 habitación" },
    { key: "2", label: "2 habitaciones" },
    { key: "3", label: "3 habitaciones" },
    { key: "4", label: "4 habitaciones" },
    { key: "5", label: "5+ habitaciones" },
  ]

  const opcionesBanos: OpcionSelect[] = [
    { key: "1", label: "1 baño" },
    { key: "2", label: "2 baños" },
    { key: "3", label: "3 baños" },
    { key: "4", label: "4 baños" },
    { key: "5", label: "5+ baños" },
  ]

  const formatoUSD = new Intl.NumberFormat("es-DO", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })

  // Precios pueden ser un total (350000) o un texto por metro cuadrado ("1225 por m²")
  const esPrecioPorM2 = (precio: string | number) => typeof precio === "string" && /m²|m2/i.test(precio)

  const valorPrecio = (precio: string | number): number =>
    typeof precio === "number" ? precio : Number.parseFloat(precio.replace(/[^\d.]/g, ""))

  const formatearPrecio = (precio: string | number): string => {
    const valor = valorPrecio(precio)
    if (Number.isNaN(valor)) return "Precio a consultar"
    return esPrecioPorM2(precio) ? `${formatoUSD.format(valor)} / m²` : formatoUSD.format(valor)
  }

  // Filtrar proyectos
  const proyectosFiltrados = useMemo((): Proyecto[] => {
    return proyectosData.filter((proyecto: Proyecto) => {
      // Los filtros de precio comparan precios totales; un precio por m² no se puede comparar y no se excluye
      const precioTotal = esPrecioPorM2(proyecto.precio) ? Number.NaN : valorPrecio(proyecto.precio)

      // Filtro por precio mínimo
      if (filtros.precioMin && !Number.isNaN(precioTotal) && Number.parseInt(filtros.precioMin) > precioTotal) {
        return false
      }

      // Filtro por precio máximo
      if (filtros.precioMax && !Number.isNaN(precioTotal) && Number.parseInt(filtros.precioMax) < precioTotal) {
        return false
      }

      // Filtro por habitaciones
      if (filtros.habitaciones) {
        const habitacionesFiltro = Number.parseInt(filtros.habitaciones)
        if (habitacionesFiltro === 5) {
          // 5+ habitaciones
          if (proyecto.habitaciones < 5) return false
        } else {
          if (proyecto.habitaciones !== habitacionesFiltro) return false
        }
      }

      // Filtro por baños
      if (filtros.banos) {
        const banosFiltro = Number.parseInt(filtros.banos)
        if (banosFiltro === 5) {
          // 5+ baños
          if (proyecto.banos < 5) return false
        } else {
          if (proyecto.banos !== banosFiltro) return false
        }
      }

      // Filtro por búsqueda de texto
      if (filtros.busqueda) {
        const busqueda = filtros.busqueda.toLowerCase()
        return (
          proyecto.nombre.toLowerCase().includes(busqueda) ||
          proyecto.ubicacion.toLowerCase().includes(busqueda) ||
          proyecto.tipo.toLowerCase().includes(busqueda)
        )
      }

      return true
    })
  }, [filtros])

  // Función para limpiar filtros
  const limpiarFiltros = (): void => {
    setFiltros({
      precioMin: "",
      precioMax: "",
      habitaciones: "",
      banos: "",
      busqueda: "",
    })
  }

  // Función para manejar cambios en filtros
  const actualizarFiltro = (campo: keyof Filtros, valor: string): void => {
    setFiltros((prev) => ({ ...prev, [campo]: valor }))
  }

  // Función para manejar selección en Select
  const manejarSeleccion =
    (campo: keyof Filtros) =>
    (keys: Selection): void => {
      const selected = Array.from(keys)[0] as string
      actualizarFiltro(campo, selected || "")
    }

  const handleProyectoClick = (proyecto: Proyecto) => {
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
          descripcion: proyecto.descripcion,
        },
      },
    })
  }

  return (
    <CustomNavbar>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/50 relative overflow-hidden"
      >
        {/* Elementos decorativos de fondo */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#20317a]/5 to-transparent rounded-full blur-3xl -translate-x-48 -translate-y-48"></div>
        <div className="absolute top-1/3 right-0 w-72 h-72 bg-gradient-to-bl from-blue-400/5 to-transparent rounded-full blur-3xl translate-x-36"></div>
        <div className="absolute bottom-0 left-1/3 w-80 h-80 bg-gradient-to-tr from-indigo-400/5 to-transparent rounded-full blur-3xl translate-y-40"></div>

        <div className="relative w-full max-w-7xl mx-auto px-4 py-8 space-y-8 mt-12">
          {/* Header mejorado */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-2xl mb-6 shadow-lg">
              <Home className="w-8 h-8 text-white" />
            </div>

            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Encuentra tu{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] to-blue-600">
                Villa Ideal
              </span>
            </h1>

            <p className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Explora nuestra colección de villas y residencias exclusivas. Utiliza los filtros para encontrar la
              propiedad perfecta para ti.
            </p>
          </motion.div>

          {/* Sección de Filtros Mejorada */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="w-full bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl">
              <CardHeader className="pb-4 bg-gradient-to-r from-[#20317a]/5 to-blue-600/5">
                <div className="flex justify-between items-center w-full">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-lg">
                      <Filter className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-gray-900">Filtros de Búsqueda</h2>
                      <p className="text-sm text-gray-600">Personaliza tu búsqueda</p>
                    </div>
                  </div>
                  <Button
                    variant="flat"
                    className="bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 text-gray-700 font-semibold transition-all duration-300 hover:scale-105"
                    size="sm"
                    startContent={<RotateCcw className="w-4 h-4" />}
                    onPress={limpiarFiltros}
                  >
                    Limpiar
                  </Button>
                </div>
              </CardHeader>

              <CardBody className="pt-6 space-y-6">
                {/* Búsqueda de texto mejorada */}
                <div className="relative">
                  <Input
                    placeholder="Buscar por nombre, ubicación o tipo..."
                    startContent={
                      <div className="p-1 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-md">
                        <Search className="w-3 h-3 text-white" />
                      </div>
                    }
                    value={filtros.busqueda}
                    onValueChange={(v) => actualizarFiltro("busqueda", v)}
                    className="w-full"
                    classNames={{
                      input: "text-gray-700 placeholder:text-gray-400",
                      inputWrapper:
                        "bg-white/70 border border-gray-200 hover:border-[#20317a]/30 focus-within:border-[#20317a] transition-colors duration-300",
                    }}
                  />
                </div>

                {/* Habitaciones y Baños con iconos mejorados */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Select
                    placeholder="Habitaciones mínimas"
                    startContent={
                      <div className="p-1 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-md">
                        <Bed className="w-3 h-3 text-white" />
                      </div>
                    }
                    selectedKeys={filtros.habitaciones ? [filtros.habitaciones] : []}
                    onSelectionChange={manejarSeleccion("habitaciones")}
                    className="w-full"
                    classNames={{
                      trigger:
                        "bg-white/70 border border-gray-200 hover:border-[#20317a]/30 transition-colors duration-300",
                    }}
                  >
                    {opcionesHabitaciones.map((opt) => (
                      <SelectItem key={opt.key}>{opt.label}</SelectItem>
                    ))}
                  </Select>

                  <Select
                    placeholder="Baños mínimos"
                    startContent={
                      <div className="p-1 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-md">
                        <Bath className="w-3 h-3 text-white" />
                      </div>
                    }
                    selectedKeys={filtros.banos ? [filtros.banos] : []}
                    onSelectionChange={manejarSeleccion("banos")}
                    className="w-full"
                    classNames={{
                      trigger:
                        "bg-white/70 border border-gray-200 hover:border-[#20317a]/30 transition-colors duration-300",
                    }}
                  >
                    {opcionesBanos.map((opt) => (
                      <SelectItem key={opt.key}>{opt.label}</SelectItem>
                    ))}
                  </Select>
                </div>

                {/* Rango de Precio mejorado */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <Input
                    type="number"
                    placeholder="Precio mínimo"
                    startContent={
                      <div className="p-1 bg-gradient-to-br from-green-500 to-emerald-600 rounded-md">
                        <DollarSign className="w-3 h-3 text-white" />
                      </div>
                    }
                    value={filtros.precioMin}
                    onValueChange={(v) => actualizarFiltro("precioMin", v)}
                    className="w-full"
                    classNames={{
                      input: "text-gray-700 placeholder:text-gray-400",
                      inputWrapper:
                        "bg-white/70 border border-gray-200 hover:border-green-500/30 focus-within:border-green-500 transition-colors duration-300",
                    }}
                  />

                  <Input
                    type="number"
                    placeholder="Precio máximo"
                    startContent={
                      <div className="p-1 bg-gradient-to-br from-green-500 to-emerald-600 rounded-md">
                        <DollarSign className="w-3 h-3 text-white" />
                      </div>
                    }
                    value={filtros.precioMax}
                    onValueChange={(v) => actualizarFiltro("precioMax", v)}
                    className="w-full"
                    classNames={{
                      input: "text-gray-700 placeholder:text-gray-400",
                      inputWrapper:
                        "bg-white/70 border border-gray-200 hover:border-green-500/30 focus-within:border-green-500 transition-colors duration-300",
                    }}
                  />
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Resultados con contador mejorado */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
          >
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-2">Proyectos Disponibles</h2>
              <p className="text-gray-600">Encuentra la villa perfecta para ti</p>
            </div>
            <div className="flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-[#20317a]" />
              <Chip
                className="bg-gradient-to-r from-[#20317a] to-blue-600 text-white font-bold px-4 py-2 text-lg"
                size="lg"
              >
                {proyectosFiltrados.length} resultados
              </Chip>
            </div>
          </motion.div>

          {/* Grid de Proyectos Mejorado */}
          <AnimatePresence mode="wait">
            {proyectosFiltrados.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 w-full"
              >
                {proyectosFiltrados.map((proyecto: Proyecto, index: number) => (
                  <motion.div
                    key={proyecto.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                    onMouseEnter={() => setHoveredCard(index)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <Card className="group w-full bg-white/80 backdrop-blur-sm border border-white/20 hover:shadow-2xl hover:shadow-[#20317a]/20 transition-all duration-500 hover:scale-[1.02] overflow-hidden flex flex-col">
                      {/* Imagen mejorada con overlay */}
                      <div className="relative w-full overflow-hidden">
                        <Image
                          removeWrapper
                          src={proyecto.imagenPrincipal ? fotoOptimizada(proyecto.imagenPrincipal, "thumb") : "/placeholder.svg"}
                          alt={proyecto.nombre}
                          className="w-full h-56 object-cover transition-all duration-700 group-hover:scale-110"
                          radius="none"
                        />

                        {/* Overlay gradiente con z-index menor */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-300 z-10"></div>

                        {/* Badge de tipo con z-index alto */}
                        <div className="absolute top-4 left-4 z-20">
                          <Chip
                            size="sm"
                            className="bg-white/95 backdrop-blur-sm text-[#20317a] font-semibold shadow-lg border border-white/50"
                          >
                            {proyecto.tipo}
                          </Chip>
                        </div>

                        {/* Precio badge con z-index alto */}
                        <div className="absolute top-4 right-4 z-20">
                          <Chip
                            size="sm"
                            className="bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold shadow-lg"
                          >
                            {formatearPrecio(proyecto.precio)}
                          </Chip>
                        </div>

                        {/* Efecto de brillo en hover con z-index menor */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-10">
                          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                        </div>
                      </div>

                      {/* Cuerpo principal mejorado */}
                      <CardBody className="flex-1 p-6 flex flex-col justify-between space-y-4">
                        <div className="space-y-3">
                          <div className="space-y-2">
                            <h3 className="text-xl font-bold text-gray-900 group-hover:text-[#20317a] transition-colors duration-300">
                              {proyecto.nombre}
                            </h3>
                            <div className="flex items-center gap-2 text-gray-600">
                              <div className="p-1 bg-gradient-to-br from-[#20317a] to-blue-600 rounded-md">
                                <MapPin className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-sm font-medium">{proyecto.ubicacion}</span>
                            </div>
                          </div>

                          <p className="text-sm text-gray-600 line-clamp-3 leading-relaxed">{proyecto.descripcion}</p>
                        </div>

                        {/* Características con iconos mejorados */}
                        <div className="flex justify-between items-center">
                          <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2 text-gray-700">
                              <div className="p-1 bg-gradient-to-br from-blue-500 to-blue-600 rounded-md">
                                <Bed className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-sm font-semibold">{proyecto.habitaciones}</span>
                            </div>
                            <div className="flex items-center gap-2 text-gray-700">
                              <div className="p-1 bg-gradient-to-br from-cyan-500 to-cyan-600 rounded-md">
                                <Bath className="w-3 h-3 text-white" />
                              </div>
                              <span className="text-sm font-semibold">{proyecto.banos}</span>
                            </div>
                          </div>
                        </div>
                      </CardBody>

                      {/* Footer mejorado */}
                      <CardFooter className="p-6 bg-gradient-to-r from-gray-50/80 to-blue-50/80 backdrop-blur-sm flex flex-col gap-4">
                        <div className="flex justify-between items-center text-sm text-gray-600 w-full">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-[#20317a] to-blue-600 rounded-full"></div>
                            <span className="font-medium">{proyecto.area}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-purple-600 rounded-full"></div>
                            <span className="font-medium">
                              {proyecto.garaje
                                ? `${proyecto.garaje} garaje${proyecto.garaje > 1 ? "s" : ""}`
                                : "Sin garaje"}
                            </span>
                          </div>
                        </div>

                        <Button
                          className={`group w-full font-bold transition-all duration-300 ${
                            hoveredCard === index
                              ? "bg-gradient-to-r from-[#20317a] to-blue-600 text-white shadow-lg hover:shadow-xl"
                              : "bg-gradient-to-r from-gray-100 to-gray-200 text-gray-700 hover:from-gray-200 hover:to-gray-300"
                          }`}
                          onPress={() => handleProyectoClick(proyecto)}
                        >
                          <span>Ver Detalles</span>
                          <svg
                            className={`w-4 h-4 ml-2 transition-transform duration-300 ${
                              hoveredCard === index ? "translate-x-1" : ""
                            }`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                          </svg>
                        </Button>
                      </CardFooter>
                    </Card>
                  </motion.div>
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="w-full bg-white/80 backdrop-blur-sm border border-white/20 shadow-xl">
                  <CardBody className="text-center py-16">
                    <div className="flex flex-col items-center gap-6">
                      <div className="p-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-full">
                        <Search className="w-12 h-12 text-gray-400" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="text-2xl font-bold text-gray-700">No se encontraron proyectos</h3>
                        <p className="text-gray-500 max-w-md mx-auto">
                          No hay proyectos que coincidan con tus criterios de búsqueda. Intenta ajustar los filtros para
                          ver más resultados.
                        </p>
                      </div>
                      <Button
                        className="bg-gradient-to-r from-[#20317a] to-blue-600 text-white font-bold px-8 py-3 hover:shadow-lg transition-all duration-300 hover:scale-105"
                        onPress={limpiarFiltros}
                        startContent={<RotateCcw className="w-4 h-4" />}
                      >
                        Limpiar Filtros
                      </Button>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </CustomNavbar>
  )
}

export default ProyectosConFiltros



