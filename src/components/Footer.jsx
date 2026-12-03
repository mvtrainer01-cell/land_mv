import { LogoIcone } from './Logo.jsx'
import { ENDERECO_CURTO, INSTAGRAM_URL, whatsappLink } from '../data/contato.js'

export default function Footer() {
  const ano = new Date().getFullYear()

  return (
    <footer className="bg-mv-black border-t border-white/10 py-12 pb-28 md:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex flex-col sm:flex-row items-center gap-3.5">
            <LogoIcone className="w-14 h-auto text-mv-green" />
            <div>
              <span className="font-display font-bold text-white uppercase tracking-wider block">MV Trainer • Método Derrete</span>
              <span className="text-xs text-gray-400">{ENDERECO_CURTO}</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="w-10 h-10 rounded-full bg-mv-card hover:bg-mv-green text-white hover:text-mv-black flex items-center justify-center transition"
            >
              <i className="fa-brands fa-instagram text-lg" />
            </a>
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="w-10 h-10 rounded-full bg-mv-card hover:bg-mv-green text-white hover:text-mv-black flex items-center justify-center transition"
            >
              <i className="fa-brands fa-whatsapp text-lg" />
            </a>
          </div>

          <p className="text-xs text-gray-500 md:text-right">
            © {ano} MV Trainer. Todos os direitos reservados.
            <br />
            Prof. Marcos Vinícius • Educação Física.
          </p>
        </div>
      </div>
    </footer>
  )
}
