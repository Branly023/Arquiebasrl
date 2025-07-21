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
      className="fixed bottom-8 right-8 z-50 bg-transparent p-0 rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center animate-pulse hover:animate-none group"
      aria-label="Contactar por WhatsApp"
    >
      {/* SVG oficial de WhatsApp: círculo verde con logo blanco */}
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" className="w-14 h-14">
        <g>
          <circle cx="24" cy="24" r="24" fill="#25D366"/>
          <path d="M34.6 29.5c-.5-.2-2.7-1.3-3.1-1.5-.4-.2-.7-.2-1 .2-.3.4-1 1.4-1.2 1.7-.2.2-.4.3-.8.1-.4-.2-2-0.7-3.8-2.4-1.4-1.3-2.4-2.9-2.6-3.3-.2-.4 0-.7.2-.9.2-.2.5-.6.7-.8.2-.2.2-.5.3-.8.1-.3 0-.6 0-.8 0-.2-.8-2-1.2-2.7-.4-.7-.7-.6-1-.6-.3 0-.5 0-.8 0-.3 0-.6.1-.8.4-.2.2-1 1-1 2.3 0 1.4 1 2.7 1.1 2.9.1.2 1.9 3 4.6 4.2 2.7 1.2 2.7.8 3.2.8.5 0 1.6-.7 1.8-1.4.2-.7.2-1.3.1-1.4z" fill="#fff"/>
          <path d="M24 13.5c-5.8 0-10.5 4.7-10.5 10.5 0 1.9.5 3.7 1.4 5.3l-1.5 5.5 5.7-1.5c1.5.8 3.2 1.2 4.9 1.2 5.8 0 10.5-4.7 10.5-10.5S29.8 13.5 24 13.5zm0 19c-1.6 0-3.2-.4-4.6-1.1l-.3-.2-3.4.9.9-3.3-.2-.3c-.8-1.4-1.3-3-1.3-4.7 0-5 4-9 9-9s9 4 9 9-4 9-9 9z" fill="#fff"/>
        </g>
      </svg>
    </a>
  )
}

export default FloatingWhatsAppButton 