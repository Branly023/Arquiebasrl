import { motion } from 'framer-motion';
import { Button } from "@heroui/react";
import { ChevronRight } from "lucide-react";

export  const NosotrosSection = () => (
  <section
    id="nosotros"
    className="flex flex-col-reverse md:flex-row items-center justify-center gap-8 px-4 md:px-6 max-w-7xl mx-auto min-h-screen overflow-x-hidden"
  >
    {/* Texto con animación suave */}
    <motion.div
      className="w-full md:w-1/2 text-center md:text-left pl-0 md:pl-12 h-full flex flex-col justify-center"
      initial={{ x: -80, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 1.2, ease: 'easeInOut' }}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold uppercase mb-6 leading-tight">
        Somos <span className="text-[#20317a]">ARQUIEBA</span>
      </h2>

      <p className="text-gray-700 text-lg sm:text-xl leading-relaxed mb-6 text-justify">
        Una constructora que busca la solución eficaz a tu diseño y construcción. Con más de 12 años de experiencia, nos enfocamos en hacerle un traje hecho a la medida de nuestros clientes, buscando la perfección en cada proyecto.
      </p>

      <Button
        variant="bordered"
        className="group text-base font-medium gap-2 bg-[#20317a] text-white border-[#20317a] 
                   hover:bg-white hover:text-[#20317a] hover:border-[#20317a] 
                   transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        Conócenos más
        <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#20317a]" />
      </Button>
    </motion.div>

    {/* Imagen sin bordes y pegada arriba/abajo/derecha */}
    <div className="w-full md:w-1/2 h-full flex justify-center items-stretch md:items-center">
      <img
        src="/jefe.jpg"
        alt="Nuestro equipo"
        className="shadow-lg object-cover w-full h-full md:rounded-none"
      />
    </div>
  </section>
);
export default function NosotrosPage() {
  return (
      <NosotrosSection />
  );
}



