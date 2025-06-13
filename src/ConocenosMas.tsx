import { motion } from 'framer-motion';
import { Button, Card, CardBody, CardHeader } from "@heroui/react";
import { ChevronLeft } from "lucide-react";
import CustomNavbar from './Customnavbar';

const ConocenosMas = () => {
  return (
    <CustomNavbar>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.6, ease: "easeInOut" }}
        className="min-h-screen bg-gradient-to-b from-gray-50 to-white"
      >
        <div className="max-w-7xl mx-auto px-4 py-16">
         

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            {/* Imagen del jefe */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="relative"
            >
              <Card className="overflow-hidden shadow-2xl">
                <CardBody className="p-0">
                  <img
                    src="/jefe.jpg"
                    alt="Nuestro líder"
                    className="w-full h-[700px] object-cover"
                  />
                </CardBody>
              </Card>
            </motion.div>

            {/* Contenido */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-8"
            >
              <Card className="bg-white shadow-xl">
                <CardHeader className="pb-0">
                  <h2 className="text-4xl font-bold text-[#20317a] mb-4">Nuestra Historia</h2>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Una constructora que busca la solución eficaz a tu diseño y construcción. Con más de 12 años de experiencia, nos enfocamos en hacerle un traje hecho a la medida de nuestros clientes, buscando la perfección en cada proyecto.
                  </p>
                </CardBody>
              </Card>

              <Card className="bg-white shadow-xl">
                <CardHeader className="pb-0">
                  <h3 className="text-2xl font-bold text-[#20317a] mb-4">Nuestra Misión</h3>
                </CardHeader>
                <CardBody>
                  <p className="text-gray-700 text-lg leading-relaxed">
                    Transformar los sueños de nuestros clientes en realidades tangibles, ofreciendo soluciones constructivas innovadoras y de alta calidad. Nos comprometemos a superar expectativas, manteniendo los más altos estándares de excelencia y profesionalismo en cada proyecto.
                  </p>
                </CardBody>
              </Card>

              <Card className="bg-white shadow-xl">
                <CardHeader className="pb-0">
                  <h3 className="text-2xl font-bold text-[#20317a] mb-4">Nuestros Valores</h3>
                </CardHeader>
                <CardBody>
                  <ul className="space-y-4">
                    <motion.li
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.5 }}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-[#20317a] rounded-full mr-3"></span>
                      Excelencia en cada detalle
                    </motion.li>
                    <motion.li
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.6 }}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-[#20317a] rounded-full mr-3"></span>
                      Compromiso con el cliente
                    </motion.li>
                    <motion.li
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.7 }}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-[#20317a] rounded-full mr-3"></span>
                      Innovación constante
                    </motion.li>
                    <motion.li
                      initial={{ x: 20, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ delay: 0.8 }}
                      className="flex items-center text-gray-700"
                    >
                      <span className="w-2 h-2 bg-[#20317a] rounded-full mr-3"></span>
                      Integridad en cada proyecto
                    </motion.li>
                  </ul>
                </CardBody>
              </Card>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </CustomNavbar>
  );
};

export default ConocenosMas;
