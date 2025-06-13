import React, { useState, useMemo } from 'react';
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
  Divider,
  type Selection,
  CardFooter
} from "@heroui/react";
import { Bath, Bed, MapPin, DollarSign, Search, RotateCcw } from "lucide-react";
import CustomNavbar from '../Customnavbar';
import { proyectosData, type Proyecto } from '../data/ProyectosData';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

interface Filtros {
  precioMin: string;
  precioMax: string;
  habitaciones: string;
  banos: string;
  busqueda: string;
}

interface OpcionSelect {
  key: string;
  label: string;
}

// Datos de ejemplo de proyectos


const ProyectosConFiltros: React.FC = () => {
  const navigate = useNavigate();
  const [filtros, setFiltros] = useState<Filtros>({
    precioMin: '',
    precioMax: '',
    habitaciones: '',
    banos: '',
    busqueda: ''
  });

  // Opciones para los selects
  const opcionesHabitaciones: OpcionSelect[] = [
    { key: '1', label: '1 habitación' },
    { key: '2', label: '2 habitaciones' },
    { key: '3', label: '3 habitaciones' },
    { key: '4', label: '4 habitaciones' },
    { key: '5', label: '5+ habitaciones' }
  ];

  const opcionesBanos: OpcionSelect[] = [
    { key: '1', label: '1 baño' },
    { key: '2', label: '2 baños' },
    { key: '3', label: '3 baños' },
    { key: '4', label: '4 baños' },
    { key: '5', label: '5+ baños' }
  ];

  // Función para formatear precio
  const formatearPrecio = (precio: number): string => {
    return new Intl.NumberFormat('es-DO', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(precio);
  };

  // Filtrar proyectos
  const proyectosFiltrados = useMemo((): Proyecto[] => {

    return proyectosData.filter((proyecto: Proyecto) => {
      // Filtro por precio mínimo
      if (filtros.precioMin && parseInt(filtros.precioMin) > proyecto.precio) {
        return false;
      }
      
      // Filtro por precio máximo
      if (filtros.precioMax && parseInt(filtros.precioMax) < proyecto.precio) {
        return false;
      }

      // Filtro por habitaciones
      if (filtros.habitaciones) {
        const habitacionesFiltro = parseInt(filtros.habitaciones);
        if (habitacionesFiltro === 5) {
          // 5+ habitaciones
          if (proyecto.habitaciones < 5) return false;
        } else {
          if (proyecto.habitaciones !== habitacionesFiltro) return false;
        }
      }
      
      // Filtro por baños
      if (filtros.banos) {
        const banosFiltro = parseInt(filtros.banos);
        if (banosFiltro === 5) {
          // 5+ baños
          if (proyecto.banos < 5) return false;
        } else {
          if (proyecto.banos !== banosFiltro) return false;
        }
      }
      
      // Filtro por búsqueda de texto
      if (filtros.busqueda) {
        const busqueda = filtros.busqueda.toLowerCase();
        return (
          proyecto.nombre.toLowerCase().includes(busqueda) ||
          proyecto.ubicacion.toLowerCase().includes(busqueda) ||
          proyecto.tipo.toLowerCase().includes(busqueda)
        );
      }
      
      return true;
    });
  }, [filtros]);

  // Función para limpiar filtros
  const limpiarFiltros = (): void => {
    setFiltros({
      precioMin: '',
      precioMax: '',
      habitaciones: '',
      banos: '',
      busqueda: ''
    });
  };

  // Función para manejar cambios en filtros
  const actualizarFiltro = (campo: keyof Filtros, valor: string): void => {
    setFiltros(prev => ({ ...prev, [campo]: valor }));
  };

  // Función para manejar selección en Select
  const manejarSeleccion = (campo: keyof Filtros) => (keys: Selection): void => {
    const selected = Array.from(keys)[0] as string;
    actualizarFiltro(campo, selected || '')
  };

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
          descripcion: proyecto.descripcion
        }
      }
    });
  };

  return (
    <CustomNavbar>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="min-h-screen bg-gray-50"
      >
        <div className="w-full max-w-7xl mx-auto px-4 py-8 space-y-6 mt-12">
          {/* Sección de Filtros */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <Card className="w-full">
              <CardHeader className="pb-3">
                <div className="flex justify-between items-center w-full">
                  <h2 className="text-xl font-semibold flex items-center gap-2">
                    <Search className="w-5 h-5" />
                    Filtros de Búsqueda
                  </h2>
                  <Button
                    variant="flat"
                    color="secondary"
                    size="sm"
                    startContent={<RotateCcw className="w-4 h-4" />}
                    onPress={limpiarFiltros}
                  >
                    Limpiar
                  </Button>
                </div>
              </CardHeader>

              <CardBody className="pt-0 space-y-6">
                {/* 1. Búsqueda de texto (full width) */}
                <Input
                  placeholder="Buscar por nombre, ubicación..."
                  startContent={<Search className="w-4 h-4 text-default-400" />}
                  value={filtros.busqueda}
                  onValueChange={(v) => actualizarFiltro('busqueda', v)}
                  className="w-full"
                />

                {/* 2. Habitaciones y Baños */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Select
                    placeholder="Habitaciones mínimas"
                    startContent={<Bed className="w-4 h-4 text-default-400" />}
                    selectedKeys={filtros.habitaciones ? [filtros.habitaciones] : []}
                    onSelectionChange={manejarSeleccion('habitaciones')}
                    className="w-full"
                  >
                    {opcionesHabitaciones.map((opt) => (
                      <SelectItem key={opt.key} value={opt.key}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </Select>

                  <Select
                    placeholder="Baños mínimos"
                    startContent={<Bath className="w-4 h-4 text-default-400" />}
                    selectedKeys={filtros.banos ? [filtros.banos] : []}
                    onSelectionChange={manejarSeleccion('banos')}
                    className="w-full"
                  >
                    {opcionesBanos.map((opt) => (
                      <SelectItem key={opt.key} value={opt.key}>
                        {opt.label}
                      </SelectItem>
                    ))}
                  </Select>
                </div>

                {/* 3. Rango de Precio */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    type="number"
                    placeholder="Precio mínimo"
                    startContent={<DollarSign className="w-4 h-4 text-default-400" />}
                    value={filtros.precioMin}
                    onValueChange={(v) => actualizarFiltro('precioMin', v)}
                    className="w-full"
                  />

                  <Input
                    type="number"
                    placeholder="Precio máximo"
                    startContent={<DollarSign className="w-4 h-4 text-default-400" />}
                    value={filtros.precioMax}
                    onValueChange={(v) => actualizarFiltro('precioMax', v)}
                    className="w-full"
                  />
                </div>
              </CardBody>
            </Card>
          </motion.div>

          {/* Resultados */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex justify-between items-center"
          >
            <h2 className="text-2xl font-bold">Proyectos Disponibles</h2>
            <Chip color="primary" variant="flat">
              {proyectosFiltrados.length} resultados
            </Chip>
          </motion.div>

          {/* Grid de Proyectos */}
          <AnimatePresence mode="wait">
            {proyectosFiltrados.length > 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full"
              >
                {proyectosFiltrados.map((proyecto: Proyecto, index: number) => (
                  <motion.div
                    key={proyecto.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.1 }}
                  >
                    <Card 
                    
                    className="w-full hover:shadow-lg transition-shadow overflow-hidden flex flex-col">
                      {/* Imagen a todo ancho */}
                      <div className="w-full overflow-hidden">
                        <Image
                          removeWrapper
                          src={proyecto.imagenPrincipal}
                          alt={proyecto.nombre}
                          className="w-full h-48 object-cover"
                          radius="none"
                        />
                      </div>

                      {/* Cuerpo principal: título, ubicación, descripción e iconos */}
                      <CardBody className="flex-1 p-4 flex flex-col justify-between space-y-4">
                        <div className="space-y-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <h3 className="text-lg font-semibold">{proyecto.nombre}</h3>
                              <div className="flex items-center gap-1 text-sm text-default-500">
                                <MapPin className="w-4 h-4" />
                                {proyecto.ubicacion}
                              </div>
                            </div>
                            <Chip size="sm" color="secondary" variant="flat">
                              {proyecto.tipo}
                            </Chip>
                          </div>

                          <p className="text-sm text-default-600 line-clamp-3">
                            {proyecto.descripcion}
                          </p>
                        </div>

                        <div className="flex justify-between items-center text-sm text-default-500">
                          <div className="flex items-center gap-2">
                            <Bed className="w-4 h-4" />
                            <span>{proyecto.habitaciones}</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <Bath className="w-4 h-4" />
                            <span>{proyecto.banos}</span>
                          </div>
                          <div className="text-lg font-bold text-primary">
                            {formatearPrecio(proyecto.precio)}
                          </div>
                        </div>
                      </CardBody>

                      {/* Pie: área, garaje y botón */}
                      <CardFooter className="p-4 bg-gray-50 flex flex-col gap-3">
                        <div className="flex justify-between text-sm text-default-500">
                          <span>{proyecto.area}</span>
                          <span>
                            {proyecto.garaje
                              ? `${proyecto.garaje} garaje${proyecto.garaje > 1 ? 's' : ''}`
                              : 'Sin garaje'}
                          </span>
                        </div>
                        <Button
                         color="primary" className="w-full"
                         onPress={() => handleProyectoClick(proyecto)}
                         >
                          Ver Detalles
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
                <Card className="w-full">
                  <CardBody className="text-center py-12">
                    <div className="flex flex-col items-center gap-4">
                      <Search className="w-12 h-12 text-default-300" />
                      <div>
                        <h3 className="text-lg font-semibold text-default-600">
                          No se encontraron proyectos
                        </h3>
                        <p className="text-sm text-default-400">
                          Intenta ajustar los filtros de búsqueda
                        </p>
                      </div>
                      <Button variant="flat" color="primary" onPress={limpiarFiltros}>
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
  );
};

export default ProyectosConFiltros;