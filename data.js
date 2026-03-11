const APOLLO = {
  name: "Apollo Borges",
  title: "Arena FIDE Master",
  age: 17,
  nationality: "Enxadrista Brasileiro",

  bio: [
    "Sou Apollo, tenho 17 anos, sou Mestre FIDE Arena, e possuo profunda dedicação ao estudo e à prática do xadrez, tanto em ambientes online quanto presenciais. Sou registrado nas federações FIDE, CBX e FPBX. Além do xadrez, também tenho grande interesse por programação e por jogos em geral, áreas que complementam minha forma de pensar e aprender.",
    "Compreendo o xadrez como uma atividade que transcende o simples ato de mover peças. Cada indivíduo atribui ao jogo um significado próprio — seja arte, disciplina, estilo de vida, passatempo ou profissão. Essa diversidade torna o processo de aprendizagem singular, especialmente em um jogo no qual não há espaço para a sorte, apenas para a qualidade das decisões tomadas.",
    "Acredito que a verdadeira força de um enxadrista não se mede apenas pelo número de vitórias, mas pela capacidade de persistir após as derrotas, mantendo-se disposto a evoluir e a aprender continuamente com cada experiência."
  ],

  dream: "Quem sabe um dia… Mestre Nacional?",

  press: {
    quote: "Comecei a jogar xadrez na pandemia, inspirado pela série 'O Gambito da Rainha'. Aprendi a jogar online e, ao descobrir essa iniciativa no IFPB, fiquei motivado a competir. Estudei o ano todo e terminei o campeonato invicto.",
    source: "IFPB — Jogos Intercampi de Basquete e Xadrez, João Pessoa 2024",
    link: "https://www.ifpb.edu.br/materias/jogos-intercampi-de-basquete-e-xadrez-agitaram-o-campus-joao-pessoa"
  },

  federations: [
    { name: "FIDE",       rating: 1883, link: "https://ratings.fide.com/profile/44772343" },
    { name: "CBX",        rating: 1930, link: "https://www.cbx.org.br/jogador/84674" },
    { name: "FPBX",       rating: 1914, link: null },
    { name: "Chess.com",  rating: 2172, link: "https://www.chess.com/member/afm_apolloborges" }
  ],

  titles: [
    { label: "Arena FIDE Master",                        date: "Agosto 2025", icon: "♛" },
    { label: "Arena Candidate Master",                   date: "Agosto 2025", icon: "♟" },
    //{ label: "Melhor Sub-18 · Circuito Borborema 2025", date: "2025",         icon: "★" } Aterar depois
  ],

  tournaments: [
    {
      name: "Circuito Borborema de Xadrez Rápido 2025 — Etapa 5",
      location: "Campina Grande, PB", date: "Dezembro 2025",
      results: ["7º lugar", "Melhor Sub-18"], highlight: false
    },
    {
      name: "Jogos dos Institutos Federais 2025 — Etapa Nacional",
      location: "Natal, RN", date: "Novembro 2025",
      results: ["3,5/7 pontos", "7º lugar individual"], highlight: false
    },
    {
      name: "Circuito Borborema de Xadrez Rápido 2025 — Etapa 4",
      location: "Campina Grande, PB", date: "Novembro 2025",
      results: ["4,5/7 pontos", "14º lugar"], highlight: false
    },
    {
      name: "Jogos dos Institutos Federais 2025 — Etapa Regional",
      location: "São Luís, MA", date: "Outubro 2025",
      results: ["3,5/5 pontos", "5º lugar"], highlight: false
    },
    {
      name: "Jogos Estudantis Municipais de Esperança 2025",
      location: "Esperança, PB", date: "Setembro 2025",
      results: ["1º lugar INVICTO"], highlight: true
    },
    {
      name: "Jogos dos Institutos Federais 2025 — Etapa Estadual",
      location: "Campina Grande, PB", date: "Setembro 2025",
      results: ["2º lugar"], highlight: false
    },
    {
      name: "Circuito Borborema de Xadrez Rápido 2025 — Etapa 1",
      location: "Campina Grande, PB", date: "Julho 2025",
      results: ["4,5/7 pontos", "10º lugar", "Melhor Sub-18"], highlight: false
    },
    {
      name: "Jogos Escolares Brasileiros 2025 — Etapa Regional",
      location: "Campina Grande, PB", date: "Maio 2025",
      results: ["1º lugar INVICTO"], highlight: true
    },
    {
      name: "Jogos dos Institutos Federais 2024 — Etapa Estadual",
      location: "João Pessoa, PB", date: "Dezembro 2024",
      results: ["1º lugar individual INVICTO", "1º lugar por equipes INVICTO (Capitão)"], highlight: true
    },
    {
      name: "Jogos Estudantis Municipais de Esperança 2024",
      location: "Esperança, PB", date: "Outubro 2024",
      results: ["1º lugar INVICTO"], highlight: true
    },
    {
      name: "Jogos Escolares Brasileiros 2024 — Etapa Regional",
      location: "Campina Grande, PB", date: "Maio 2024",
      results: ["2º lugar"], highlight: false
    },
    {
      name: "Jogos Estudantis Municipais de Esperança 2023",
      location: "Esperança, PB", date: "Novembro 2023",
      results: ["1º lugar INVICTO"], highlight: true
    },
    {
      name: "Jogos dos Institutos Federais 2023 — Etapa Regional",
      location: "Natal, RN", date: "Setembro 2023",
      results: ["23º lugar"], highlight: false
    },
    {
      name: "Jogos dos Institutos Federais 2023 — Etapa Estadual",
      location: "João Pessoa, PB", date: "Agosto 2023",
      results: ["4º lugar"], highlight: false
    }
  ],

  images: {
    main:        "./images/apollomain.jpeg",
    left:        "./images/apollo_left.jpg",
    right:       "./images/apollo_right.jpg",
    angle:       "./images/apollo_45.jpg",
    certificate: "./images/arena_certificate.png"
  },

  links: {
    fide:     "https://ratings.fide.com/profile/44772343",
    cbx:      "https://www.cbx.org.br/jogador/84674",
    chesscom: "https://www.chess.com/member/afm_apolloborges",
    foa:      "https://worldchess.com/profile/1004590"
  }
};