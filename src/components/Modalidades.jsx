import SectionHeader from './SectionHeader.jsx'

const MODALIDADES = [
  {
    id: 'funcional',
    icone: 'fa-fire',
    titulo: 'Treinamento Funcional',
    subtitulo: 'Método Derrete',
    texto: 'Um método exclusivo, criado para acelerar o emagrecimento, queimar gordura e transformar seu corpo através de treinos intensos e estratégicos. Resultados reais, evolução de verdade!',
    rodapeIcone: 'fa-calendar',
    rodape: 'Seg a Sex',
    selo: 'Carro-Chefe',
  },
  {
    id: 'musculacao',
    icone: 'fa-dumbbell',
    titulo: 'Musculação',
    subtitulo: 'Força & Hipertrofia',
    texto: 'Equipamentos completos e treinos personalizados para ganho de massa magra, definição muscular, fortalecimento articular e saúde.',
    rodapeIcone: 'fa-clock',
    rodape: 'Manhã e Tarde/Noite',
  },
  {
    id: 'soccer',
    icone: 'fa-futbol',
    titulo: 'Funcional Soccer',
    subtitulo: 'Performance no Campo',
    texto: 'Treinamento pensado para quem quer evoluir dentro de campo! Desenvolva sua potência, explosão, agilidade, velocidade, resistência e mudança de direção, aprimorando os movimentos e as capacidades físicas que fazem a diferença durante uma partida.',
    rodapeIcone: 'fa-calendar',
    rodape: 'Seg a Sex',
  },
  {
    id: 'hiit',
    icone: 'fa-stopwatch-20',
    titulo: 'HIIT de Sábado',
    subtitulo: 'Sessões de 30 Minutos',
    texto: 'Treino intervalado de alta intensidade para começar o fim de semana com energia máxima e queima calórica prolongada.',
    rodapeIcone: 'fa-calendar-check',
    rodape: 'Sábados (07h às 08h)',
  },
]

export default function Modalidades({ onVerHorarios }) {
  return (
    <section id="modalidades" className="py-20 sm:py-24 bg-mv-black relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Treine do seu jeito" titulo="Nossas" destaque="Modalidades">
          Estrutura completa no bairro São João em Betim para você perder peso, ganhar massa muscular ou elevar sua performance no futebol.
        </SectionHeader>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5 sm:gap-6">
          {MODALIDADES.map((m) => (
            <article
              key={m.id}
              className="group bg-mv-card rounded-2xl p-6 sm:p-7 border border-white/10 hover:border-mv-green transition-all duration-300 flex flex-col justify-between relative overflow-hidden"
            >
              {m.selo && (
                <div className="absolute top-0 right-0 bg-mv-green text-mv-black text-[10px] font-bold uppercase px-3 py-1 rounded-bl-xl">
                  {m.selo}
                </div>
              )}
              <div>
                <div className="w-14 h-14 rounded-2xl bg-mv-green/15 text-mv-green flex items-center justify-center text-2xl mb-6 group-hover:bg-mv-green group-hover:text-mv-black transition">
                  <i className={`fa-solid ${m.icone}`} />
                </div>
                <h3 className="font-display font-bold text-2xl uppercase text-white mb-3">{m.titulo}</h3>
                <p className="text-xs font-semibold text-mv-green uppercase tracking-wider mb-3">{m.subtitulo}</p>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{m.texto}</p>
              </div>
              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs text-gray-300">
                <span>
                  <i className={`fa-regular ${m.rodapeIcone} text-mv-green mr-1.5`} />
                  {m.rodape}
                </span>
                <a href="#horarios" onClick={() => onVerHorarios(m.id)} className="text-mv-green font-bold hover:underline">
                  Ver horários →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
