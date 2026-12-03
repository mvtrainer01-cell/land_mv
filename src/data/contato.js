// Dados de contato centralizados — altere aqui e o site inteiro atualiza.

export const WHATSAPP_NUMERO = '5531997928624'
export const WHATSAPP_EXIBICAO = '(31) 99792-8624'
export const INSTAGRAM_USUARIO = 'mvtrainer01'
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_USUARIO}`

export const ENDERECO_LINHA_1 = 'R. Cachopa, 1099 – São João'
export const ENDERECO_LINHA_2 = 'Betim - MG, CEP 32655-626'
export const ENDERECO_CURTO = 'R. Cachopa, 1099 – São João, Betim - MG'

export const MAPA_EMBED_URL =
  'https://maps.google.com/maps?q=R.%20Cachopa,%201099%20-%20S%C3%A3o%20Jo%C3%A3o,%20Betim%20-%20MG,%2032655-626&t=&z=16&ie=UTF8&iwloc=&output=embed'

/** Monta o link do WhatsApp com uma mensagem pronta (opcional). */
export function whatsappLink(mensagem) {
  const base = `https://wa.me/${WHATSAPP_NUMERO}`
  return mensagem ? `${base}?text=${encodeURIComponent(mensagem)}` : base
}

export const MENSAGENS = {
  menu: 'Olá Marcos Vinícius! Vim pelo site e quero conhecer a MV Trainer!',
  musculacao: 'Olá Marcos Vinícius! Tenho interesse na Musculação da MV Trainer!',
  hiit: 'Olá Marcos Vinícius! Quero participar do HIIT de sábado na MV Trainer!',
  sobre: 'Olá Marcos Vinícius! Gostaria de conversar sobre os treinos na MV Trainer!',
  visita: 'Olá! Quero agendar uma visita na MV Trainer em Betim!',
  flutuante: 'Olá Marcos Vinícius! Vim pelo site da MV Trainer e quero agendar um treino!',
}

// Imagens (coloque os arquivos em /public/images)
export const IMG_CAPA = '/images/vinicius-capa.png'
export const IMG_SOBRE = '/images/vinicius-sobre.jpeg'
export const IMG_PLACEHOLDER =
  'https://placehold.co/600x700/161616/24C844?text=Marcos+Vin%C3%ADcius+%7C+Educa%C3%A7%C3%A3o+F%C3%ADsica'
