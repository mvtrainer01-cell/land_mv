import SectionHeader from './SectionHeader.jsx'
import {
  ENDERECO_LINHA_1,
  ENDERECO_LINHA_2,
  INSTAGRAM_URL,
  INSTAGRAM_USUARIO,
  MAPA_EMBED_URL,
  MENSAGENS,
  WHATSAPP_EXIBICAO,
  whatsappLink,
} from '../data/contato.js'

function ItemContato({ icone, marca, titulo, children }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-mv-green/15 text-mv-green flex items-center justify-center text-lg shrink-0">
        <i className={`${marca ? 'fa-brands' : 'fa-solid'} ${icone}`} />
      </div>
      <div className="min-w-0">
        <h3 className="font-display font-bold text-lg uppercase text-white">{titulo}</h3>
        {children}
      </div>
    </div>
  )
}

export default function Localizacao() {
  return (
    <section id="localizacao" className="py-20 sm:py-24 bg-mv-dark border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader tag="Venha nos visitar" titulo="Onde" destaque="Estamos" className="mb-14">
          Fácil acesso no bairro São João em Betim. Venha fazer uma aula experimental ou faça check-in pelo seu TotalPass ou Wellhub!
        </SectionHeader>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">
          {/* Informações */}
          <div className="lg:col-span-5 bg-mv-black rounded-2xl p-6 sm:p-8 border border-white/10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <ItemContato icone="fa-location-dot" titulo="Endereço">
                <p className="text-gray-300 text-sm mt-1 leading-relaxed">
                  {ENDERECO_LINHA_1}
                  <br />
                  {ENDERECO_LINHA_2}
                </p>
              </ItemContato>

              <ItemContato icone="fa-whatsapp" marca titulo="WhatsApp & Telefone">
                <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="text-mv-green hover:underline font-bold text-base mt-1 block">
                  {WHATSAPP_EXIBICAO}
                </a>
                <p className="text-xs text-gray-400 mt-0.5">Clique para agendar sua aula experimental</p>
              </ItemContato>

              <ItemContato icone="fa-instagram" marca titulo="Instagram">
                <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" className="text-gray-200 hover:text-mv-green font-semibold text-sm mt-1 block transition">
                  @{INSTAGRAM_USUARIO}
                </a>
                <p className="text-xs text-gray-400 mt-0.5">Acompanhe treinos diários e resultados dos alunos</p>
              </ItemContato>

              <ItemContato icone="fa-check-circle" titulo="Convênios TotalPass e Wellhub">
                <p className="text-gray-300 text-sm mt-1">
                  Aceitamos <strong className="text-mv-green">TotalPass</strong> a partir do plano <strong className="text-white">TP 1+</strong> e
                  também <strong className="text-mv-green">Wellhub</strong>.
                </p>
              </ItemContato>
            </div>

            <a
              href={whatsappLink(MENSAGENS.visita)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 bg-mv-green hover:bg-mv-greenHover text-mv-black font-display font-bold uppercase tracking-wider text-sm sm:text-base px-4 py-4 rounded-xl transition text-center"
            >
              <i className="fa-brands fa-whatsapp text-lg" />
              Agendar aula experimental
            </a>
          </div>

          {/* Mapa */}
          <div className="lg:col-span-7 bg-mv-black rounded-2xl overflow-hidden border border-white/10 min-h-[320px] sm:min-h-[380px] relative">
            <iframe
              title="Localização MV Trainer - R. Cachopa, 1099, São João, Betim - MG"
              src={MAPA_EMBED_URL}
              className="absolute inset-0 w-full h-full border-0 grayscale contrast-125 opacity-90 hover:grayscale-0 hover:opacity-100 transition duration-500"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
