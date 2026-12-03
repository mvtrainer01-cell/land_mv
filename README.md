# MV Trainer — Método Derrete

Site da academia MV Trainer (Betim - MG), feito em **React + Vite + Tailwind CSS**.

## Rodar

```bash
npm install     # só na primeira vez
npm run dev     # abre http://localhost:5391
npm run build   # gera a versão final em /dist (para publicar)
```

## Imagens

Coloque em `public/images/`:

| Arquivo | Onde aparece |
| --- | --- |
| `vinicius-capa.png` | Foto do topo (ideal: recortada, fundo transparente) |
| `vinicius-sobre.jpeg` | Seção "Sobre o Marcos Vinícius" (também é usada no topo se a capa faltar) |

## Onde editar

- `src/data/contato.js` — WhatsApp, Instagram, endereço, mensagens prontas, caminhos das imagens
- `src/data/horarios.js` — grade de horários e funcionamento
- `src/components/` — uma seção por arquivo (Hero, Beneficios, Modalidades, Horarios, Sobre, Localizacao, Footer)
- `referencia/site-estatico.html` — versão HTML original, só para comparação
