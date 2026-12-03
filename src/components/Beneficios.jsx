const ITENS = [
  {
    icone: 'fa-id-card-clip',
    tag: 'Benefício Corporativo',
    titulo: 'Aceitamos TotalPass e Wellhub',
    texto: (
      <>
        TotalPass a partir do plano <strong className="text-white">TP 1+</strong>. Também atendemos <strong className="text-white">Wellhub</strong>.
      </>
    ),
    destaque: true,
  },
  {
    icone: 'fa-bolt',
    tag: 'Alta Queima Calórica',
    titulo: 'Método Derrete Exclusivo',
    texto: 'Treinos dinâmicos focados em emagrecimento e resistência',
  },
  {
    icone: 'fa-graduation-cap',
    tag: 'Supervisão Qualificada',
    titulo: 'Acompanhamento Profissional',
    texto: 'Orientação técnica de perto com profissional formado',
    extra: 'md:col-span-2 lg:col-span-1',
  },
]

export default function Beneficios() {
  return (
    <section aria-labelledby="beneficios-titulo" className="bg-mv-dark border-y border-white/10 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 id="beneficios-titulo" className="sr-only">Benefícios</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 items-stretch">
          {ITENS.map((item) => (
            <div
              key={item.titulo}
              className={`flex items-center gap-4 bg-mv-card p-5 rounded-2xl border ${item.destaque ? 'border-mv-green/30' : 'border-white/10'} ${item.extra ?? ''}`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl shrink-0 ${
                  item.destaque ? 'bg-mv-green text-mv-black font-bold' : 'bg-white/10 text-mv-green'
                }`}
              >
                <i className={`fa-solid ${item.icone}`} />
              </div>
              <div>
                <span className={`text-[11px] font-bold uppercase tracking-wider ${item.destaque ? 'text-mv-green' : 'text-gray-400'}`}>
                  {item.tag}
                </span>
                <h3 className="font-display font-bold text-lg text-white">{item.titulo}</h3>
                <p className="text-xs text-gray-400">{item.texto}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
