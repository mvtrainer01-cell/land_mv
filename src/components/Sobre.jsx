import { IMG_PLACEHOLDER, IMG_SOBRE, MENSAGENS, whatsappLink } from '../data/contato.js'

const PILARES = [
  {
    icone: 'fa-certificate',
    titulo: 'Formado em Educação Física',
    texto: 'Base científica para prescrição segura de treinos de força e emagrecimento.',
  },
  {
    icone: 'fa-users',
    titulo: 'Atendimento Próximo',
    texto: 'Correção de postura, incentivo diário e foco total nos seus objetivos.',
  },
]

export default function Sobre() {
  return (
    <section id="sobre" className="py-20 sm:py-24 bg-mv-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-12 items-center">
          {/* Foto com moldura verde */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md">
              <div className="absolute -inset-3 bg-mv-green rounded-3xl rotate-2 opacity-90" />
              <div className="relative bg-mv-dark rounded-3xl overflow-hidden border-2 border-mv-black shadow-2xl">
                <img
                  src={IMG_SOBRE}
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = IMG_PLACEHOLDER
                  }}
                  alt="Vinicius - Fundador e Personal Trainer da MV Trainer"
                  loading="lazy"
                  className="w-full h-[380px] sm:h-[460px] object-cover object-top"
                />
                <div className="bg-mv-black/95 backdrop-blur-md p-5 border-t border-white/10">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold uppercase tracking-wider text-mv-green">Fundador &amp; Treinador</span>
                      <h4 className="font-display font-bold text-xl text-white uppercase">Vinicius (Vini)</h4>
                    </div>
                    <span className="bg-mv-green text-mv-black text-xs font-bold px-3 py-1.5 rounded-lg">Educação Física</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Texto */}
          <div className="lg:col-span-7">
            <span className="text-mv-green font-bold text-xs uppercase tracking-[0.2em] block mb-3">Quem está por trás do método</span>
            <h2 className="font-display font-bold text-3xl sm:text-5xl uppercase tracking-tight text-white mb-6 leading-tight">
              Treinamento sério com quem entende de <span className="text-mv-green">resultado</span>
            </h2>

            <div className="space-y-4 text-gray-300 text-base leading-relaxed mb-8">
              <p>
                A <strong className="text-white">MV Trainer</strong> nasceu no bairro São João, em Betim (MG), com o propósito de oferecer um ambiente
                acolhedor, motivador e focado em transformação real — longe daquela academia impessoal onde você treina sem orientação.
              </p>
              <p>
                À frente da academia está o <strong className="text-white">Vinicius (Vini)</strong>, profissional{' '}
                <strong className="text-mv-green">formado em Educação Física</strong> e idealizador do <strong className="text-white">Método Derrete</strong>.
                Com conhecimento técnico aliado à prática intensa, ele acompanha de perto cada aluno, ajustando exercícios, cargas e ritmo para garantir
                evolução constante com segurança.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {PILARES.map((p) => (
                <div key={p.titulo} className="bg-mv-card p-4 rounded-xl border border-white/10 flex items-start gap-3">
                  <i className={`fa-solid ${p.icone} text-mv-green text-xl mt-0.5`} />
                  <div>
                    <h4 className="font-bold text-white text-sm">{p.titulo}</h4>
                    <p className="text-xs text-gray-400 mt-1">{p.texto}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={whatsappLink(MENSAGENS.sobre)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto justify-center inline-flex items-center gap-3 bg-mv-green hover:bg-mv-greenHover text-mv-black font-display font-bold uppercase tracking-wider px-6 sm:px-8 py-4 rounded-xl shadow-lg shadow-mv-green/20 transition"
            >
              <i className="fa-brands fa-whatsapp text-xl" />
              Falar direto com o Vini
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
