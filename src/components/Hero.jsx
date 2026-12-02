import { useEffect, useRef, useState } from 'react'
import { LogoGrande, LogoMini } from './Logo.jsx'
import { IMG_CAPA, IMG_SOBRE, MENSAGENS, whatsappLink } from '../data/contato.js'

const LINKS = [
  { href: '#inicio', label: 'Início', mobile: 'Início' },
  { href: '#sobre', label: 'Sobre', mobile: 'Sobre o Vini' },
  { href: '#modalidades', label: 'Modalidades', mobile: 'Modalidades' },
  { href: '#horarios', label: 'Horários', mobile: 'Horários' },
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
    <header id="inicio" className="relative min-h-screen flex flex-col lg:flex-row overflow-hidden bg-mv-black">
      {/* ===== LADO ESQUERDO: preto + halftone + logos + botão ===== */}
      <div className="w-full lg:w-1/2 bg-mv-black relative flex flex-col justify-between px-6 sm:px-12 lg:px-14 pt-6 pb-10 lg:py-8 min-h-[480px] sm:min-h-[560px] lg:min-h-screen z-10">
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
            className="lg:hidden bg-white text-mv-black w-11 h-11 rounded-lg shadow-md flex items-center justify-center"
          >
            <i className={`fa-solid ${menuAberto ? 'fa-xmark' : 'fa-bars'} text-lg`} />
          </button>

          {/* Menu mobile (sobreposto, não empurra o conteúdo) */}
          {menuAberto && (
            <div
              id="mobile-menu"
              className="lg:hidden absolute left-0 right-0 top-[calc(100%+12px)] bg-mv-dark border border-white/15 rounded-xl p-5 space-y-1 shadow-2xl"
            >
              {LINKS.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuAberto(false)}
                  className="block text-xs font-bold uppercase tracking-widest text-white hover:text-mv-green py-2.5"
                >
                  {l.mobile}
                </a>
              ))}
              <a
                href={whatsappLink(MENSAGENS.menu)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 bg-mv-green text-mv-black font-bold py-3 rounded-lg uppercase text-xs tracking-wider !mt-3"
              >
                <i className="fa-brands fa-whatsapp text-base" /> Agendar Aula
              </a>
            </div>
          )}
        </div>

        {/* Centro: logo gigante */}
        <div className="relative z-20 my-auto py-8 flex flex-col items-center justify-center animate-fade-up">
          <h1 className="sr-only">MV Trainer — Método Derrete: academia e treinamento funcional em Betim - MG</h1>
          <LogoGrande className="w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[420px] xl:max-w-[500px] h-auto drop-shadow-2xl" />
        </div>

        {/* Botão "Saiba mais" verde + quadrado branco com seta */}
        <div className="relative z-20 flex items-center justify-center lg:justify-start pb-2 lg:pl-4">
          <a href="#horarios" className="group inline-flex items-stretch shadow-2xl transition-transform hover:-translate-y-0.5">
            <span className="bg-mv-green group-hover:bg-mv-greenHover text-mv-black font-display font-bold uppercase tracking-wider text-sm sm:text-base px-8 py-3.5 flex items-center justify-center transition">
              Saiba mais
            </span>
            <span className="bg-white text-mv-black px-4 py-3.5 flex items-center justify-center font-bold group-hover:bg-gray-100 transition">
              <i className="fa-solid fa-chevron-right text-sm" />
            </span>
          </a>
        </div>

        {/* Círculo fino cruzando a divisória (desktop) */}
        <div className="hidden lg:block w-52 h-52 rounded-full border border-amber-500/70 absolute -bottom-10 -right-24 pointer-events-none z-20" />
      </div>

      {/* ===== LADO DIREITO: barra branca + verde + foto ===== */}
      <div className="w-full lg:w-1/2 flex flex-col relative min-h-[460px] sm:min-h-[600px] md:min-h-[640px] lg:min-h-screen">
        {/* Barra branca de navegação (desktop) */}
        <nav aria-label="Navegação principal" className="hidden lg:flex items-center justify-between bg-white text-mv-black px-10 xl:px-14 h-24 shrink-0 z-30">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} className="text-xs font-bold uppercase tracking-widest text-mv-black hover:text-mv-greenDark transition">
              {l.label}
            </a>
          ))}
          <a href="#horarios" aria-label="Buscar horários" className="text-mv-black hover:text-mv-greenDark transition text-sm">
            <i className="fa-solid fa-magnifying-glass" />
          </a>
        </nav>

        {/* Área verde com círculos + foto */}
        <div className="flex-1 green-rings-bg relative flex flex-col justify-end items-center overflow-hidden pt-6 lg:pt-2">
          {/* Linha + 4 pontos à direita */}
          <div className="hidden sm:flex flex-col items-center gap-3.5 absolute right-7 top-[46%] -translate-y-1/2 z-30">
            <div className="w-12 h-[2px] bg-mv-black translate-x-5" />
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="w-2.5 h-2.5 rounded-full bg-mv-black" />
            ))}
          </div>

          {/* Círculo verde-escuro sobre o ombro */}
          <div className="w-48 h-48 sm:w-72 sm:h-72 rounded-full border-2 border-mv-greenDark/80 absolute top-[32%] right-[12%] pointer-events-none z-20" />

          {/* Foto do Vinicius (troque em /public/images/vinicius-capa.png) */}
          <div className="relative z-10 w-full h-full flex justify-center items-end mt-auto px-2 overflow-hidden">
            <img
              src={IMG_CAPA}
              onError={(e) => {
                const img = e.currentTarget
                // 1ª falha: tenta a foto da seção "Sobre"; 2ª falha: esconde (sem ícone de imagem quebrada)
                if (img.dataset.fallback) {
                  img.style.visibility = 'hidden'
                } else {
                  img.dataset.fallback = '1'
                  img.src = IMG_SOBRE
                }
              }}
              alt="Vinicius - Fundador e Personal Trainer da MV Trainer Método Derrete"
              fetchpriority="high"
              className="w-auto max-w-[96%] sm:max-w-[490px] lg:max-w-[540px] h-[440px] sm:h-[580px] md:h-[620px] lg:h-[min(680px,calc(100vh_-_8rem))] lg:min-h-[480px] object-cover object-[center_14%] scale-105 origin-bottom vini-hero-shadow select-none"
            />
          </div>
        </div>
      </div>
    </header>
  )
}
