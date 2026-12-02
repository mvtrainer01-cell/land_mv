import { MENSAGENS, whatsappLink } from '../data/contato.js'

export default function WhatsAppFlutuante() {
  return (
    <a
      href={whatsappLink(MENSAGENS.flutuante)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar pelo WhatsApp"
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-50 bg-mv-green hover:bg-mv-greenHover text-mv-black w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center shadow-2xl whatsapp-pulse transition-transform hover:scale-110"
    >
      <i className="fa-brands fa-whatsapp text-3xl sm:text-4xl" />
    </a>
  )
}
