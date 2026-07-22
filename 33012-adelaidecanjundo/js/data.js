/* =========================================================================
   PITÉU DE TODA MESA — data.js
   Contém APENAS os dados (receitas). A lógica de filtragem e interação
   está em script.js. Edita este ficheiro para adicionar/editar receitas.
   ========================================================================= */

const receitas = [
  {
    id: "funge-muamba-galinha",
    nome: "Funge com muamba de galinha",
    imagem: "images/funge720.jpg",
    categoria: "principais",
    regiao: "Luanda / Bengo",
    tempo: "60 min",
    dificuldade: "Média",
    ingredientes: ["fuba de bombó", "frango", "óleo de palma", "quiabo", "alho", "cebola", "folha de louro"],
    descricao: "O prato mais representativo de Angola: funge macio acompanhado de muamba de galinha, cozinhada em óleo de palma com quiabo.",
    passos: [
      "Tempera o frango com alho, sal e limão e deixa repousar 20 minutos.",
      "Refoga a cebola em óleo de palma até dourar.",
      "Junta o frango e deixa selar de todos os lados.",
      "Acrescenta água, o quiabo e a folha de louro e deixa cozinhar em lume brando 30 minutos.",
      "Para o funge, dissolve a fuba em água fria e depois junta a água a ferver, mexendo sempre até engrossar.",
      "Serve o funge com a muamba por cima ou ao lado."
    ],
    substituicoes: [
      { falta: "óleo de palma", alternativa: "óleo vegetal (o sabor muda, mas o prato funciona)" },
      { falta: "quiabo", alternativa: "beringela cortada em cubos" }
    ]
  },
  {
    id: "arroz-peixe-salada",
    nome: "Arroz com peixe e salada",
    imagem: "images/peixe-grelhado-com-arroz-e-salada-oss3ya.webp",
    categoria: "principais",
    regiao: "Litoral / Luanda",
    tempo: "40 min",
    dificuldade: "Fácil",
    ingredientes: ["arroz", "peixe", "tomate", "cebola", "óleo", "alface", "pepino"],
    descricao: "Prato do dia a dia: arroz simples, peixe frito ou grelhado e uma salada fresca ao lado.",
    passos: [
      "Tempera o peixe com sal, alho e limão.",
      "Frita ou grelha o peixe até dourar dos dois lados.",
      "Refoga a cebola e o tomate em óleo, junta o arroz e água e deixa cozinhar.",
      "Prepara a salada com alface, pepino e tomate.",
      "Serve tudo junto."
    ],
    substituicoes: [
      { falta: "peixe", alternativa: "frango grelhado" }
    ]
  },
  {
    id: "molho-de-tomate",
    nome: "Molho de tomate",
    imagem: "images/fa2b4991135237e390607c3e67418a6f.jpg",
    categoria: "principais",
    regiao: "Nacional",
    tempo: "25 min",
    dificuldade: "Fácil",
    ingredientes: ["tomate", "cebola", "alho", "óleo", "folha de louro"],
    descricao: "Base versátil da cozinha angolana, usada com peixe frito, ovos ou funge.",
    passos: [
      "Refoga a cebola e o alho em óleo até ficarem translúcidos.",
      "Junta o tomate picado e a folha de louro.",
      "Deixa cozinhar em lume brando até o molho engrossar.",
      "Tempera com sal a gosto."
    ],
    substituicoes: []
  },
  {
    id: "mufete",
    nome: "Mufete",
    imagem: "images/Mufete.jpg",
    categoria: "principais",
    regiao: "Luanda (Ilha)",
    tempo: "50 min",
    dificuldade: "Média",
    ingredientes: ["peixe grelhado", "feijão de óleo de palma", "batata doce", "banana pão", "cebola", "óleo de palma"],
    descricao: "Peixe grelhado servido com feijão de óleo de palma, batata doce, banana pão e cebola crua — um clássico de fim de semana.",
    passos: [
      "Grelha o peixe temperado com sal e limão.",
      "Cozinha o feijão com óleo de palma até apurar.",
      "Coze a batata doce e a banana pão em água com sal.",
      "Corta a cebola em rodelas finas e regas com um fio de óleo.",
      "Serve tudo no mesmo prato."
    ],
    substituicoes: [
      { falta: "óleo de palma", alternativa: "óleo vegetal com um pouco de colorau" }
    ]
  },
  {
    id: "calulu-carne-seca",
    nome: "Calulu de carne seca",
     imagem: "images/carne seca.jpeg",
    categoria: "principais",
    regiao: "Nacional",
    tempo: "70 min",
    dificuldade: "Média",
    ingredientes: ["carne seca", "quiabo", "folha de abóbora", "óleo de palma", "cebola", "alho"],
    descricao: "Guisado profundo de carne seca cozinhada lentamente com quiabo e folhas.",
    passos: [
      "Demolha a carne seca de véspera, trocando a água.",
      "Coze a carne até ficar macia.",
      "Refoga cebola e alho em óleo de palma, junta a carne e as folhas.",
      "Acrescenta o quiabo e deixa apurar em lume brando.",
      "Serve com funge ou arroz."
    ],
    substituicoes: []
  },
  {
    id: "sopa-de-feijao",
    nome: "Sopa de feijão",
     imagem: "images/sopa de feijão.jpg",
    categoria: "principais",
    regiao: "Nacional",
    tempo: "45 min",
    dificuldade: "Fácil",
    ingredientes: ["feijão", "cenoura", "batata", "cebola", "óleo", "couve"],
    descricao: "Sopa reconfortante e económica, ideal para dias frescos.",
    passos: [
      "Coze o feijão até ficar macio (ou usa feijão já cozido).",
      "Refoga a cebola e junta a cenoura e a batata em cubos.",
      "Acrescenta água e deixa cozinhar.",
      "Tritura parcialmente e junta a couve cortada fininha nos últimos minutos."
    ],
    substituicoes: []
  },
  {
    id: "kizaca-feijao-palma",
    nome: "Kizaca e feijão de óleo de palma",
    imagem: "images/Kizaca.jpeg",
    categoria: "principais",
    regiao: "Norte de Angola",
    tempo: "55 min",
    dificuldade: "Média",
    ingredientes: ["folha de mandioca (kizaca)", "feijão", "óleo de palma", "cebola", "peixe seco"],
    descricao: "Folhas de mandioca pisadas e cozinhadas com feijão em óleo de palma.",
    passos: [
      "Coze as folhas de mandioca até ficarem macias e escorre bem.",
      "Refoga a cebola em óleo de palma.",
      "Junta o feijão cozido e o peixe seco desfiado.",
      "Acrescenta a kizaca e deixa apurar 15 minutos."
    ],
    substituicoes: [
      { falta: "peixe seco", alternativa: "camarão seco ou omitir" }
    ]
  },
  {
    id: "calulu-de-peixe",
    nome: "Calulu de peixe",
    imagem: "images/calulu de peixe.jpg",
    categoria: "principais",
    regiao: "Litoral",
    tempo: "50 min",
    dificuldade: "Média",
    ingredientes: ["peixe seco", "peixe fresco", "quiabo", "folha de abóbora", "óleo de palma", "cebola"],
    descricao: "Versão do calulu com peixe fresco e seco, um dos pratos mais tradicionais.",
    passos: [
      "Demolha o peixe seco.",
      "Refoga a cebola em óleo de palma.",
      "Junta os dois tipos de peixe e as folhas.",
      "Acrescenta o quiabo e deixa cozinhar em lume brando até apurar."
    ],
    substituicoes: []
  },
  {
    id: "mengeleca",
    nome: "Mengeleca",
    imagem: "images/mengueleca.jpeg",
    categoria: "principais",
    regiao: "Norte de Angola",
    tempo: "35 min",
    dificuldade: "Fácil",
    ingredientes: ["amendoim", "peixe seco", "óleo de palma", "cebola"],
    descricao: "Molho espesso de amendoim torrado e moído, tradicional do norte do país.",
    passos: [
      "Torra e mói o amendoim até obter uma pasta.",
      "Refoga a cebola em óleo de palma.",
      "Junta a pasta de amendoim diluída em água.",
      "Acrescenta o peixe seco e deixa apurar até engrossar."
    ],
    substituicoes: []
  },
  {
    id: "muteta",
    nome: "Muteta",
    imagem: "images/Muteta.jpeg",
    categoria: "principais",
    regiao: "Sul de Angola",
    tempo: "50 min",
    dificuldade: "Média",
    ingredientes: ["feijão", "óleo de palma", "cebola", "peixe seco"],
    descricao: "Feijão cozinhado com óleo de palma, típico da região sul, servido com funge.",
    passos: [
      "Coze o feijão até ficar macio.",
      "Refoga a cebola em óleo de palma.",
      "Junta o feijão e o peixe seco desfiado.",
      "Deixa apurar em lume brando 15 minutos."
    ],
    substituicoes: []
  },
  {
    id: "arroz-doce",
    nome: "Arroz doce",
    imagem: "images/receita-de-arroz-doce-com-leite-condensado-9.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "30 min",
    dificuldade: "Fácil",
    ingredientes: ["arroz", "leite", "açúcar", "canela", "casca de limão"],
    descricao: "Sobremesa cremosa clássica, presente em quase todas as festas.",
    passos: [
      "Coze o arroz em água até amaciar.",
      "Junta o leite, o açúcar e a casca de limão.",
      "Deixa cozinhar mexendo sempre até engrossar.",
      "Polvilha com canela antes de servir."
    ],
    substituicoes: []
  },
  {
    id: "areia",
    nome: "Areia",
    imagem: "images/areia-doce.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "20 min",
    dificuldade: "Fácil",
    ingredientes: ["farinha de milho", "açúcar", "manteiga", "canela"],
    descricao: "Doce seco e granulado feito à base de farinha de milho torrada.",
    passos: [
      "Torra a farinha de milho em lume brando até dourar.",
      "Junta o açúcar e a manteiga derretida.",
      "Mexe até obter uma textura granulada.",
      "Polvilha com canela."
    ],
    substituicoes: []
  },
  {
    id: "iogurte-caseiro",
    nome: "Iogurte caseiro",
    imagem: "images/iogurte.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "15 min + repouso",
    dificuldade: "Fácil",
    ingredientes: ["leite", "iogurte natural", "açúcar"],
    descricao: "Base cremosa e económica, ótima para o dia a dia ou como sobremesa.",
    passos: [
      "Aquece o leite sem deixar ferver.",
      "Deixa arrefecer até ficar morno e junta o iogurte natural como fermento.",
      "Tapa e deixa repousar num local morno por 6-8 horas.",
      "Leva ao frio antes de servir."
    ],
    substituicoes: []
  },
  {
    id: "bolo-fuba",
    nome: "Bolo de fubá",
    imagem: "images/bolo fubá.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "50 min",
    dificuldade: "Fácil",
    ingredientes: ["fuba", "ovos", "açúcar", "óleo", "leite", "fermento"],
    descricao: "Bolo simples e húmido, muito comum nos lanches em família.",
    passos: [
      "Bate os ovos com o açúcar até ficarem esbranquiçados.",
      "Junta o óleo e o leite.",
      "Incorpora a fuba e o fermento aos poucos.",
      "Leva ao forno pré-aquecido cerca de 35 minutos."
    ],
    substituicoes: []
  },
  {
    id: "bolo-normal",
    nome: "Bolo normal",
    imagem: "images/1ec8309544eed423cfa4462fefb49450.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "50 min",
    dificuldade: "Fácil",
    ingredientes: ["farinha de trigo", "ovos", "açúcar", "óleo", "leite", "fermento"],
    descricao: "O bolo caseiro de sempre, base para qualquer celebração em família.",
    passos: [
      "Bate os ovos com o açúcar.",
      "Junta o óleo e o leite e mistura bem.",
      "Incorpora a farinha peneirada com o fermento.",
      "Leva ao forno pré-aquecido cerca de 40 minutos."
    ],
    substituicoes: []
  },
  {
    id: "Paracuca",
    nome: "Paracuca",
    imagem: "images/bfb7bc66fbe9e67b97756aff548302d3.jpg",
    categoria: "sobremesas",
    regiao: "Nacional",
    tempo: "50 min",
    dificuldade: "Fácil",
    ingredientes: ["Ginguba","açúcar", "água", "Muita paciência"],
    descricao: "A nossa paracuca sempre foi o aperitivo preferido de todo angola, fácil e gostosa.",
    passos: [
      "coloque uma certa quantidade de água numa panela.",
      "Aseguir vai o açúcar, deve ser colocado o dobro da quantidade da água .",
      "deixe ferver até formar o caramelo.",
      "Coloque a ginguba nesta mistura e mexa até ficar bem homogêneo. Mexa até que o doce esteja bem grudado na ginguba e a panela fique sem."
    ],
    substituicoes: []
  },
  {
    id: "kissangua-ananas",
    nome: "Kissângua de ananás",
    imagem: "images/receita-kissangua-ananas.jpg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "20 min + fermentação",
    dificuldade: "Fácil",
    ingredientes: ["casca de ananás", "açúcar", "água"],
    descricao: "Bebida fermentada tradicional feita a partir da casca do ananás.",
    passos: [
      "Ferve a casca do ananás com açúcar e água.",
      "Deixa arrefecer e coa.",
      "Guarda em local fresco por 1 a 2 dias para fermentar levemente."
    ],
    substituicoes: []
  },
  {
    id: "kissangua-farelo",
    nome: "Kissângua de farelo",
    imagem: "images/farelo.jpeg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "15 min + fermentação",
    dificuldade: "Fácil",
    ingredientes: ["farelo de milho", "açúcar", "água"],
    descricao: "Versão simples e económica da kissângua tradicional.",
    passos: [
      "Ferve o farelo com água.",
      "Coa e junta açúcar a gosto.",
      "Deixa repousar em local fresco antes de servir."
    ],
    substituicoes: []
  },
  {
    id: "batata-doce-bebida",
    nome: "Sumo de batata doce",
    imagem: "images/sumo de batata doce.jpeg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "20 min",
    dificuldade: "Fácil",
    ingredientes: ["batata doce", "açúcar", "água", "canela"],
    descricao: "Bebida doce e nutritiva feita a partir da batata doce cozida.",
    passos: [
      "Coze a batata doce até ficar macia.",
      "Tritura com água até obter um sumo homogéneo.",
      "Adoça a gosto e junta uma pitada de canela."
    ],
    substituicoes: []
  },
  {
    id: "bundi",
    nome: "Bundi",
    imagem: "images/afcfdd7dc90befaacd03b837072a89b5.jpg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "15 min + fermentação",
    dificuldade: "Fácil",
    ingredientes: ["milho", "açúcar", "água"],
    descricao: "Bebida tradicional levemente fermentada, à base de milho.",
    passos: [
      "Coze o milho até amaciar.",
      "Tritura e coa.",
      "Junta açúcar e deixa repousar para fermentar ligeiramente."
    ],
    substituicoes: []
  },
  {
    id: "milho-germinado",
    nome: "Bebida de milho germinado",
    imagem: "images/kissangua-milhogerminado.jpeg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "20 min + germinação",
    dificuldade: "Média",
    ingredientes: ["milho germinado", "açúcar", "água"],
    descricao: "Bebida tradicional feita a partir de milho deixado germinar antes de cozinhar.",
    passos: [
      "Deixa o milho germinar em água durante alguns dias.",
      "Coze o milho germinado com água.",
      "Tritura, coa e adoça a gosto."
    ],
    substituicoes: []
  },
  {
    id: "cana-de-acucar",
    nome: "Sumo de cana-de-açúcar",
    imagem: "images/Cana de açucar.jpeg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "10 min",
    dificuldade: "Fácil",
    ingredientes: ["cana-de-açúcar", "gelo", "limão"],
    descricao: "Sumo fresco e naturalmente doce, extraído diretamente da cana.",
    passos: [
      "Extrai o sumo da cana-de-açúcar (espremedor próprio).",
      "Serve com gelo e um fio de limão."
    ],
    substituicoes: []
  },
  {
    id: "sumo-de-mucua",
    nome: "Sumo de múcua",
    imagem: "images/tamarind-beverage-2342588-hero-01-ec078e5306ea4ba1a29d0a334ddf5218.jpg",
    categoria: "bebidas",
    regiao: "Nacional",
    tempo: "15 min",
    dificuldade: "Fácil",
    ingredientes: ["polpa de múcua (baobá)", "água", "açúcar"],
    descricao: "Bebida refrescante feita da polpa do fruto do baobá, rica em vitamina C.",
    passos: [
      "Demolha a polpa de múcua em água.",
      "Amassa bem para libertar a polpa e coa.",
      "Adoça a gosto e serve gelado."
    ],
    substituicoes: []
  }
];

/* Conteúdo cultural por região — usado na página de cultura gastronómica / blog */
const culturaGastronomica = [
  {
    prato: "Funge com muamba de galinha",
    contexto: "Prato do dia a dia em quase todo o país; também presente em festas e celebrações em família."
  },
  {
    prato: "Mufete",
    contexto: "Tradicionalmente associado aos fins de semana e a encontros à beira-mar na Ilha de Luanda."
  },
  {
    prato: "Calulu",
    contexto: "Considerado um dos pratos mais antigos e representativos da culinária angolana, com variações em quase todas as províncias."
  },
  {
    prato: "Kissângua",
    contexto: "Bebida fermentada presente em celebrações tradicionais e no consumo diário em várias regiões do país."
  }
];
