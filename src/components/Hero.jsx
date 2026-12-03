import { useEffect, useRef, useState } from 'react'
import { LogoGrande, LogoMini } from './Logo.jsx'
import { IMG_CAPA, IMG_SOBRE, MENSAGENS, whatsappLink } from '../data/contato.js'
import { trocarAoFalhar } from '../lib/imagem.js'

const LINKS = [
  { href: '#inicio', label: 'Início', mobile: 'Início' },
  { href: '#sobre', label: 'Sobre', mobile: 'Sobre o Marcos Vinícius' },
  { href: '#modalidades', label: 'Modalidades', mobile: 'Modalidades' },
  { href: '#horarios', label: 'Horários', mobile: 'Horários' },
  { href: '#resultados', label: 'Resultados', mobile: 'Resultados' },
  { href: '#localizacao', label: 'Contato', mobile: 'Contato' },
]

export default function Hero() {
  const [menuAberto, setMenuAberto] = useState(false)
  const menuRef = useRef(null)

  // Fecha o menu mobile ao clicar fora ou apertar Esc
  useEffect(() => {
    if (!menuAberto) return
    const aoClicar = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuAberto(false)
    }
    const aoTeclar = (e) => e.key === 'Escape' && setMenuAberto(false)
    document.addEventListener('mousedown', aoClicar)
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('mousedown', aoClicar)
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [menuAberto])

  return (
    <header id="inicio" className="relative min-h-svh flex flex-col lg:flex-row overflow-hidden bg-mv-black">
      {/* ===== LADO ESQUERDO: preto + halftone + logos + botão ===== */}
      <div className="w-full lg:w-1/2 bg-mv-black relative flex flex-col justify-between px-6 sm:px-12 lg:px-14 pt-6 pb-10 lg:py-8 min-h-[480px] sm:min-h-[560px] lg:min-h-svh z-10">
        {/* Halftone só na metade superior */}
        <div className="absolute inset-x-0 top-0 h-[48%] bg-halftone-top pointer-events-none opacity-95" />

        {/* Topo: mini logo + botão do menu mobile */}
        <div ref={menuRef} className="relative z-30 flex items-center justify-between">
          <a href="#inicio" className="inline-flex items-center gap-2.5" aria-label="MV Trainer Método Derrete">
            <LogoMini className="w-36 sm:w-44 h-auto text-white" />
          </a>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
            aria-controls="mobile-menu"
            className="lg:hidden bg-white text-mv-black w-11 h-11 rounded-lg shadow-md flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-mv-green"
          >
            <i className={`fa-solid ${menuAberto ? 'fa-xmark' : 'fa-bars'} text-lg`} />
          </button>

          {/* Menu mobile (sobreposto, não empurra o conteúdo) */}
          {menuAberto && (
            <div
              id="mobile-menu"
              className="lg:hidden absolute left-0 right-0 top-[calc(100%+12px)] bg-mv-dark border border-white/15 rounded-xl p-5 space-y-1"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuAberto(false)}
                  className="block text-base font-semibold text-white hover:text-mv-green active:text-mv-greenHover py-2.5 rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-mv-green"
                >
                  {l.mobile}
                </a>
              ))}
              <a
                href={whatsappLink(MENSAGENS.menu)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-mv-green text-mv-black font-bold py-3 rounded-lg uppercase text-sm tracking-[0.03em] hover:bg-mv-greenHover active:bg-mv-greenDark active:text-white transition-colors !mt-3 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <i className="fa-brands fa-whatsapp text-base" aria-hidden="true" /> Agendar aula
              </a>
            </div>
          )}
        </div>

        {/* Centro: logo + título + frase + ações, num bloco só */}
        <div className="relative z-20 my-auto py-8 lg:py-10 flex flex-col items-center lg:items-start text-center lg:text-left animate-fade-up">
          {/* No desktop, compensa a margem interna do SVG (o desenho começa em x=44 de 460) para alinhar com o texto */}
          <LogoGrande className="w-full max-w-[260px] sm:max-w-[380px] lg:max-w-[360px] xl:max-w-[420px] h-auto drop-shadow-2xl lg:-translate-x-[9.6%]" />

          <h1 className="mt-8 lg:mt-10 font-display font-bold uppercase text-white text-3xl sm:text-4xl xl:text-5xl leading-[1.05] max-w-[22ch] [text-wrap:balance]">
            Academia e treinamento funcional em Betim
          </h1>
          <p className="mt-4 text-gray-300 text-base sm:text-lg max-w-[34ch] [text-wrap:pretty]">
            Musculação, funcional, Funcional Soccer e HIIT no bairro São João.
          </p>

          {/* Ação principal (WhatsApp) no padrão verde + quadrado branco; horários como segunda opção */}
          <div className="mt-8 flex flex-wrap items-center justify-center lg:justify-start gap-x-7 gap-y-4">
            <a
              href={whatsappLink(MENSAGENS.menu)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-stretch shadow-2xl transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 motion-reduce:hover:translate-y-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mv-green"
            >
              <span className="bg-mv-green group-hover:bg-mv-greenHover text-mv-black font-display font-bold uppercase tracking-[0.03em] text-base px-7 py-3.5 flex items-center gap-2.5 transition-colors group-active:bg-mv-greenDark group-active:text-white">
                <i className="fa-brands fa-whatsapp text-lg" aria-hidden="true" />
                Agendar aula
              </span>
              <span className="bg-white text-mv-black px-4 py-3.5 flex items-center justify-center group-hover:bg-gray-100 transition-colors" aria-hidden="true">
                <i className="fa-solid fa-chevron-right text-sm" />
              </span>
            </a>
            <a
              href="#horarios"
              className="text-white font-semibold text-base underline decoration-mv-green decoration-2 underline-offset-[6px] hover:text-mv-green active:text-mv-greenHover transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mv-green"
            >
              Ver horários
            </a>
          </div>
        </div>

        {/* Círculo fino cruzando a divisória (desktop), no verde da marca */}
        <div className="hidden lg:block w-52 h-52 rounded-full border border-mv-green/50 absolute -bottom-10 -right-24 pointer-events-none z-20" />
      </div>

      {/* ===== LADO DIREITO: barra branca + verde + foto ===== */}
      <div className="w-full lg:w-1/2 flex flex-col relative min-h-[460px] sm:min-h-[600px] md:min-h-[640px] lg:min-h-svh">
        {/* Barra branca de navegação (desktop) */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center justify-between gap-3 bg-white text-mv-black px-7 xl:px-12 h-24 shrink-0 z-30">
          {LINKS.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm xl:text-[15px] font-semibold text-mv-black hover:text-mv-greenDark active:text-mv-green transition-colors whitespace-nowrap rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-mv-greenDark"
            >
              {l.label}
            </a>
          ))}
        </nav>

        {/* Área verde com círculos + foto */}
        <div className="flex-1 green-rings-bg relative flex flex-col justify-end items-center overflow-hidden pt-6 lg:pt-2">
          {/* Círculo verde-escuro atrás do ombro (camada abaixo da foto) */}
          <div className="w-48 h-48 sm:w-72 sm:h-72 rounded-full border-2 border-mv-greenDark/80 absolute top-[32%] right-[12%] pointer-events-none z-0" />

          {/* Foto do Vinicius (troque em /public/images/vinicius-capa.png) */}
          <div className="relative z-10 w-full h-full flex justify-center items-end mt-auto px-2 overflow-hidden">
            <img
              src={IMG_CAPA}
              // Sem a foto da capa, tenta a foto da seção "Sobre"; sem nenhuma, esconde
              onError={trocarAoFalhar(IMG_SOBRE)}
              alt="Marcos Vinícius - Fundador e Personal Trainer da MV Trainer Método Derrete"
              fetchpriority="high"
              className="w-auto max-w-[96%] sm:max-w-[490px] lg:max-w-[540px] h-[440px] sm:h-[580px] md:h-[620px] lg:h-[min(680px,calc(100svh_-_8rem))] lg:min-h-[480px] object-cover object-[center_14%] scale-105 origin-bottom vini-hero-shadow select-none"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
