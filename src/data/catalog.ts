import prodOxossi from "@/assets/prod-oxossi.jpg";
import prodOgum from "@/assets/prod-ogum.jpg";
import prodOxum from "@/assets/prod-oxum.jpg";
import padilhaAlmas1 from "@/assets/Padilha/padilhaAlmas1.jpeg";
import padilhaAlmas2 from "@/assets/Padilha/padilhaAlmas2.jpeg";
import padilhaAlmas3 from "@/assets/Padilha/padilhaAlmas3.jpeg";
import prodXango from "@/assets/prod-xango.jpg";
import prodPretos from "@/assets/prod-pretos.jpg";
import essenceImg from "@/assets/essence.jpg";
import handsImg from "@/assets/hands.jpg";
import stillLifeImg from "@/assets/still-life.jpg";
import textureImg from "@/assets/texture.jpg";
import Padilha7fios1 from "@/assets/Padilha/Padilha7fios1.jpeg";
import Padilha7fios2 from "@/assets/Padilha/Padilha7fios2.jpeg";
import Padilha7fios3 from "@/assets/Padilha/Padilha7fios3.jpeg";
import PgdaPraia3fios1 from "@/assets/Da-Praia/PgdaPraia3fios1.jpeg";
import PgdaPraia3fios3 from "@/assets/Da-Praia/PgdaPraia3fios3.jpeg";
import Navalha1 from "@/assets/NavalhaAlmas/Navalha1.jpeg";
import Navalha2 from "@/assets/NavalhaAlmas/Navalha2.jpeg";
import RosaVermelha1 from "@/assets/RosaVermelha/RosaVermelha1.jpeg";
import RosaVermelha2 from "@/assets/RosaVermelha/RosaVermelha2.jpeg"; 

export type Product = {
  id: string;
  name: string;
  category: CategorySlug;
  subcategory?: string;
  desc: string;
  longDesc: string;
  price: string;
  images: string[];
  materials: string[];
  productionTime: string;
  notes: string;
  available: boolean;
};

export type Subcategory = { id: string; label: string };

export type CategorySlug = "umbanda" | "pombagiras" | "exus" | "orixas";

export type Category = {
  id: CategorySlug;
  label: string;
  eyebrow: string;
  intro: string;
  cover: string;
  subcategories?: Subcategory[];
};

const DEFAULT_TIME = "7 a 15 dias úteis, contados após a confirmação do pedido.";
const DEFAULT_NOTES =
  "Peça artesanal: pequenas variações de tom e tamanho das contas fazem parte do trabalho manual. Medida, cores e fundamento podem ser combinados pelo WhatsApp.";

/**
 * Catálogo — para adicionar produtos, categorias ou subcategorias,
 * basta editar este arquivo. As páginas se adaptam sozinhas.
 */
