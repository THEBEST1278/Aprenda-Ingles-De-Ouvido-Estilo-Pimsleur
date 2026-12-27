// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [inglês, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Placas na cidade", kind: "Placas", lines: [
    ["Open", null, "Aberto"],
    ["Closed today", null, "Fechado hoje"],
    ["Exit", null, "Saída"],
    ["Bathroom", null, "Banheiro"],
    ["Pharmacy", null, "Farmácia"],
  ], questions: [
    ["Qual placa mostra por onde sair?", 2, 0, 4],
    ["Você está com dor de cabeça. Qual placa procura?", 4, 3, 2],
    ["Qual delas diz para voltar amanhã?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Sarah se apresenta", kind: "Uma apresentação", lines: [
    ["Hello! My name is Sarah.", null, "Olá! Meu nome é Sarah."],
    ["I live in Boston.", null, "Moro em Boston."],
    ["I'm thirty, and I'm a teacher.", null, "Tenho trinta anos e sou professora."],
    ["I'm married, and I have two children.", null, "Sou casada e tenho dois filhos."],
    ["I like music.", null, "Gosto de música."],
  ], questions: [
    ["Quantos anos Sarah tem?", "Trinta", "Vinte", "Cinquenta"],
    ["Qual é o trabalho dela?", "É professora", "É médica", "É estudante"],
    ["Quantos filhos ela tem?", "Dois", "Um", "Três"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "Um amigo atrasado", kind: "Uma mensagem", lines: [
    ["Hi! Sorry, I'm late.", null, "Oi! Desculpa, estou atrasado."],
    ["It's raining a lot.", null, "Está chovendo muito."],
    ["I'm on the bus.", null, "Estou no ônibus."],
    ["I'll be at the cafe in ten minutes.", null, "Chego ao café em dez minutos."],
    ["I'm very hungry! See you soon!", null, "Estou com muita fome! Até já!"],
  ], questions: [
    ["Como está o tempo?", "Está chovendo", "Está fazendo sol", "Está nevando"],
    ["Como seu amigo está vindo?", "De ônibus", "De trem", "A pé"],
    ["Onde vocês vão se encontrar?", "No café", "Na estação", "No hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A lista de compras", kind: "Um bilhete", lines: [
    ["Please go to the market.", null, "Por favor, vá ao mercado."],
    ["We need bread, milk, and eggs.", null, "Precisamos de pão, leite e ovos."],
    ["And a kilo of tomatoes.", null, "E um quilo de tomates."],
    ["Don't buy fish. It's too expensive.", null, "Não compre peixe: é caro demais."],
    ["Thank you! See you tonight.", null, "Obrigada! Até hoje à noite."],
  ], questions: [
    ["Quantos tomates você deve comprar?", "Um quilo", "Meio quilo", "Dois quilos"],
    ["O que você não deve comprar?", "Peixe", "Ovos", "Pão"],
    ["Quando vocês vão se ver?", "Hoje à noite", "Amanhã", "No domingo"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "Uma mensagem de Chicago", kind: "Uma mensagem", lines: [
    ["Hi! I'm in Chicago now.", null, "Oi! Agora estou em Chicago."],
    ["It's my first time here, and it's very beautiful.", null, "É a minha primeira vez aqui, e é muito bonito."],
    ["Yesterday I went to the museum.", null, "Ontem fui ao museu."],
    ["The food is very good, and it's cheap.", null, "A comida é muito boa e é barata."],
    ["It's going to rain tomorrow, so I'm staying at the hotel.", null, "Amanhã vai chover, então vou ficar no hotel."],
    ["I miss you!", null, "Estou com saudade de você!"],
  ], questions: [
    ["O que sua amiga fez ontem?", "Foi ao museu", "Foi ao mercado", "Foi à praia"],
    ["Como é a comida?", "Boa e barata", "Boa, mas cara", "Não muito boa"],
    ["Por que ficar no hotel amanhã?", "Vai chover", "Vai fazer muito calor", "O museu está fechado"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "Uma mensagem da vovó", kind: "Uma mensagem", lines: [
    ["Hello, my dear! How are you today?", null, "Olá, meu amor! Como você está hoje?"],
    ["Your mom says you have a fever.", null, "Sua mãe diz que você está com febre."],
    ["Drink tea and sleep a lot.", null, "Tome chá e durma bastante."],
    ["Don't go to work tomorrow.", null, "Não vá ao trabalho amanhã."],
    ["I'm praying for you.", null, "Estou orando por você."],
    ["Get well soon. God bless you!", null, "Melhoras. Deus te abençoe!"],
  ], questions: [
    ["O que a mamãe diz?", "Que você está com febre", "Que você está com dor de cabeça", "Que você está atrasado"],
    ["O que você deve beber?", "Chá", "Café", "Leite"],
    ["O que você não deve fazer amanhã?", "Ir ao trabalho", "Dormir bastante", "Beber chá"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "A carteira perdida", kind: "Uma história", lines: [
    ["One day, Emma went to the market.", null, "Um dia, Emma foi ao mercado."],
    ["Suddenly she said, \"Where is my wallet?\"", null, "De repente ela disse: “Onde está minha carteira?”"],
    ["She was very worried.", null, "Ela estava muito preocupada."],
    ["A man said, \"Is this your wallet?\"", null, "Um homem disse: “Esta é a sua carteira?”"],
    ["\"Yes! Thank you!\" said Emma.", null, "“Sim! Obrigada!”, disse Emma."],
    ["In the end, she was happy. \"Thank God!\"", null, "No final ela estava feliz. “Graças a Deus!”"],
  ], questions: [
    ["Aonde Emma foi?", "Ao mercado", "Ao banco", "Ao hotel"],
    ["O que estava faltando?", "A carteira", "O telefone", "A chave"],
    ["Quem estava com ela?", "Um homem", "Uma amiga", "O marido dela"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
