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
  type Selection
} from "@heroui/react";
import { Bath, Bed, MapPin, DollarSign, Search, RotateCcw } from "lucide-react";
import CustomNavbar from '../Customnavbar';
import { proyectosData, type Proyecto } from '../data/ProyectosData';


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
      if (filtros.precioMin && parseInt(filtros.precioMin) > parseInt(proyecto.precio)) {
        return false;
      }
      
      // Filtro por precio máximo
      if (filtros.precioMax && parseInt(filtros.precioMax) < parseInt(proyecto.precio)) {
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
    actualizarFiltro(campo, selected || '');
  };

  return (
    <CustomNavbar>
    <div className="w-full max-w-7xl mx-auto mt-12 p-6 space-y-6">
      {/* Sección de Filtros */}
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
        <CardBody className="pt-0">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {/* Búsqueda por texto */}
            <Input
              placeholder="Buscar por nombre, ubicación..."
              startContent={<Search className="w-4 h-4 text-default-400" />}
              value={filtros.busqueda}
              onValueChange={(value: string) => actualizarFiltro('busqueda', value)}
              className="lg:col-span-2"
            />
            
            {/* Precio mínimo */}
            <Input
              type="number"
              placeholder="Precio mínimo"
              startContent={<DollarSign className="w-4 h-4 text-default-400" />}
              value={filtros.precioMin}
              onValueChange={(value: string) => actualizarFiltro('precioMin', value)}
            />
            
            {/* Precio máximo */}
            <Input
              type="number"
              placeholder="Precio máximo"
              startContent={<DollarSign className="w-4 h-4 text-default-400" />}
              value={filtros.precioMax}
              onValueChange={(value: string) => actualizarFiltro('precioMax', value)}
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* Filtro por habitaciones */}
            <Select
              placeholder="Seleccionar habitaciones"
              startContent={<Bed className="w-4 h-4 text-default-400" />}
              selectedKeys={filtros.habitaciones ? [filtros.habitaciones] : []}
              onSelectionChange={manejarSeleccion('habitaciones')}
            >
              {opcionesHabitaciones.map((opcion: OpcionSelect) => (
                <SelectItem key={opcion.key} value={opcion.key}>
                  {opcion.label}
                </SelectItem>
              ))}
            </Select>
            
            {/* Filtro por baños */}
            <Select
              placeholder="Seleccionar baños"
              startContent={<Bath className="w-4 h-4 text-default-400" />}
              selectedKeys={filtros.banos ? [filtros.banos] : []}
              onSelectionChange={manejarSeleccion('banos')}
            >
              {opcionesBanos.map((opcion: OpcionSelect) => (
                <SelectItem key={opcion.key} value={opcion.key}>
                  {opcion.label}
                </SelectItem>
              ))}
            </Select>
          </div>
        </CardBody>
      </Card>

      {/* Resultados */}
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Proyectos Disponibles</h2>
        <Chip color="primary" variant="flat">
          {proyectosFiltrados.length} resultados
        </Chip>
      </div>

      {/* Grid de Proyectos */}
      {proyectosFiltrados.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full">
          {proyectosFiltrados.map((proyecto: Proyecto) => (
            <Card key={proyecto.id} className="w-full hover:shadow-lg transition-shadow">
              <CardHeader className="p-0">
                <Image
                  src={proyecto.imagenPrincipal}
                  alt={proyecto.nombre}
                  className="w-full h-48 object-cover"
                  radius="lg"
                />
              </CardHeader>
              
              <CardBody className="p-4 space-y-3">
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
                
                <p className="text-sm text-default-600">{proyecto.descripcion}</p>
                
                <Divider />
                
                <div className="flex justify-between items-center">
                  <div className="flex gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Bed className="w-4 h-4 text-default-400" />
                      <span>{proyecto.habitaciones}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Bath className="w-4 h-4 text-default-400" />
                      <span>{proyecto.banos}</span>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-lg font-bold text-primary">
                      {formatearPrecio(proyecto.precio)}
                    </p>
                  </div>
                </div>
                
                <Button color="primary" className="w-full">
                  Ver Detalles
                </Button>
              </CardBody>
            </Card>
          ))}
        </div>
      ) : (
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
      )}
    </div>
    </CustomNavbar>
  );
};

export default ProyectosConFiltros;