export const CATEGORIES: Category[] = [
  {
    id: "umbanda",
    label: "Umbanda",
    eyebrow: "Coleção · Umbanda",
    intro:
      "Guias montadas para as linhas de trabalho da Umbanda, respeitando a firmeza e o fundamento de cada falange.",
    cover: essenceImg,
    subcategories: [
      { id: "caboclos", label: "Caboclos" },
      { id: "pretos-velhos", label: "Pretos Velhos" },
      { id: "eres", label: "Erês" },
    ],
  },
  {
    id: "pombagiras",
    label: "Pombagiras",
    eyebrow: "Coleção · Pombagiras",
    intro:
      "Peças de firmeza para as senhoras da encruzilhada, montadas com contas vermelhas, pretas e detalhes em bronze.",
    cover: handsImg,
  },
  {
    id: "exus",
    label: "Exus",
    eyebrow: "Coleção · Exus",
    intro:
      "Guias firmes, de acabamento robusto, pensadas para o trabalho de rua e para a força do compadre.",
    cover: textureImg,
  },
  {
    id: "orixas",
    label: "Orixás",
    eyebrow: "Coleção · Orixás",
    intro:
      "Cada orixá com sua cor, sua conta e seu fundamento. Selecione o orixá para ver as peças disponíveis.",
    cover: stillLifeImg,
    subcategories: [
      { id: "bara", label: "Bará" },
      { id: "ogum", label: "Ogum" },
      { id: "oya", label: "Oyá" },
      { id: "xango", label: "Xangô" },
      { id: "oxum", label: "Oxum" },
      { id: "ode", label: "Odé / Oxóssi" },
      { id: "otim", label: "Otim" },
      { id: "iemanja", label: "Iemanjá" },
      { id: "oxala", label: "Oxalá" },
      { id: "ossanha", label: "Ossanha" },
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: "caboclo-mata",
    name: "Guia de Caboclo da Mata",
    category: "umbanda",
    subcategory: "caboclos",
    desc: "Miçangas verdes leitosas com sementes naturais e fio de algodão cru.",
    longDesc:
      "Montada para as falanges de mata, esta guia alterna miçangas verdes leitosas com sementes colhidas e secas naturalmente. O fio de algodão cru é encerado à mão, garantindo firmeza para o giro sem perder a leveza no pescoço.",
    price: "a partir de R$ 280",
    images: [prodOxossi, essenceImg, textureImg],
    materials: ["Miçanga de vidro leitoso", "Sementes naturais", "Fio de algodão encerado", "Fecho de madeira"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "caboclo-pena",
    name: "Guia de Caboclo Pena Branca",
    category: "umbanda",
    subcategory: "caboclos",
    desc: "Contas cristal e verde-musgo, acabamento em madeira entalhada.",
    longDesc:
      "Contas cristal e verde-musgo se alternam em ritmo constante, fechando com peças de madeira entalhada à mão. Uma guia de presença serena, indicada para trabalhos de cura e limpeza.",
    price: "a partir de R$ 300",
    images: [padilhaAlmas1, padilhaAlmas2, padilhaAlmas3],
    materials: ["Conta cristal", "Miçanga verde-musgo", "Madeira entalhada", "Fio reforçado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "pv-classica",
    name: "Guia de Preto Velho",
    category: "umbanda",
    subcategory: "pretos-velhos",
    desc: "Contas pretas e brancas opacas com miçangas de madeira clara.",
    longDesc:
      "A alternância entre preto e branco opaco marca o fundamento dos vovôs e vovós. Miçangas de madeira clara quebram o ritmo e trazem o cheiro de bancada e paciência ao conjunto.",
    price: "a partir de R$ 220",
    images: [prodPretos, essenceImg, stillLifeImg],
    materials: ["Conta preta opaca", "Conta branca opaca", "Miçanga de madeira clara", "Fio de algodão"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "pv-rosario",
    name: "Rosário de Preto Velho",
    category: "umbanda",
    subcategory: "pretos-velhos",
    desc: "Sementes de lágrima-de-nossa-senhora e cruz de madeira envelhecida.",
    longDesc:
      "Rosário montado com sementes de lágrima-de-nossa-senhora selecionadas uma a uma, fechando em cruz de madeira envelhecida. Peça de oração e de assentamento.",
    price: "a partir de R$ 260",
    images: [prodOgum, handsImg, essenceImg],
    materials: ["Semente lágrima-de-nossa-senhora", "Madeira envelhecida", "Fio encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "ere-doce",
    name: "Guia de Erê",
    category: "umbanda",
    subcategory: "eres",
    desc: "Miçangas leves em tons claros, fio macio e fecho reforçado.",
    longDesc:
      "Guia leve, pensada para o corpo pequeno e para o giro alegre dos erês. Fio macio ao toque e fecho reforçado, para aguentar a brincadeira sem arrebentar.",
    price: "a partir de R$ 190",
    images: [prodXango, textureImg, essenceImg],
    materials: ["Miçanga leve de vidro", "Fio macio de nylon", "Fecho metálico reforçado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "ere-colorida",
    name: "Guia de Erê Colorida",
    category: "umbanda",
    subcategory: "eres",
    desc: "Contas alternadas em rosa, azul e branco leitoso, montagem delicada.",
    longDesc:
      "Rosa, azul e branco leitoso em montagem delicada e regular. Uma guia que traduz a doçura da linha sem perder a firmeza do fundamento.",
    price: "a partir de R$ 210",
    images: [prodOxum, essenceImg, handsImg],
    materials: ["Miçanga rosa", "Miçanga azul", "Conta branca leitosa", "Fio de algodão"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "pombagira-rainha",
    name: "Guia de Padilha das Almas - 1 fio",
    category: "pombagiras",
    desc: "Contas pretas e brancas, com pingente em cruz e entremeios de rosas resinadas",
    longDesc:
      "Guia de 1 para Maria Padilha das Almas, feita exatamente como solicitado.",
    price: "a partir de R$ 100,00",
    images: [padilhaAlmas1, padilhaAlmas2, padilhaAlmas3],
    materials: ["Conta Pretas e Brancas em Cristal", "Pingente de Cruz com zirconias", "Entremeios de rosas resinadas","Fio encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "pombagira-padilha7fios",
    name: "Guia de Padilha das Almas - 7 fios",
    category: "pombagiras",
    desc: "Contas pretas e brancas, com pingente em cruz, caveiras resinadas e entremeios hexagonais",
    longDesc:
      "Guia de 7 fios trançada para Maria Padilha das Almas, feita exatamente como solicitado.",
    price: "a partir de R$ 200,00",
    images: [Padilha7fios1, Padilha7fios2, Padilha7fios3],
    materials: ["Contas Pretas, Brancas e Transparentes em Cristal", "Pingente de Cruz com zirconias", "Caveiras pretas resinadas","Rosas Resinadas", "Fio encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
    {
    id: "pombagira-navalhaalmas",
    name: "Guia de Pombagira Maria Navalha das Almas - 3 fios",
    category: "pombagiras",
    desc: "Contas pretas e brancas, com pingentes de navalhas e cartas, rosas resinadas e entremeios em prata.",
    longDesc:
      "Guia de 3 fios para Pombagira Maria Navalha das Almas, feita exatamente como solicitado.",
    price: "a partir de R$ 135,,00",
    images: [Navalha1, Navalha2],
    materials: ["Contas Pretas e Brancas em Cristal", "Pingentes de Navalha e Cartas", "Rosas pretas resinadas", "Fio encerado."],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
   {
    id: "pombagira-dapraia",
    name: "Guia de Pombagira da Praia - 3 fios",
    category: "pombagiras",
    desc: "Contas pretas e brancas, com pingente em cruz, caveiras resinadas e entremeios hexagonais",
    longDesc:
      "Guia de 3 fios trançada para Pombagira da Praia, feita exatamente como solicitado.",
    price: "a partir de R$ 120,,00",
    images: [PgdaPraia3fios1, PgdaPraia3fios3],
    materials: ["Contas Pretas, Brancas e Transparentes em Cristal", "Pingente de Cruz com zirconias", "Caveiras pretas resinadas","Rosas Resinadas", "Fio encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "RosaVermelha",
    name: "Guia de Pombagira Rosa Vermelha - 3 fios",
    category: "pombagiras",
    desc: "Contas vermelhas, pretas e douradas, com pingente de coração de dragão, rosas aveludadas e entremeios em prata.",
    longDesc:
      "Guia de 3 fios em gomos para Pombagira Rosa Vermelha, feita exatamente como solicitado.",
    price: "a partir de R$ 310",
    images: [RosaVermelha1, RosaVermelha2],
    materials: ["Contas vermelhas, pretas e douradas em Cristal", "Pingente de coração de dragão", "Entremeios de Rosas aveludadas", "Fio encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },

  {
    id: "exu-tranca",
    name: "Guia de Exu Tranca-Ruas",
    category: "exus",
    desc: "Contas pretas e vermelhas foscas, nós conferidos um a um.",
    longDesc:
      "Contas pretas e vermelhas foscas em montagem cerrada, com nós conferidos um a um. Guia de rua, feita para trabalho pesado e uso constante.",
    price: "a partir de R$ 260",
    images: [prodPretos, textureImg, handsImg],
    materials: ["Conta preta fosca", "Conta vermelha fosca", "Fio encerado reforçado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "exu-sete",
    name: "Guia de Exu das Sete Encruzilhadas",
    category: "exus",
    desc: "Miçangas pretas com detalhes em ferro forjado à mão.",
    longDesc:
      "Miçangas pretas pontuadas por peças de ferro forjado à mão, uma para cada encruzilhada. Peso e presença no pescoço, como pede o fundamento.",
    price: "a partir de R$ 280",
    images: [prodOgum, textureImg, stillLifeImg],
    materials: ["Miçanga preta", "Ferro forjado à mão", "Fio de algodão encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "exu-veludo",
    name: "Brajá de Exu",
    category: "exus",
    desc: "Contas de vidro escuro alternadas com sementes naturais.",
    longDesc:
      "Vidro escuro e sementes naturais alternados em brajá de pulso. Acabamento discreto para quem carrega o fundamento no corpo todos os dias.",
    price: "a partir de R$ 230",
    images: [prodXango, handsImg, essenceImg],
    materials: ["Conta de vidro escuro", "Sementes naturais", "Fio duplo"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "bara-1",
    name: "Guia de Bará",
    category: "orixas",
    subcategory: "bara",
    desc: "Contas vermelhas e pretas em fio duplo, acabamento firme.",
    longDesc:
      "Vermelho e preto em fio duplo, montagem firme e regular. Guia de abertura de caminhos, montada respeitando o assentamento da casa.",
    price: "a partir de R$ 270",
    images: [prodPretos, textureImg, handsImg],
    materials: ["Conta vermelha", "Conta preta", "Fio duplo encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "ogum-1",
    name: "Guia de Ogum",
    category: "orixas",
    subcategory: "ogum",
    desc: "Contas azul-aço com pequenos fechos de ferro forjado à mão.",
    longDesc:
      "Azul-aço profundo com pequenos fechos de ferro forjado à mão. A guia do guerreiro, montada para durar anos de caminhada.",
    price: "a partir de R$ 240",
    images: [prodOgum, textureImg, essenceImg],
    materials: ["Conta azul-aço", "Ferro forjado", "Fio reforçado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "oya-1",
    name: "Guia de Oyá",
    category: "orixas",
    subcategory: "oya",
    desc: "Contas terracota e búzios, firmeza avermelhada de pemba e barro.",
    longDesc:
      "Terracota e búzios selecionados compõem a firmeza avermelhada de pemba e barro. Peça de vento e movimento, com acabamento cuidadoso nas pontas.",
    price: "a partir de R$ 300",
    images: [padilhaAlmas1, padilhaAlmas2, padilhaAlmas3],
    materials: ["Conta terracota", "Búzios naturais", "Fio de algodão encerado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "xango-1",
    name: "Brajá de Xangô",
    category: "orixas",
    subcategory: "xango",
    desc: "Pulseira de contas vermelhas e brancas, fios reforçados para o giro.",
    longDesc:
      "Brajá em vermelho e branco, com fios reforçados para aguentar o giro. Montagem regular, do jeito que a justiça pede.",
    price: "a partir de R$ 260",
    images: [prodXango, essenceImg, textureImg],
    materials: ["Conta vermelha", "Conta branca", "Fio duplo reforçado"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "oxum-1",
    name: "Guia de Oxum",
    category: "orixas",
    subcategory: "oxum",
    desc: "Miçangas em tom mel e sementes naturais, acabamento em bronze envelhecido.",
    longDesc:
      "Tom mel translúcido com sementes naturais e acabamento em bronze envelhecido. Uma guia de doçura e riqueza, delicada sem ser frágil.",
    price: "a partir de R$ 320",
    images: [prodOxum, essenceImg, stillLifeImg],
    materials: ["Miçanga tom mel", "Sementes naturais", "Bronze envelhecido"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "ode-1",
    name: "Guia de Odé",
    category: "orixas",
    subcategory: "ode",
    desc: "Miçangas verdes e contas de madeira entalhada em fio de algodão cru.",
    longDesc:
      "Verde de mata e madeira entalhada em fio de algodão cru. A guia do caçador, leve para a caminhada e firme no fundamento.",
    price: "a partir de R$ 280",
    images: [prodOxossi, handsImg, textureImg],
    materials: ["Miçanga verde", "Madeira entalhada", "Fio de algodão cru"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "otim-1",
    name: "Guia de Otim",
    category: "orixas",
    subcategory: "otim",
    desc: "Contas verde-água com detalhes em madeira clara e búzios pequenos.",
    longDesc:
      "Verde-água com madeira clara e búzios pequenos, montagem alternada e serena. Peça de mata e de água doce.",
    price: "a partir de R$ 290",
    images: [prodOxossi, essenceImg, stillLifeImg],
    materials: ["Conta verde-água", "Madeira clara", "Búzios pequenos"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "iemanja-1",
    name: "Guia de Iemanjá",
    category: "orixas",
    subcategory: "iemanja",
    desc: "Contas cristal e leitosas com búzios selecionados um a um.",
    longDesc:
      "Cristal e branco leitoso com búzios selecionados um a um. A guia do mar, montada em ritmo longo e regular.",
    price: "a partir de R$ 310",
    images: [prodOxum, stillLifeImg, textureImg],
    materials: ["Conta cristal", "Conta branca leitosa", "Búzios selecionados"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "oxala-1",
    name: "Guia de Oxalá",
    category: "orixas",
    subcategory: "oxala",
    desc: "Contas brancas foscas em fio de algodão cru, montagem serena.",
    longDesc:
      "Branco fosco em fio de algodão cru, montagem serena e silenciosa. A guia do pai, feita com calma do começo ao fim.",
    price: "a partir de R$ 250",
    images: [prodPretos, essenceImg, handsImg],
    materials: ["Conta branca fosca", "Fio de algodão cru"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
  {
    id: "ossanha-1",
    name: "Guia de Ossanha",
    category: "orixas",
    subcategory: "ossanha",
    desc: "Miçangas verdes escuras com sementes e fibras naturais.",
    longDesc:
      "Verde escuro de folha com sementes e fibras naturais trançadas à mão. Peça de ervas e de cura, com textura viva ao toque.",
    price: "a partir de R$ 285",
    images: [prodOxossi, textureImg, handsImg],
    materials: ["Miçanga verde escura", "Sementes", "Fibras naturais"],
    productionTime: DEFAULT_TIME,
    notes: DEFAULT_NOTES,
    available: true,
  },
];

export function getCategory(slug: string) {
  return CATEGORIES.find((c) => c.id === slug);
}

export function getProduct(id: string) {
  return PRODUCTS.find((p) => p.id === id);
}

export function productsOf(category: string, subcategory?: string) {
  return PRODUCTS.filter(
    (p) => p.category === category && (!subcategory || p.subcategory === subcategory),
  );
}
