import { useState, useEffect, useRef } from 'react'
import CustomNavbar from './Customnavbar';
import { NosotrosSection } from './seccionnosotros';
import { ServiciosSection } from './servicios';
import ProyectosSection from './sectionproyectos';


function AnimatedCounter({ end, suffix = "", duration = 2000 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const increment = end / (duration / 16);
    const handle = setInterval(() => {
      start += increment;
      if (start >= end) {
        clearInterval(handle);
        setCount(end);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(handle);
  }, [end, duration]);

  return <span>{count.toLocaleString()} {suffix}</span>;
}

function LandingPage() {
  const footerRef = useRef<HTMLDivElement>(null);
const [showFooter, setShowFooter] = useState(false);
useEffect(() => {
  const enableSound = () => {
    const iframe = document.querySelector("iframe");
    if (iframe) {
      const src = iframe.src.replace("&mute=1", "&mute=0");
      iframe.src = src;
    }
    window.removeEventListener("click", enableSound);
  };

  window.addEventListener("click", enableSound);
}, []);

useEffect(() => {
  const onScroll = () => {
    if (footerRef.current) {
      const footerTop = footerRef.current.getBoundingClientRect().top;
      const windowHeight = window.innerHeight;
      setShowFooter(footerTop <= windowHeight);
    }
  };

  window.addEventListener("scroll", onScroll);
  return () => window.removeEventListener("scroll", onScroll);
}, []);


  return (
    <>
      {/* Estilo general para scroll suave */}
      <style>{`
        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Hero Section */}
      <CustomNavbar>
          <div
  id="inicio"
  className="relative min-h-screen flex flex-col justify-center items-center text-white text-center overflow-hidden"
>
  {/* Video de fondo responsivo */}
  <div className="absolute inset-0 z-0 pointer-events-none">
    <div className="relative w-full h-full">
      <iframe
        className="absolute top-0 left-0 w-[300vw] h-[120vh] -ml-[100vw] -mt-[10vh] sm:w-[200vw] sm:-ml-[50vw] md:w-[160vw] md:-ml-[30vw] lg:w-full lg:-ml-0"
        src="https://www.youtube.com/embed/cFMr1rvr4HA?autoplay=1&mute=1&controls=0&loop=1&playlist=cFMr1rvr4HA&modestbranding=1&rel=0&disablekb=1"
        title="Arquieba Video"
        frameBorder="0"
        allow="autoplay; encrypted-media"
        allowFullScreen
      />
    </div>
  </div>

  {/* Navbar Sticky */}

  {/* Eslogan y botones centrados */}
  <div className="z-10 mt-24 px-4 max-w-3xl py-12">
    <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 drop-shadow-md leading-tight">
      ¡Nos encargamos de construir la Villa de tus sueños!
    </h1>
  </div>
</div>

      {/* Sección Quiénes Somos */}
      <NosotrosSection />

      {/* Stats Section */}
    <section className="flex flex-col sm:flex-row justify-center gap-12 py-10 pt-18 bg-gray-100 text-center">
      <div>
        <div className="text-3xl font-bold text-[#20317a]">+<AnimatedCounter end={12} /></div>
        <div className="text-sm text-[#20317a]">Años de experiencia</div>
      </div>
      <div>
        <div className="text-3xl font-bold text-[#20317a]">+<AnimatedCounter end={18} /></div>
        <div className="text-sm text-[#20317a]">Proyectos realizados</div>
      </div>
      <div>
        <div className="text-3xl font-bold text-[#20317a]"><AnimatedCounter end={5000} suffix="m²" /></div>
        <div className="text-sm text-[#20317a]">Metros cuadrados construidos</div>
      </div>
    </section>

        {/* Sección de Servicios */}
      <ServiciosSection />


      {/* Sección de Proyectos */}
      <ProyectosSection />

      {/* Footer */}
    
</CustomNavbar>
    </>
  );
}

export default LandingPage;



