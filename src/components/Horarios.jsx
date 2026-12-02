import SectionHeader from './SectionHeader.jsx'
import { ENDERECO_CURTO, MENSAGENS, whatsappLink } from '../data/contato.js'
import { FILTROS, FUNCIONAL, FUNCIONAMENTO, HIIT, MUSCULACAO, SOCCER } from '../data/horarios.js'

const BADGE = 'bg-mv-green/15 text-mv-green border border-mv-green/30 font-display font-bold whitespace-nowrap'

function CardHorario({ categoria, visivel, className = '', children }) {
  if (!visivel) return null
  return (
    <div className={`bg-mv-black rounded-2xl p-5 sm:p-8 border border-white/10 shadow-xl ${className}`} data-category={categoria}>
      {children}
    </div>
  )
}

function CabecalhoCard({ icone, titulo, subtitulo, selo, seloDestaque }) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-white/10">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-mv-green text-mv-black flex items-center justify-center font-bold shrink-0">
          <i className={`fa-solid ${icone}`} />
        </span>
        <div>
          <h3 className="font-display font-bold text-xl sm:text-2xl uppercase text-white">{titulo}</h3>
          <p className="text-xs text-mv-green font-semibold">{subtitulo}</p>
        </div>
      </div>
      <span
        className={`text-xs px-3 py-1 rounded-full ${seloDestaque ? 'bg-mv-green/20 text-mv-green font-bold' : 'bg-white/10 text-gray-300 font-medium'}`}
      >
        {selo}
      </span>
    </div>
  )
}

function CtaCard({ texto, href, label }) {
  return (
    <div className="mt-6 bg-mv-card/60 p-4 rounded-xl border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4">
      <p className="text-xs text-gray-400">{texto}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="shrink-0 w-full sm:w-auto text-center bg-mv-green hover:bg-mv-greenHover text-mv-black font-bold text-xs uppercase px-4 py-2.5 rounded-lg transition"
      >
        {label}
      </a>
    </div>
  )
}

