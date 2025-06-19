"use client"

import { useState, useEffect, useRef } from "react"
import CustomNavbar from "./Customnavbar"
import { NosotrosSection } from "./seccionnosotros"

import ProyectosSection from "./sectionproyectos"
import ServiciosSection from "./servicios"

type AnimatedCounterProps = {
  end: number
  suffix?: string
  duration?: number
}

function AnimatedCounter({ end, suffix = "", duration = 2500 }: AnimatedCounterProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let start = 0
    const increment = end / (duration / 16)
    const handle = setInterval(() => {
      start += increment
      if (start >= end) {
        clearInterval(handle)
        setCount(end)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(handle)
  }, [end, duration])

  return (
    <span>
      {count.toLocaleString()} {suffix}
    </span>
  )
}

// Componente de Testimonios
function TestimoniosSection() {
  const [currentTestimonio, setCurrentTestimonio] = useState(0)

  const testimonios = [
    {
      id: 1,
      nombre: "María González",
      proyecto: "Villa Residencial Los Pinos",
      comentario:
        "Arquieba superó todas nuestras expectativas. Desde el diseño inicial hasta la entrega final, todo fue perfecto. Nuestra villa es exactamente lo que soñamos y más. El equipo fue profesional, puntual y muy atento a cada detalle.",
      rating: 5,
      imagen: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 2,
      nombre: "Carlos Rodríguez",
      proyecto: "Casa Moderna Bella Vista",
      comentario:
        "Trabajar con Arquieba fue una experiencia increíble. Su atención al detalle y la calidad de construcción es excepcional. Cumplieron con todos los plazos y el presupuesto acordado. Definitivamente los recomendaría.",
      rating: 5,
      imagen: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 3,
      nombre: "Ana Martínez",
      proyecto: "Residencia Familiar El Jardín",
      comentario:
        "Estamos muy satisfechos con el trabajo de Arquieba. Nos ayudaron a materializar nuestra visión y nos guiaron en cada paso del proceso. La comunicación fue excelente y el resultado final es espectacular.",
      rating: 5,
      imagen: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 4,
      nombre: "Roberto Silva",
      proyecto: "Villa Ejecutiva Las Palmas",
      comentario:
        "La profesionalidad y experiencia de Arquieba se nota en cada detalle de nuestra villa. Utilizaron materiales de primera calidad y la construcción fue impecable. Sin duda, la mejor inversión que hemos hecho.",
      rating: 5,
      imagen: "/placeholder.svg?height=80&width=80",
    },
    {
      id: 5,
      nombre: "Patricia López",
      proyecto: "Casa de Campo Vista Verde",
      comentario:
        "Arquieba transformó nuestro terreno en el hogar de nuestros sueños. Su equipo de arquitectos e ingenieros es excepcional. Cada sugerencia que nos dieron mejoró el proyecto. Estamos eternamente agradecidos.",
      rating: 5,
      imagen: "/placeholder.svg?height=80&width=80",
    },
  ]

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTestimonio((prev) => (prev + 1) % testimonios.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [testimonios.length])

  const nextTestimonio = () => {
    setCurrentTestimonio((prev) => (prev + 1) % testimonios.length)
  }

  const prevTestimonio = () => {
    setCurrentTestimonio((prev) => (prev - 1 + testimonios.length) % testimonios.length)
  }

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-5 h-5 ${i < rating ? "text-yellow-400" : "text-gray-300"}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ))
  }

  return (
    <section id="testimonios" className="py-16 bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[#20317a] mb-4">Lo que dicen nuestros clientes</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            La satisfacción de nuestros clientes es nuestra mayor recompensa. Conoce las experiencias de quienes ya han
            construido sus sueños con nosotros.
          </p>
        </div>

        {/* Testimonios Carousel */}
        <div className="relative max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-20 h-20 bg-[#20317a] opacity-10 rounded-full -translate-x-10 -translate-y-10"></div>
            <div className="absolute bottom-0 right-0 w-32 h-32 bg-[#20317a] opacity-5 rounded-full translate-x-16 translate-y-16"></div>

            {/* Quote icon */}
            <div className="absolute top-6 left-6 text-[#20317a] opacity-20">
              <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h4v10h-10z" />
              </svg>
            </div>

            {/* Testimonio actual */}
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center gap-6 mb-6">
                <img
                  src={testimonios[currentTestimonio].imagen || "/placeholder.svg"}
                  alt={testimonios[currentTestimonio].nombre}
                  className="w-20 h-20 rounded-full object-cover border-4 border-[#20317a] shadow-lg"
                />
                <div className="text-center md:text-left">
                  <h3 className="text-xl font-bold text-[#20317a] mb-1">{testimonios[currentTestimonio].nombre}</h3>
                  <p className="text-gray-600 mb-2">{testimonios[currentTestimonio].proyecto}</p>
                  <div className="flex justify-center md:justify-start">
                    {renderStars(testimonios[currentTestimonio].rating)}
                  </div>
                </div>
              </div>

              <blockquote className="text-lg text-gray-700 leading-relaxed italic text-center md:text-left">
                "{testimonios[currentTestimonio].comentario}"
              </blockquote>
            </div>
          </div>

          {/* Navigation buttons */}
          <button
            onClick={prevTestimonio}
            className="absolute left-4 top-1/2 -translate-y-1/2 bg-white hover:bg-[#20317a] hover:text-white text-[#20317a] rounded-full p-3 shadow-lg transition-all duration-300 group"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <button
            onClick={nextTestimonio}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white hover:bg-[#20317a] hover:text-white text-[#20317a] rounded-full p-3 shadow-lg transition-all duration-300 group"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>

        {/* Indicators */}
        <div className="flex justify-center mt-8 space-x-2">
          {testimonios.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentTestimonio(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentTestimonio ? "bg-[#20317a] scale-125" : "bg-gray-300 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>

        {/* Stats adicionales */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#20317a] mb-2">98%</div>
            <div className="text-gray-600">Satisfacción del cliente</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#20317a] mb-2">100%</div>
            <div className="text-gray-600">Proyectos entregados a tiempo</div>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-lg">
            <div className="text-3xl font-bold text-[#20317a] mb-2">95%</div>
            <div className="text-gray-600">Clientes nos recomiendan</div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LandingPage() {
  const footerRef = useRef<HTMLDivElement>(null)
  const [showFooter, setShowFooter] = useState(false)

  useEffect(() => {
    const enableSound = () => {
      const iframe = document.querySelector("iframe")
      if (iframe) {
        const src = iframe.src.replace("&mute=1", "&mute=0")
        iframe.src = src
      }
      window.removeEventListener("click", enableSound)
    }

    window.addEventListener("click", enableSound)
  }, [])

  useEffect(() => {
    const onScroll = () => {
      if (footerRef.current) {
        const footerTop = footerRef.current.getBoundingClientRect().top
        const windowHeight = window.innerHeight
        setShowFooter(footerTop <= windowHeight)
      }
    }

    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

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
                className="absolute top-0 left-0 w-[150vw] h-[110vh] -ml-[25vw] -mt-[5vh] sm:w-[130vw] sm:-ml-[15vw] md:w-[120vw] md:-ml-[10vw] lg:w-full lg:-ml-0"
                src="https://www.youtube.com/embed/cFMr1rvr4HA?autoplay=1&mute=1&controls=0&loop=1&playlist=cFMr1rvr4HA&modestbranding=1&rel=0&disablekb=1"
                title="Arquieba Video"
                frameBorder="0"
                allow="autoplay; encrypted-media"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Sección Quiénes Somos */}
        <NosotrosSection />

        {/* Stats Section */}
        <section className="flex flex-col sm:flex-row justify-center gap-12 py-10 pt-18 bg-gray-100 text-center">
          <div>
            <div className="text-3xl font-bold text-[#20317a]">
              +<AnimatedCounter end={12} />
            </div>
            <div className="text-sm text-[#20317a]">Años de experiencia</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#20317a]">
              +<AnimatedCounter end={18} />
            </div>
            <div className="text-sm text-[#20317a]">Proyectos realizados</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-[#20317a]">
              <AnimatedCounter end={5000} suffix="m²" />
            </div>
            <div className="text-sm text-[#20317a]">Metros cuadrados construidos</div>
          </div>
        </section>

        {/* Sección de Servicios */}
        <ServiciosSection />

        {/* Sección de Proyectos */}
        <ProyectosSection />

        {/* Sección de Testimonios */}
        <TestimoniosSection />

        {/* Footer */}
      </CustomNavbar>
    </>
  )
}

export default LandingPage


