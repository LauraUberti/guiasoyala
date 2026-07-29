import prodOxossi from "@/assets/prod-oxossi.jpg";
import prodOgum from "@/assets/prod-ogum.jpg";
import prodOxum from "@/assets/prod-oxum.jpg";
import prodIansa from "@/assets/prod-iansa.jpg";
import prodXango from "@/assets/prod-xango.jpg";
import prodPretos from "@/assets/prod-pretos.jpg";

export type Product = {
  id: string;
  name: string;
  desc: string;
  price: string;
  img: string;
};

export type Subcategory = {
  id: string;
  label: string;
  products: Product[];
};

export type Category = {
  id: string;
  label: string;
  eyebrow: string;
  intro: string;
  /** Sem subcategorias: liste os produtos direto em `products`. */
  subcategories?: Subcategory[];
  products?: Product[];
};

/**
 * Catálogo — para adicionar produtos, categorias ou subcategorias,
 * basta editar este arquivo. O layout se adapta sozinho.
 */
export const CATALOG: Category[] = [
  {
    id: "umbanda",
    label: "Umbanda",
    eyebrow: "Coleção · Umbanda",
    intro:
      "Guias montadas para as linhas de trabalho da Umbanda, respeitando a firmeza e o fundamento de cada falange.",
    subcategories: [
      {
        id: "caboclos",
        label: "Caboclos",
        products: [
          {
            id: "caboclo-mata",
            name: "Guia de Caboclo da Mata",
            desc: "Miçangas verdes leitosas com sementes naturais e fio de algodão cru.",
            price: "a partir de R$ 280",
            img: prodOxossi,
          },
          {
            id: "caboclo-pena",
            name: "Guia de Caboclo Pena Branca",
            desc: "Contas cristal e verde-musgo, acabamento em madeira entalhada.",
            price: "a partir de R$ 300",
            img: prodIansa,
          },
        ],
      },
      {
        id: "pretos-velhos",
        label: "Pretos Velhos",
        products: [
          {
            id: "pv-classica",
            name: "Guia de Preto Velho",
            desc: "Contas pretas e brancas opacas com miçangas de madeira clara.",
            price: "a partir de R$ 220",
            img: prodPretos,
          },
          {
            id: "pv-rosario",
            name: "Rosário de Preto Velho",
            desc: "Sementes de lágrima-de-nossa-senhora e cruz de madeira envelhecida.",
            price: "a partir de R$ 260",
            img: prodOgum,
          },
        ],
      },
      {
        id: "eres",
        label: "Erês",
        products: [
          {
            id: "ere-doce",
            name: "Guia de Erê",
            desc: "Miçangas leves em tons claros, fio macio e fecho reforçado.",
            price: "a partir de R$ 190",
            img: prodXango,
          },
          {
            id: "ere-colorida",
            name: "Guia de Erê Colorida",
            desc: "Contas alternadas em rosa, azul e branco leitoso, montagem delicada.",
            price: "a partir de R$ 210",
            img: prodOxum,
          },
        ],
      },
    ],
  },
  {
    id: "pombagira",
    label: "Pombagira",
    eyebrow: "Coleção · Pombagira",
    intro:
      "Peças de firmeza para as senhoras da encruzilhada, montadas com contas vermelhas, pretas e detalhes em bronze.",
    products: [
      {
        id: "pombagira-rainha",
        name: "Guia de Pombagira Rainha",
        desc: "Contas vermelhas translúcidas com fecho de bronze envelhecido.",
        price: "a partir de R$ 290",
        img: prodIansa,
      },
      {
        id: "pombagira-cigana",
        name: "Guia de Pombagira Cigana",
        desc: "Miçangas dourado-palha e vermelho, com pequenas argolas de metal.",
        price: "a partir de R$ 310",
        img: prodOxum,
      },
      {
        id: "pombagira-braja",
        name: "Brajá de Pombagira",
        desc: "Pulseira de contas vermelhas e pretas, fio reforçado para o giro.",
        price: "a partir de R$ 240",
        img: prodXango,
      },
    ],
  },
  {
    id: "exu",
    label: "Exu",
    eyebrow: "Coleção · Exu",
    intro:
      "Guias firmes, de acabamento robusto, pensadas para o trabalho de rua e para a força do compadre.",
    products: [
      {
        id: "exu-tranca",
        name: "Guia de Exu Tranca-Ruas",
        desc: "Contas pretas e vermelhas foscas, nós conferidos um a um.",
        price: "a partir de R$ 260",
        img: prodPretos,
      },
      {
        id: "exu-sete",
        name: "Guia de Exu das Sete Encruzilhadas",
        desc: "Miçangas pretas com detalhes em ferro forjado à mão.",
        price: "a partir de R$ 280",
        img: prodOgum,
      },
      {
        id: "exu-veludo",
        name: "Brajá de Exu",
        desc: "Contas de vidro escuro alternadas com sementes naturais.",
        price: "a partir de R$ 230",
        img: prodXango,
      },
    ],
  },
  {
    id: "orixas",
    label: "Orixás",
    eyebrow: "Coleção · Orixás",
    intro:
      "Cada orixá com sua cor, sua conta e seu fundamento. Selecione o orixá para ver as peças disponíveis.",
    subcategories: [
      {
        id: "bara",
        label: "Bará",
        products: [
          {
            id: "bara-1",
            name: "Guia de Bará",
            desc: "Contas vermelhas e pretas em fio duplo, acabamento firme.",
            price: "a partir de R$ 270",
            img: prodPretos,
          },
        ],
      },
      {
        id: "ogum",
        label: "Ogum",
        products: [
          {
            id: "ogum-1",
            name: "Guia de Ogum",
            desc: "Contas azul-aço com pequenos fechos de ferro forjado à mão.",
            price: "a partir de R$ 240",
            img: prodOgum,
          },
        ],
      },
      {
        id: "oya",
        label: "Oyá",
        products: [
          {
            id: "oya-1",
            name: "Guia de Oyá",
            desc: "Contas terracota e búzios, firmeza avermelhada de pemba e barro.",
            price: "a partir de R$ 300",
            img: prodIansa,
          },
        ],
      },
      {
        id: "xango",
        label: "Xangô",
        products: [
          {
            id: "xango-1",
            name: "Brajá de Xangô",
            desc: "Pulseira de contas vermelhas e brancas, fios reforçados para o giro.",
            price: "a partir de R$ 260",
            img: prodXango,
          },
        ],
      },
      {
        id: "oxum",
        label: "Oxum",
        products: [
          {
            id: "oxum-1",
            name: "Guia de Oxum",
            desc: "Miçangas em tom mel e sementes naturais, acabamento em bronze envelhecido.",
            price: "a partir de R$ 320",
            img: prodOxum,
          },
        ],
      },
      {
        id: "ode",
        label: "Odé / Oxóssi",
        products: [
          {
            id: "ode-1",
            name: "Guia de Odé",
            desc: "Miçangas verdes e contas de madeira entalhada em fio de algodão cru.",
            price: "a partir de R$ 280",
            img: prodOxossi,
          },
        ],
      },
      {
        id: "otim",
        label: "Otim",
        products: [
          {
            id: "otim-1",
            name: "Guia de Otim",
            desc: "Contas verde-água com detalhes em madeira clara e búzios pequenos.",
            price: "a partir de R$ 290",
            img: prodOxossi,
          },
        ],
      },
      {
        id: "iemanja",
        label: "Iemanjá",
        products: [
          {
            id: "iemanja-1",
            name: "Guia de Iemanjá",
            desc: "Contas cristal e leitosas com búzios selecionados um a um.",
            price: "a partir de R$ 310",
            img: prodOxum,
          },
        ],
      },
      {
        id: "oxala",
        label: "Oxalá",
        products: [
          {
            id: "oxala-1",
            name: "Guia de Oxalá",
            desc: "Contas brancas foscas em fio de algodão cru, montagem serena.",
            price: "a partir de R$ 250",
            img: prodPretos,
          },
        ],
      },
      {
        id: "ossanha",
        label: "Ossanha",
        products: [
          {
            id: "ossanha-1",
            name: "Guia de Ossanha",
            desc: "Miçangas verdes escuras com sementes e fibras naturais.",
            price: "a partir de R$ 285",
            img: prodOxossi,
          },
        ],
      },
    ],
  },
];