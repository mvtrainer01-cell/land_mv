import { useCallback, useEffect, useRef, useState } from 'react'
import SectionHeader from './SectionHeader.jsx'
import { RESULTADOS } from '../data/resultados.js'

// Quem pediu "reduzir movimento" no sistema troca a rolagem animada por um salto direto
const comportamentoRolagem = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'

function Foto({ src, rotulo, destaque, alt }) {
  return (
    // Altura fixa + object-contain: mostra o corpo inteiro, seja qual for a proporção da foto.
    // A própria foto, desfocada, preenche as laterais.
    <figure className="relative flex-1 min-w-0 h-[340px] sm:h-[460px] md:h-[520px] rounded-2xl overflow-hidden bg-mv-dark border border-white/10">
      <img src={src} alt="" aria-hidden="true" loading="lazy" draggable="false" className="absolute inset-0 w-full h-full object-cover scale-110 blur-xl opacity-40 select-none" />
      <img src={src} alt={alt} loading="lazy" draggable="false" className="relative w-full h-full object-contain select-none" />
      <figcaption
        className={`absolute top-3 left-3 font-display font-bold uppercase tracking-wider text-xs sm:text-sm px-3 py-1 rounded-lg ${
          destaque ? 'bg-mv-green text-mv-black' : 'bg-mv-black/80 text-white backdrop-blur-sm'
        }`}
      >
        {rotulo}
      </figcaption>
    </figure>
  )
}

function Slide({ resultado, indice, total }) {
  return (
    <article
      className="snap-center shrink-0 w-full px-1 sm:px-2"
      role="group"
      aria-roledescription="slide"
      aria-label={`${indice + 1} de ${total}`}
    >
      <div className="mx-auto max-w-2xl h-full flex flex-col bg-mv-card rounded-3xl border border-white/10 p-4 sm:p-6 lg:p-8">
        {/* Antes e depois lado a lado */}
        <div className="flex gap-3 sm:gap-4">
          <Foto src={resultado.antes} rotulo="Antes" alt={`${resultado.nome} - antes`} />
          <div className="flex items-center shrink-0" aria-hidden="true">
            <span className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-mv-green text-mv-black flex items-center justify-center">
              <i className="fa-solid fa-arrow-right text-xs sm:text-sm" />
            </span>
          </div>
          <Foto src={resultado.depois} rotulo="Depois" destaque alt={`${resultado.nome} - depois`} />
        </div>

        {/* Depoimento */}
        <blockquote className="mt-6 sm:mt-8 relative flex-1 flex flex-col">
          <i className="fa-solid fa-quote-left text-mv-green text-2xl sm:text-3xl mb-3 block" aria-hidden="true" />
          <div className="space-y-3 flex-1">
            {resultado.depoimento.map((paragrafo) => (
              <p key={paragrafo} className="text-gray-300 text-sm sm:text-base leading-relaxed">
                {paragrafo}
              </p>
            ))}
          </div>
          <footer className="mt-5 pt-5 border-t border-white/10">
            <cite className="not-italic font-display font-bold text-lg uppercase text-white block">{resultado.nome}</cite>
            {resultado.detalhe && <span className="text-xs text-mv-green font-semibold">{resultado.detalhe}</span>}
          </footer>
        </blockquote>
      </div>
    </article>
  )
}

const SETA = {
  anterior: { rotulo: 'Resultado anterior', icone: 'fa-chevron-left' },
  proximo: { rotulo: 'Próximo resultado', icone: 'fa-chevron-right' },
}

function BotaoSeta({ direcao, onClick, className }) {
  const { rotulo, icone } = SETA[direcao]
  return (
    <button type="button" onClick={onClick} aria-label={rotulo} className={`rounded-full items-center justify-center transition ${className}`}>
      <i className={`fa-solid ${icone}`} />
    </button>
  )
}

