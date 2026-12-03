// Grade de horários — edite aqui para atualizar o site.

export const FILTROS = [
  { id: 'todos', label: 'Todos os Horários' },
  { id: 'funcional', label: 'Funcional' },
  { id: 'musculacao', label: 'Musculação' },
  { id: 'soccer', label: 'Funcional Soccer' },
  { id: 'hiit', label: 'HIIT (Sábado)' },
]

export const FUNCIONAL = {
  manha: ['06:00', '07:00', '08:00'],
  tarde: ['16:00', '17:00'],
  noite: [
    { dias: 'Terça e Quinta', hora: '18:00' },
    { dias: 'Segunda, Quarta e Sexta', hora: '19:00' },
    { dias: 'Todos os dias (Seg a Sex)', hora: '20:00', destaque: true },
  ],
}

export const MUSCULACAO = [
  { turno: 'Turno da Manhã', dias: 'Segunda a Sexta-feira', faixa: '06:00 às 11:00' },
  { turno: 'Turno Tarde / Noite', dias: 'Segunda a Sexta-feira', faixa: '15:00 às 21:00' },
]

export const SOCCER = [
  { periodo: 'Manhã (Seg a Sex)', descricao: 'Turma Matinal', hora: '09:00' },
  { periodo: 'Tarde (Seg a Sex)', descricao: 'Todos os dias', hora: '15:00' },
  { periodo: 'Noite', descricao: 'Segunda, Quarta e Sexta', hora: '18:00' },
  { periodo: 'Noite', descricao: 'Terça e Quinta', hora: '19:00' },
]

export const HIIT = [
  { turma: '1ª Turma de Sábado', faixa: '07:00 às 07:30' },
  { turma: '2ª Turma de Sábado', faixa: '07:30 às 08:00' },
]

export const FUNCIONAMENTO = {
  semana: '06:00–11:00 | 15:00–21:00',
  sabado: '07:30–09:30',
  sabadoObs: '(HIIT às 07:00)',
}
