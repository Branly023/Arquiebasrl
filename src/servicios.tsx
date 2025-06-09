import { motion } from "framer-motion";
import { Button, Link, Card, CardBody, CardHeader } from '@heroui/react';
import {Image} from "@heroui/image";// Ajusta según tu proyecto

export const ServiciosSection = () => (
  <section
  id="servicios"
  className="py-12 px-4 bg-white"
>
  {/* Encabezado centrado con línea azul */}
  <div className="text-center mb-10">
    <motion.h2
      className="text-3xl font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#20317a] after:rounded"
      initial={{ opacity: 0, y: -40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      viewport={{ once: true }}
    >
      Nuestros Servicios
    </motion.h2>
  </div>

  {/* Tarjetas de servicios */}
  <div className="max-w-[900px] gap-4 grid grid-cols-12 px-4 sm:px-8 mx-auto">
    {[
      {
        title: "Diseño Arquitectónico",
        subtitle: "Espacios personalizados",
        img: "/diseno.jpg",
      },
      {
        title: "Construcción",
        subtitle: "Proyectos llave en mano",
        img: "/construccion.jpg",
      },
      {
        title: "Consultoría",
        subtitle: "Asesoría experta",
        img: "https://heroui.com/images/card-example-3.jpeg",
      },
    ].map((item, idx) => (
      <Card
        key={idx}
        className="col-span-12 sm:col-span-4 h-[300px] relative overflow-hidden"
      >
        <CardHeader className="absolute z-10 top-1 flex-col !items-start">
          <p className="text-tiny text-white/60 uppercase font-bold">{item.title}</p>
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
