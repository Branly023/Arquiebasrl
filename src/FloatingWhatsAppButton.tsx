import { MessageCircle } from "lucide-react"

const FloatingWhatsAppButton = () => {
  const phoneNumber = "8299627481" // Número de contacto
  const message = "Hola, estoy interesado en sus servicios." // Mensaje predeterminado
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-8 right-8 z-50 bg-green-500 text-white p-4 rounded-full shadow-lg hover:bg-green-600 transition-all duration-300 flex items-center justify-center animate-pulse hover:animate-none"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle className="w-8 h-8" />
    </a>
  )
}

export default FloatingWhatsAppButton 