import { motion } from 'framer-motion';
import { Button } from "@heroui/react";
import { ChevronRight } from "lucide-react";
import { useNavigate } from 'react-router-dom';

export const NosotrosSection = () => {
  const navigate = useNavigate();
  return (
    <section
      id="nosotros"
      className="flex flex-col-reverse md:flex-row items-center justify-center gap-4 md:gap-8 px-0 md:px-6 max-w-7xl mx-auto min-h-[calc(100vh-80px)] pt-4 md:pt-0 overflow-x-hidden"
    >
      {/* Texto con animación suave */}
      <motion.div
        className="w-full md:w-1/2 text-center md:text-left pl-4 md:pl-12 h-full flex flex-col justify-center space-y-6 md:space-y-8"
        initial={{ x: -80, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      >
        <div className="space-y-4 md:space-y-6">
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-extrabold uppercase leading-tight">
            Somos <span className="text-[#20317a]">ARQUIEBA</span>
          </h2>

          <p className="text-gray-700 text-base sm:text-lg md:text-xl leading-relaxed text-justify">
            Una constructora que busca la solución eficaz a tu diseño y construcción. Con más de 12 años de experiencia, nos enfocamos en hacerle un traje hecho a la medida de nuestros clientes, buscando la perfección en cada proyecto.
          </p>
        </div>

        <div className="flex justify-center md:justify-start pt-4 px-4 md:px-0">
          <Button
            onPress={() => navigate('/conocenos')}
            variant="bordered"
            className="group text-base font-medium gap-2 bg-[#20317a] text-white border-[#20317a] 
                     hover:bg-white hover:text-[#20317a] hover:border-[#20317a] 
                     transition-all duration-300 shadow-lg hover:shadow-xl
                     w-full sm:w-auto px-8"
          >
            Conócenos más
            <ChevronRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-[#20317a]" />
          </Button>
        </div>
      </motion.div>

      {/* Imagen sin bordes y pegada arriba/abajo/derecha */}
      <div className="w-[120vw] md:w-1/2 h-full flex justify-center items-stretch md:items-center -ml-[10vw] md:ml-0 -mt-8 md:mt-0">
        <img
          src="/jefe.jpg"
          alt="Nuestro equipo"
          className="shadow-lg object-cover w-full h-full md:rounded-none"
        />
      </div>
    </section>
  );
};

export default function NosotrosPage() {
  return <NosotrosSection />;
}



