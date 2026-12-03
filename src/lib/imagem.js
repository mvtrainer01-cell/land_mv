// Cria um onError para <img> que tenta as imagens reserva em ordem.
// Se todas falharem, esconde a imagem (sem ícone de imagem quebrada).
// Cada reserva é tentada uma única vez, então não existe loop de recarga.
export function trocarAoFalhar(...reservas) {
  return (e) => {
    const img = e.currentTarget
    const tentativa = Number(img.dataset.tentativa ?? 0)
    if (tentativa < reservas.length) {
      img.dataset.tentativa = String(tentativa + 1)
      img.src = reservas[tentativa]
    } else {
      img.style.visibility = 'hidden'
    }
  }
}