export default function Resultados() {
  const trilhoRef = useRef(null)
  const [atual, setAtual] = useState(0)
  const total = RESULTADOS.length
  const varios = total > 1

  // Atualiza o slide atual conforme o usuário arrasta/rola
  useEffect(() => {
    const el = trilhoRef.current
    if (!el) return
    let quadro = 0
    const aoRolar = () => {
      cancelAnimationFrame(quadro)
      quadro = requestAnimationFrame(() => setAtual(Math.round(el.scrollLeft / el.clientWidth)))
    }
    el.addEventListener('scroll', aoRolar, { passive: true })
    return () => {
      el.removeEventListener('scroll', aoRolar)
      cancelAnimationFrame(quadro)
    }
  }, [])

  const irPara = useCallback(
    (i) => {
      const el = trilhoRef.current
      if (!el) return
      const destino = (i + total) % total // dá a volta no fim/início
      el.scrollTo({ left: destino * el.clientWidth, behavior: comportamentoRolagem() })
    },
    [total]
  )

  const anterior = () => irPara(atual - 1)
  const proximo = () => irPara(atual + 1)

  const aoTeclar = (e) => {
    const acao = { ArrowLeft: anterior, ArrowRight: proximo }[e.key]
    if (!acao) return
    e.preventDefault() // impede a rolagem nativa de competir com a do carrossel
    acao()
  }

  if (total === 0) return null

  return (
    <section id="resultados" className="py-20 sm:py-24 bg-mv-dark border-y border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Prova de resultado" titulo="Resultados" destaque="Reais" className="mb-12">
          Transformações de quem treina com a gente. Veja o antes e depois e o que nossos alunos falam da experiência na MV Trainer.
        </SectionHeader>

        <div className="relative" role="region" aria-roledescription="carrossel" aria-label="Resultados dos alunos">
          {/* Trilho com rolagem horizontal (arrasta no celular) */}
          <div
            ref={trilhoRef}
            tabIndex={varios ? 0 : -1}
            onKeyDown={varios ? aoTeclar : undefined}
            className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth motion-reduce:scroll-auto no-scrollbar focus:outline-none focus-visible:ring-2 focus-visible:ring-mv-green rounded-3xl"
          >
            {RESULTADOS.map((resultado, i) => (
              <Slide key={resultado.antes} resultado={resultado} indice={i} total={total} />
            ))}
          </div>

          {/* Setas laterais (tablet/desktop) */}
          {varios && (
            <>
              <BotaoSeta
                direcao="anterior"
                onClick={anterior}
                className="hidden md:flex absolute left-0 lg:left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-mv-green hover:bg-mv-greenHover text-mv-black shadow-xl"
              />
              <BotaoSeta
                direcao="proximo"
                onClick={proximo}
                className="hidden md:flex absolute right-0 lg:right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-mv-green hover:bg-mv-greenHover text-mv-black shadow-xl"
              />
            </>
          )}
        </div>

        {/* Pontinhos (todas as telas) + setas (só celular) */}
        {varios && (
          <div className="mt-8 flex items-center justify-center gap-4">
            <BotaoSeta direcao="anterior" onClick={anterior} className="md:hidden flex w-10 h-10 bg-mv-card border border-white/10 text-white text-sm" />
            <div className="flex items-center gap-2">
              {RESULTADOS.map((resultado, i) => (
                <button
                  key={resultado.antes}
                  type="button"
                  onClick={() => irPara(i)}
                  aria-label={`Ir para o resultado ${i + 1}`}
                  aria-current={i === atual ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all ${i === atual ? 'w-8 bg-mv-green' : 'w-2.5 bg-white/25 hover:bg-white/50'}`}
                />
              ))}
            </div>
            <BotaoSeta direcao="proximo" onClick={proximo} className="md:hidden flex w-10 h-10 bg-mv-card border border-white/10 text-white text-sm" />
          </div>
        )}
      </div>
    </section>
  )
}
