// Provas de resultado (antes e depois) que aparecem no carrossel da seção "Resultados".
//
// Para adicionar uma nova:
//   1. Coloque as fotos em /public/images/resultados/ (ex.: aluno-03-antes.jpg e aluno-03-depois.jpg)
//   2. Copie um bloco { ... } abaixo, cole no fim da lista e troque os dados.
//      - depoimento: cada texto entre aspas vira um parágrafo
//      - detalhe: opcional (ex.: 'Eliminou 10 kg'); apague a linha se não tiver
// O carrossel se ajusta sozinho à quantidade.

export const RESULTADOS = [
  {
    nome: 'Aluna MV Trainer',
    antes: '/images/resultados/aluna-01-antes.jpg',
    depois: '/images/resultados/aluna-01-depois.jpg',
    depoimento: [
      'Minha experiência na academia tem sido muito positiva! Tenho percebido uma evolução significativa nos meus resultados, tanto no desempenho quanto na disposição e no condicionamento físico. Os treinos são bem orientados e têm contribuído diretamente para essa evolução. Além disso, o espaço é muito agradável, organizado e acolhedor, proporcionando conforto e motivação para treinar. Estou muito satisfeita com os resultados e com toda a experiência. Parabéns à equipe pelo excelente trabalho!',
    ],
  },
  {
    nome: 'Aluna MV Trainer',
    detalhe: 'Eliminou 18,5 kg',
    antes: '/images/resultados/aluna-02-antes.jpg',
    depois: '/images/resultados/aluna-02-depois.jpg',
    depoimento: [
      'Nunca fui uma pessoa que gostava de academia, sempre tive dificuldade de me adaptar e criar uma rotina de treinos, mas, quando conheci a MV Trainer, tudo mudou: encontrei um ambiente acolhedor, profissionais atenciosos e uma equipe que me fez sentir à vontade desde o início.',
      'Durante esse processo, perdi 18,5 kg, mas minha evolução vai muito além da perda de peso: ganhei autoestima, disposição, saúde, confiança e qualidade de vida. O que antes era uma obrigação passou a ser um momento prazeroso do meu dia. Hoje consigo perceber o quanto a atividade física me faz bem, tanto para o corpo quanto para a mente.',
      'Tenho muito orgulho da minha evolução e de ter conseguido transformar algo que antes não gostava em um hábito que me faz tão bem. Sou imensamente grata a toda a equipe da MV Trainer pelo acolhimento, pela paciência, pelo incentivo e por cada ensinamento ao longo dessa caminhada.',
      'Obrigada por fazerem parte da minha transformação e por me mostrarem que cuidar de mim pode ser leve e prazeroso. Vocês fizeram toda a diferença nesse processo!',
    ],
  },
  {
    nome: 'Aluna MV Trainer',
    detalhe: 'Eliminou 16 kg',
    antes: '/images/resultados/aluna-03-antes.jpg',
    depois: '/images/resultados/aluna-03-depois.jpg',
    depoimento: [
      'O treinamento na MV mudou a minha vida, eliminei 16 kg. Muito feliz com o resultado!',
    ],
  },
  // Aguardando as fotos aluna-04-antes.jpg e aluna-04-depois.jpg em /public/images/resultados/.
  // Quando estiverem lá, é só tirar os "//" do bloco abaixo.
  // {
  //   nome: 'Aluna MV Trainer',
  //   detalhe: 'Eliminou 35 kg',
  //   antes: '/images/resultados/aluna-04-antes.jpg',
  //   depois: '/images/resultados/aluna-04-depois.jpg',
  //   depoimento: [
  //     'Comecei a treinar na MV Trainer sem gostar muito de academia, mas hoje ela faz parte da minha rotina! Encontrei treinos completos e variados, com musculação e funcional, em um ambiente seguro, profissional, acolhedor e familiar.',
  //     'Além de cuidar da saúde e conquistar qualidade de vida, construí amizades especiais. Afinal, na MV, o treino vem acompanhado de boas conexões!',
  //     'E quanto à minha evolução, não há palavras no mundo que possam expressar minha gratidão! Valeu por todo suporte, MV Trainer 💪🏻',
  //   ],
  // },
]