export default function Horarios({ filtro, onFiltrar }) {
  const mostra = (cat) => filtro === 'todos' || filtro === cat

  return (
    <section id="horarios" className="py-20 sm:py-24 bg-mv-dark border-y border-white/10 scroll-mt-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Organize sua rotina" titulo="Grade de" destaque="Horários" className="mb-12">
          Escolha a modalidade abaixo para visualizar as turmas disponíveis durante a semana e aos sábados.
        </SectionHeader>

        {/* Filtros */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-2.5 mb-10 sm:mb-12" role="tablist" aria-label="Filtrar por modalidade">
          {FILTROS.map((f) => {
            const ativo = filtro === f.id
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={ativo}
                onClick={() => onFiltrar(f.id)}
                className={`font-bold text-xs sm:text-sm uppercase tracking-wider px-4 sm:px-5 py-3 rounded-xl transition cursor-pointer ${
                  ativo ? 'bg-mv-green text-mv-black' : 'bg-mv-card text-gray-300 hover:text-white border border-white/10'
                }`}
              >
                {f.label}
              </button>
            )
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
          {/* FUNCIONAL */}
          <CardHorario categoria="funcional" visivel={mostra('funcional')}>
            <CabecalhoCard icone="fa-fire" titulo="Funcional" subtitulo="Método Derrete • Segunda a Sexta" selo="Turmas Diárias" />
            <div className="space-y-4">
              <div className="bg-mv-card p-4 rounded-xl border border-white/5">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                  <i className="fa-regular fa-sun text-mv-green mr-1.5" /> Período da Manhã (Seg a Sex)
                </span>
                <div className="flex flex-wrap gap-2">
                  {FUNCIONAL.manha.map((h) => (
                    <span key={h} className={`${BADGE} text-base px-4 py-1.5 rounded-lg`}>{h}</span>
                  ))}
                </div>
              </div>

              <div className="bg-mv-card p-4 rounded-xl border border-white/5">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-2">
                  <i className="fa-solid fa-cloud-sun text-mv-green mr-1.5" /> Período da Tarde (Seg a Sex)
                </span>
                <div className="flex flex-wrap gap-2">
                  {FUNCIONAL.tarde.map((h) => (
                    <span key={h} className={`${BADGE} text-base px-4 py-1.5 rounded-lg`}>{h}</span>
                  ))}
                </div>
              </div>

              <div className="bg-mv-card p-4 rounded-xl border border-white/5">
                <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-3">
                  <i className="fa-regular fa-moon text-mv-green mr-1.5" /> Período da Noite
                </span>
                <div className="space-y-2.5 text-sm">
                  {FUNCIONAL.noite.map((n) => (
                    <div
                      key={n.hora}
                      className={`flex items-center justify-between gap-3 bg-mv-black/60 px-3.5 py-2.5 rounded-lg border ${n.destaque ? 'border-mv-green/30' : 'border-white/5'}`}
                    >
                      <span className={n.destaque ? 'text-white font-semibold' : 'text-gray-300 font-medium'}>{n.dias}</span>
                      <span className="font-display font-bold text-mv-green text-base">{n.hora}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardHorario>

          {/* MUSCULAÇÃO */}
          <CardHorario categoria="musculacao" visivel={mostra('musculacao')} className="flex flex-col justify-between">
            <div>
              <CabecalhoCard icone="fa-dumbbell" titulo="Musculação" subtitulo="Acesso Livre nos Turnos" selo="Seg a Sex" />
              <div className="space-y-4">
                {MUSCULACAO.map((m) => (
                  <div key={m.turno} className="bg-mv-card p-4 sm:p-5 rounded-xl border border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block mb-1">{m.turno}</span>
                      <p className="text-sm text-gray-300">{m.dias}</p>
                    </div>
                    <div className={`${BADGE} text-base sm:text-xl px-3 sm:px-4 py-2 rounded-xl`}>{m.faixa}</div>
                  </div>
                ))}
              </div>
            </div>
            <CtaCard
              texto="Treino acompanhado pelo Prof. Vinicius para evoluir com segurança."
              href={whatsappLink(MENSAGENS.musculacao)}
              label="Agendar"
            />
          </CardHorario>

          {/* FUNCIONAL SOCCER */}
          <CardHorario categoria="soccer" visivel={mostra('soccer')}>
            <CabecalhoCard icone="fa-futbol" titulo="Funcional Soccer" subtitulo="Condicionamento Específico" selo="Seg a Sex" />
            <div className="space-y-3">
              {SOCCER.map((s) => (
                <div key={s.hora} className="bg-mv-card p-4 rounded-xl border border-white/5 flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-gray-400 block">{s.periodo}</span>
                    <span className="text-sm text-white font-medium">{s.descricao}</span>
                  </div>
                  <span className={`${BADGE} text-base sm:text-lg px-4 py-1.5 rounded-lg`}>{s.hora}</span>
                </div>
              ))}
            </div>
          </CardHorario>

          {/* HIIT */}
          <CardHorario categoria="hiit" visivel={mostra('hiit')} className="flex flex-col justify-between">
            <div>
              <CabecalhoCard icone="fa-stopwatch-20" titulo="HIIT Especial" subtitulo="Treino Rápido de 30 Minutos" selo="Sábados" seloDestaque />
              <div className="space-y-4">
                {HIIT.map((h) => (
                  <div key={h.turma} className="bg-mv-card p-4 sm:p-5 rounded-xl border border-white/5 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-mv-green block mb-1">{h.turma}</span>
                      <p className="text-sm text-gray-300">Alta intensidade • 30 min</p>
                    </div>
                    <span className={`${BADGE} text-base sm:text-lg px-3 sm:px-4 py-2 rounded-xl`}>{h.faixa}</span>
                  </div>
                ))}
              </div>
            </div>
            <CtaCard texto="Garanta sua vaga nas turmas de sábado pelo WhatsApp." href={whatsappLink(MENSAGENS.hiit)} label="Reservar Vaga" />
          </CardHorario>
        </div>

        {/* Horário geral de funcionamento */}
        <div className="bg-mv-black rounded-2xl p-5 sm:p-8 border border-white/10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-xl uppercase text-white flex items-center gap-2">
                <i className="fa-regular fa-building text-mv-green" />
                Horário Geral de Funcionamento
              </h3>
              <p className="text-xs text-gray-400 mt-1">{ENDERECO_CURTO}</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4 flex-1 lg:max-w-3xl">
              <div className="bg-mv-card px-4 py-3 rounded-xl border border-white/5">
                <span className="text-xs text-gray-400 block">Segunda a Sexta</span>
                <span className="font-display font-bold text-white text-base whitespace-nowrap">{FUNCIONAMENTO.semana}</span>
              </div>
              <div className="bg-mv-card px-4 py-3 rounded-xl border border-white/5">
                <span className="text-xs text-gray-400 block">Sábado</span>
                <span className="font-display font-bold text-mv-green text-base">
                  {FUNCIONAMENTO.sabado}{' '}
                  <span className="text-[11px] text-gray-400 font-sans font-normal">{FUNCIONAMENTO.sabadoObs}</span>
                </span>
              </div>
              <div className="bg-mv-card px-4 py-3 rounded-xl border border-white/5">
                <span className="text-xs text-gray-400 block">Domingo</span>
                <span className="font-display font-bold text-red-400 text-base">Fechado</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
