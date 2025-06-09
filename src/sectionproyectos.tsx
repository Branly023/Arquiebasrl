import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom"; // o el sistema de navegación que uses

export default function ProyectosSection() {
  const navigate = useNavigate(); // usa según tu router (ej. Next.js => useRouter)

  const proyectos = [
    "Residencial El Mirador",
    "Villa Los Pinos",
    "Torre Central",
    "Casa del Lago",
    "Edificio Aurora",
    "Proyecto VistaMar",
    "Residencias El Sol",
    "Hogar Familiar",
    "Terraza Norte",
    "Condominio Oasis",
    "Urbanización Jardines",
    "Casa Moderna"
  ];

  return (
    <section
      id="proyectos"
      className="px-6 pt-20 pb-16 mt-4 max-w-7xl mx-auto bg-gray-100"
    >
      {/* Encabezado */}
      <div className="text-center mb-12">
        <motion.h2
          className="text-3xl font-bold relative inline-block after:content-[''] after:absolute after:-bottom-2 after:left-1/2 after:-translate-x-1/2 after:w-20 after:h-1 after:bg-[#20317a] after:rounded"
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          Nuestros Proyectos
        </motion.h2>
      </div>

      {/* Grid de tarjetas */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {proyectos.map((nombre, index) => (
          <div
            key={index}
            className="relative group rounded-xl overflow-hidden shadow-md cursor-pointer"
            onClick={() => navigate(`/proyectos/${index + 1}`)} // ajusta ruta según tu app
          >
            {/* Imagen */}
            <img
              src="https://tucasaen3d.es/wp-content/uploads/2018/01/Portada-1.jpg"
              alt={`Proyecto ${index + 1}`}
              className="w-full h-64 object-cover transition-opacity duration-300 group-hover:opacity-50"
            />
            {/* Overlay de texto */}
            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-black/40">
              <p className="text-white text-lg font-semibold text-center px-4">
                {nombre}
              </p>
            </div>
          </div>
        ))}
      </div>

      {/* Botón "VER TODOS" */}
      <div className="mt-12 text-center">
        <button
          onClick={() => navigate("/todos-proyectos")}
          className="sm:w-auto px-8 py-3 text-lg font-semibold bg-[#20317a] text-white hover:opacity-90 rounded-md shadow transition"
        >
          VER TODOS
        </button>
      </div>
    </section>
  );
}
