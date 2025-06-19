"use client"

import { useEffect, useState, useCallback, type ReactNode } from "react"

import { Button, Card } from "@heroui/react"
import { Image } from "@heroui/image"
import { Building2, PenTool, ArrowRight, Sparkles, CheckCircle, Award, Zap } from "lucide-react"

interface Servicio {
  title: string
  subtitle: string
  description: string
  img: string
  icon: ReactNode
  features: string[]
  color: string
  whatsappMessage: string
}

function ServiciosSection() {
  const [particles, setParticles] = useState<number[]>([])
  const [hoveredCard, setHoveredCard] = useState<number | null>(null)

  // Generar las partículas una sola vez
  useEffect(() => {
    setParticles(Array.from({ length: 12 }, (_, i) => i))
  }, [])

  const servicios: Servicio[] = [
    {
      title: "Construcciones",
      subtitle: "Proyectos llave en mano",
      description: "Construcción integral de villas y residencias de lujo con los más altos estándares de calidad.",
      img: "/LlaveEnMano.png",
      icon: <Building2 className="w-6 h-6" />,
      features: ["Construcción completa", "Materiales premium", "Garantía extendida"],
      color: "from-blue-600 to-indigo-700",
      whatsappMessage:
        "Hola, estoy interesado en sus servicios de construcción llave en mano. ¿Podrían brindarme más información?",
    },
    {
      title: "Diseño Arquitectónico",
      subtitle: "Espacios personalizados",
      description: "Diseños únicos y funcionales que reflejan tu estilo de vida y maximizan cada espacio.",
      img: "/DisenioArquitectonico.png",
      icon: <PenTool className="w-6 h-6" />,
      features: ["Diseño personalizado", "Planos 3D", "Optimización espacial"],
      color: "from-purple-600 to-pink-700",
      whatsappMessage:
        "Hola, me interesa conocer más sobre sus servicios de diseño arquitectónico. ¿Podrían contactarme?",
    },
  ]

  const handleMouseEnter = useCallback((index: number) => {
    setHoveredCard(index)
  }, [])

  const handleMouseLeave = useCallback(() => {
    setHoveredCard(null)
  }, [])

  const handleWhatsAppClick = useCallback((message: string) => {
    const phoneNumber = "1234567890" // Reemplaza con tu número de WhatsApp
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }, [])

  const handleCotizacionClick = useCallback(() => {
    const phoneNumber = "1234567890" // Reemplaza con tu número de WhatsApp
    const message =
      "Hola, me gustaría solicitar una cotización para mi proyecto de construcción o diseño. ¿Podrían contactarme?"
    const encodedMessage = encodeURIComponent(message)
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`
    window.open(whatsappUrl, "_blank")
  }, [])

  return (
    <section
      id="servicios"
      className="py-20 px-4 bg-gradient-to-br from-slate-50 via-blue-50/30 to-indigo-50/40 relative overflow-hidden"
    >
      {/* ---------------- Círculos decorativos ---------------- */}
      <div className="hidden lg:block absolute top-0 left-0 w-96 h-96 bg-gradient-to-br from-[#20317a]/8 to-transparent rounded-full blur-3xl -translate-x-48 -translate-y-48" />
      <div className="hidden lg:block absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-tl from-blue-400/8 to-transparent rounded-full blur-3xl translate-x-40 translate-y-40" />

      {/* ---------------- Partículas animadas ---------------- */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        {particles.map((i) => (
          <div
            key={i}
            className="absolute w-2 h-2 bg-gradient-to-r from-blue-400/30 to-indigo-400/30 rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      {/* ---------------- Contenido principal ---------------- */}
      <div className="max-w-7xl mx-auto relative z-10">
        {/* ---------- Encabezado Premium ---------- */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm border border-white/50 rounded-full px-6 py-3 mb-8 shadow-lg">
            <Sparkles className="w-5 h-5 text-[#20317a]" />
            <span className="text-[#20317a] font-semibold">Servicios Profesionales</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-black mb-6 tracking-tight">
            <span className="text-gray-900">Nuestros </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#20317a] via-blue-600 to-indigo-600">
              Servicios
            </span>
          </h2>

          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-medium">
            Ofrecemos soluciones integrales para hacer realidad tus proyectos inmobiliarios con la más alta calidad y
            profesionalismo.
          </p>
        </div>

        {/* ---------- Grid de servicios ---------- */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {servicios.map((servicio, idx) => (
            <div key={idx} onMouseEnter={() => handleMouseEnter(idx)} onMouseLeave={handleMouseLeave} className="group">
              <Card className="h-[500px] relative overflow-hidden bg-white/95 backdrop-blur-xl border border-white/50 hover:shadow-2xl hover:shadow-black/10 transition-all duration-500 hover:scale-[1.02] rounded-3xl">
                {/* Imagen de fondo */}
                <div className="absolute inset-0 z-0">
                  <Image
                    removeWrapper
                    alt={servicio.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    src={servicio.img || "/placeholder.svg"}
                    loading="lazy"
                  />
                  {/* Overlay mejorado para móviles */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/50 to-black/30 md:from-black/80 md:via-black/40 md:to-black/20" />
                </div>

                {/* Contenido */}
                <div className="relative z-10 h-full flex flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`p-3 bg-gradient-to-r ${servicio.color} rounded-2xl shadow-lg`}>
                        <div className="text-white">{servicio.icon}</div>
                      </div>
                    </div>

                    <div className="space-y-2 mb-4">
                      <p className="text-white/90 text-sm font-semibold uppercase tracking-wider">
                        {servicio.subtitle}
                      </p>
                      <h3 className="text-white text-2xl font-bold leading-tight">{servicio.title}</h3>
                    </div>

                    <p className="text-white/95 text-sm leading-relaxed mb-6 font-medium">{servicio.description}</p>
                  </div>

                  {/* Features */}
                  <div className="space-y-4">
                    <div className="space-y-2">
                      {servicio.features.map((feature, featureIdx) => (
                        <div key={featureIdx} className="flex items-center gap-2">
                          <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />
                          <span className="text-white/95 text-sm font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>

                    {/* Botón de acción */}
                    <Button
                      className={`group/btn w-full font-bold py-3 rounded-2xl transition-all duration-300 ${
                        hoveredCard === idx
                          ? `bg-gradient-to-r ${servicio.color} text-white shadow-xl hover:shadow-2xl scale-105`
                          : "bg-white/25 backdrop-blur-sm text-white border border-white/40 hover:bg-white/35"
                      }`}
                      endContent={
                        <ArrowRight
                          className={`w-4 h-4 transition-transform duration-300 ${
                            hoveredCard === idx ? "translate-x-1" : ""
                          }`}
                        />
                      }
                      onPress={() => handleWhatsAppClick(servicio.whatsappMessage)}
                    >
                      Conocer Más
                    </Button>
                  </div>
                </div>

                {/* Efecto de brillo */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none z-20">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                </div>
              </Card>
            </div>
          ))}
        </div>

        {/* ---------- Sección CTA ---------- */}
        <div className="text-center mt-16">
          <div className="bg-white/80 backdrop-blur-xl border border-white/50 rounded-3xl p-8 shadow-2xl max-w-2xl mx-auto">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Award className="w-8 h-8 text-[#20317a]" />
              <h3 className="text-2xl font-bold text-gray-900">¿Listo para comenzar?</h3>
            </div>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Contáctanos hoy y obtén una cotización personalizada para tu proyecto de construcción o diseño
              arquitectónico.
            </p>
            <Button
              className="bg-gradient-to-r from-[#20317a] via-blue-600 to-indigo-600 text-white font-bold px-8 py-4 rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              size="lg"
              startContent={<Zap className="w-5 h-5" />}
              onPress={handleCotizacionClick}
            >
              Solicitar Cotización
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ServiciosSection





// Agrega esto a tu CSS global o Tailwind config si usas `animate-gradient`
/* En styles/globals.css o tailwind.config.js */

