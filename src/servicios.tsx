import { motion } from "framer-motion";
import { Button, Link, Card, CardBody, CardHeader } from '@heroui/react';
import { Image } from "@heroui/image";
import { useEffect, useState } from "react";

export const ServiciosSection = () => {
  const [particles, setParticles] = useState<number[]>([]);

  // Crear partículas aleatorias
  useEffect(() => {
    setParticles(Array.from({ length: 25 }, () => Math.random()));
  }, []);

  return (
    <section id="servicios" className="py-12 px-4 bg-white relative overflow-hidden">
      
      {/* Partículas decorativas */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white/30 rounded-full"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
            }}
            animate={{ y: [-10, 10], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 6 + Math.random() * 4, repeat: Infinity, repeatType: "reverse" }}
          />
        ))}
      </div>

      {/* Encabezado */}
      <div className="text-center mb-10 relative z-10">
        <motion.h2
          className="text-4xl font-bold relative inline-block bg-gradient-to-r from-blue-800 via-blue-600 to-blue-900 bg-clip-text text-transparent animate-gradient"
          initial={{ opacity: 0, y: -40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          viewport={{ once: true }}
        >
          Nuestros Servicios
          {/* Línea azul */}
          <span className="block h-1 w-20 bg-[#20317a] mt-2 mx-auto rounded-full" />
        </motion.h2>
      </div>

      {/* Tarjetas de servicios */}
      <div className="max-w-[900px] gap-4 grid grid-cols-12 px-4 sm:px-8 mx-auto relative z-10">
        {[
          {
            title: "Construcciones",
            subtitle: "Proyectos llave en mano",
            img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?q=80&w=1000&auto=format&fit=crop",
          },
           {
            title: "Diseño Arquitectónico",
            subtitle: "Espacios personalizados",
            img: "https://images.unsplash.com/photo-1503387837-b154d5074bd2?q=80&w=1000&auto=format&fit=crop",
          },
          {
            title: "Consultoría",
            subtitle: "Asesoría experta",
            img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1000&auto=format&fit=crop",
          },
        ].map((item, idx) => (
          <Card
            key={idx}
            className="col-span-12 sm:col-span-4 h-[300px] relative overflow-hidden hover:opacity-70 transition-opacity duration-300 ease-in-out cursor-pointer"
          >
            <CardHeader className="absolute z-10 top-1 flex-col !items-start">
                <p className="text-tiny text-[#eaedf3] uppercase font-bold">{item.title}</p>
              <h4 className="text-white font-medium text-large">{item.subtitle}</h4>
            </CardHeader>
            <Image
              removeWrapper
              alt={item.title}
              className="z-0 w-full h-full object-cover"
              src={item.img}
            />
          </Card>
        ))}
      </div>
    </section>
  );
};

export default ServiciosSection;
// Agrega esto a tu CSS global o Tailwind config si usas `animate-gradient`
/* En styles/globals.css o tailwind.config.js */

