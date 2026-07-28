import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Sparkles, MessageCircle, HandHeart, Package } from "lucide-react";
import heroImg from "@/assets/hero.jpg";
import handsImg from "@/assets/hands.jpg";
import stillLifeImg from "@/assets/still-life.jpg";
import textureImg from "@/assets/texture.jpg";
import essenceImg from "@/assets/essence.jpg";
import prodOxossi from "@/assets/prod-oxossi.jpg";
import prodOgum from "@/assets/prod-ogum.jpg";
import prodOxum from "@/assets/prod-oxum.jpg";
import prodIansa from "@/assets/prod-iansa.jpg";
import prodXango from "@/assets/prod-xango.jpg";
import prodPretos from "@/assets/prod-pretos.jpg";

const WHATSAPP = "https://wa.me/5511999999999?text=Ol%C3%A1%2C%20vim%20pelo%20site%20das%20Guias%20Oyal%C3%A1";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guias Oyalá — Guias e paramentas artesanais de axé" },
      {
        name: "description",
        content:
          "Guias, colares e paramentas feitos à mão com contas, madeira, barro e linho. Peças de fundamento para Umbanda e Candomblé, sob encomenda pelo WhatsApp.",
      },
      { property: "og:title", content: "Guias Oyalá — Guias e paramentas artesanais de axé" },
      {
        property: "og:description",
        content:
          "Peças de fundamento feitas à mão, uma a uma. Contas, madeira, barro e linho. Encomendas pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function WhatsAppLink({
  children,
  variant = "solid",
}: {
  children: React.ReactNode;
  variant?: "solid" | "ghost";
}) {
  const base =
    "inline-flex items-center gap-3 px-8 py-4 text-[0.7rem] uppercase tracking-[0.28em] transition-colors duration-500";
  const styles =
    variant === "solid"
      ? "bg-foreground text-background hover:bg-wood"
      : "border border-border text-foreground hover:border-gold hover:text-wood";
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles}`}
    >
      {children}
    </a>
  );
}

function HeroSection() {
  const imgRef = useRef<HTMLImageElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setOffset(Math.min(window.scrollY, window.innerHeight) * 0.18);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imgRef}
          src={heroImg}
          alt="Guias de contas artesanais repousando sobre linho cru e madeira envelhecida"
          width={1600}
          height={1200}
          className="veil-out h-[122%] w-full object-cover will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/25 md:to-transparent" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-background/90 to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-[1400px] px-6 py-28 md:px-14">
        <div className="max-w-xl">
          <span
            className="rule-gold rule-grow mb-10"
            style={{ animationDelay: "150ms" }}
          />
          <h1
            className="rise-in font-display text-[3rem] leading-[1.02] md:text-[5.5rem]"
            style={{ animationDelay: "250ms" }}
          >
            Guias Oyalá
          </h1>
          <p
            className="rise-in mt-8 max-w-md text-base leading-relaxed text-muted-foreground"
            style={{ animationDelay: "450ms" }}
          >
            Guias artesanais produzidas sob encomenda, respeitando tradição, ancestralidade e
            propósito.
          </p>
          <div
            className="rise-in mt-12 flex flex-wrap gap-4"
            style={{ animationDelay: "650ms" }}
          >
            <WhatsAppLink>Solicitar pelo WhatsApp</WhatsAppLink>
            <a
              href="#colecao"
              className="inline-flex items-center gap-3 border border-border px-8 py-4 text-[0.7rem] uppercase tracking-[0.28em] transition-colors duration-500 hover:border-gold hover:text-wood"
            >
              Conhecer a coleção
            </a>
          </div>
        </div>
      </div>

      <span
        className="rise-in eyebrow absolute bottom-8 left-6 md:left-14"
        style={{ animationDelay: "900ms" }}
      >
        Role para descer
      </span>
    </section>
  );
}

type Product = {
  id: string;
  name: string;
  desc: string;
  price: string;
  img: string;
};

const PRODUCTS: Product[] = [
  {
    id: "oxossi",
    name: "Guia de Oxóssi",
    desc: "Contas verdes e miçangas de madeira entalhada, montadas em fio de algodão cru.",
    price: "a partir de R$ 280",
    img: prodOxossi,
  },
  {
    id: "ogum",
    name: "Guia de Ogum",
    desc: "Contas azul-aço e pequenos fechos de ferro forjado à mão.",
    price: "a partir de R$ 240",
    img: prodOgum,
  },
  {
    id: "oxum",
    name: "Guia de Oxum",
    desc: "Contas dourado-envelhecido e sementes naturais, tom mel e ouro velho.",
    price: "a partir de R$ 320",
    img: prodOxum,
  },
  {
    id: "iansa",
    name: "Guia de Iansã",
    desc: "Contas terracota e búzios, firmeza avermelhada de pemba e barro.",
    price: "a partir de R$ 300",
    img: prodIansa,
  },
  {
    id: "xango",
    name: "Brajá de Xangô",
    desc: "Pulseira de contas vermelhas e brancas, fios reforçados para o giro.",
    price: "a partir de R$ 260",
    img: prodXango,
  },
  {
    id: "pretos",
    name: "Guia de Pretos-Velhos",
    desc: "Contas pretas e brancas opacas com contas de madeira clara.",
    price: "a partir de R$ 220",
    img: prodPretos,
  },
];

function ProductCard({ product }: { product: Product }) {
  const wa = `${WHATSAPP}%20%E2%80%94%20${encodeURIComponent(product.name)}`;
  return (
    <article className="group flex flex-col">
      <div className="relative overflow-hidden bg-[var(--color-clay)]/20">
        <img
          src={product.img}
          alt={product.name}
          width={900}
          height={1100}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute left-4 top-4 bg-background/85 px-3 py-1 font-display text-[0.65rem] tracking-[0.2em] text-wood backdrop-blur-sm">
          {product.id.toUpperCase()}
        </span>
      </div>
      <div className="mt-6 flex flex-1 flex-col">
        <h3 className="font-display text-xl leading-snug">{product.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
        <div className="mt-4 flex items-baseline gap-3 border-t border-border pt-4">
          <span className="eyebrow text-gold">{product.price}</span>
        </div>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-3 border border-border px-6 py-4 text-[0.68rem] uppercase tracking-[0.28em] text-foreground transition-colors duration-500 hover:border-gold hover:bg-foreground hover:text-background"
        >
          Solicitar no WhatsApp
        </a>
      </div>
    </article>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <header className="absolute inset-x-0 top-0 z-10 mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-8 md:px-14">
        <div className="min-w-0">
          <span className="block font-display text-xl tracking-[0.18em] uppercase">Oyalá</span>
          <span className="eyebrow mt-1 block">Guias de fundamento</span>
        </div>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 border-b border-gold pb-1 text-[0.65rem] uppercase tracking-[0.28em] text-muted-foreground transition-colors hover:text-foreground"
        >
          WhatsApp
        </a>
      </header>

      <main>
        <HeroSection />

        {/* Manifesto */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <div className="grid gap-12 md:grid-cols-12">
              <div className="md:col-span-4">
                <span className="eyebrow">A marca</span>
              </div>
              <div className="md:col-span-8">
                <p className="font-display text-2xl leading-[1.45] md:text-[2.1rem]">
                  Cada guia é feita para uma pessoa, um caminho, um assentamento. Não há duas
                  iguais — porque não há dois axés iguais.
                </p>
                <p className="mt-10 max-w-xl text-sm leading-relaxed text-muted-foreground">
                  O trabalho começa na escolha da matéria: a conta que tem o tom certo, a madeira
                  que já viveu, o barro que ainda guarda o cheiro da terra. Depois vem o tempo — o
                  fio passado com calma, o nó firme, a vela acesa ao lado da bancada. É um ofício
                  antigo, feito sem pressa, com a mão de quem aprendeu ouvindo os mais velhos.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Nossa Essência */}
        <section className="border-t border-border">
          <div className="grid md:grid-cols-2">
            <div className="flex items-center px-6 py-20 md:order-1 md:px-16 md:py-32">
              <div className="max-w-md">
                <span className="eyebrow">Nossa essência</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.6rem]">
                  Ancestralidade
                  <br />
                  em cada detalhe
                </h2>
                <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                  Cada guia é produzida manualmente, respeitando fundamentos, simbolismos e
                  tradições. Não produzimos apenas acessórios. Produzimos peças carregadas de
                  significado, beleza e respeito às religiões de matriz africana.
                </p>
              </div>
            </div>
            <img
              src={essenceImg}
              alt="Guia artesanal de contas repousando sobre tecido de linho cru"
              width={1200}
              height={1504}
              loading="lazy"
              className="h-full w-full object-cover md:order-2"
            />
          </div>
        </section>

        {/* Craft split */}
        <section className="border-t border-border">
          <div className="grid md:grid-cols-2">
            <img
              src={handsImg}
              alt="Mãos enfiando contas em um fio de algodão sobre bancada de madeira"
              width={1200}
              height={1504}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="flex items-center px-6 py-20 md:px-16 md:py-32">
              <div className="max-w-md">
                <span className="eyebrow">O ofício</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.6rem]">
                  Feito uma a uma,
                  <br />
                  na bancada
                </h2>
                <dl className="mt-12 space-y-8">
                  {[
                    {
                      t: "Matéria natural",
                      d: "Contas, sementes, madeira, barro e ferro. Firmezas em linho e algodão cru.",
                    },
                    {
                      t: "Sob encomenda",
                      d: "Cada peça é conversada antes de nascer: orixá, fundamento, medida e cor.",
                    },
                    {
                      t: "Acabamento firme",
                      d: "Fios reforçados, nós conferidos um a um, para durar anos de uso e giras.",
                    },
                  ].map((item) => (
                    <div key={item.t} className="border-t border-border pt-5">
                      <dt className="text-sm tracking-wide text-foreground">{item.t}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                        {item.d}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Peças */}
        <section id="colecao" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <span className="eyebrow">As peças</span>
            <div className="mt-14 grid gap-14 md:grid-cols-3">
              {[
                {
                  n: "01",
                  t: "Guias e colares",
                  d: "Guias de orixá, colares de fundamento e brajás montados sob consulta.",
                },
                {
                  n: "02",
                  t: "Firmezas e paramentas",
                  d: "Pulseiras, mocãs, contra-eguns e peças de uso ritual em fibra natural.",
                },
                {
                  n: "03",
                  t: "Encomendas de terreiro",
                  d: "Conjuntos para casa, iniciação e obrigações, feitos com o dirigente.",
                },
              ].map((p) => (
                <article key={p.n} className="border-t border-border pt-6">
                  <span className="font-display text-sm text-gold">{p.n}</span>
                  <h3 className="mt-4 font-display text-2xl">{p.t}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p.d}</p>
                </article>
              ))}
            </div>
            <img
              src={stillLifeImg}
              alt="Vela branca, cumbuca de barro, chave de ferro e folhas verdes sobre pano de linho"
              width={1408}
              height={1008}
              loading="lazy"
              className="mt-20 w-full object-cover md:aspect-[21/9]"
            />
          </div>
        </section>

        {/* Galeria */}
        <section id="galeria" className="scroll-mt-16 border-t border-border bg-background">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <div className="mb-16 max-w-2xl">
              <span className="eyebrow">Galeria</span>
              <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.8rem]">
                Peças de fundamento
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Uma seleção de guias e paramentas produzidas sob encomenda. Cada peça é montada
                após a conversa — o valor final varia conforme materiais e medida.
              </p>
            </div>

            <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>

        {/* Como funciona */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <div className="mb-16 max-w-2xl">
              <span className="eyebrow">Como funciona</span>
              <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.8rem]">
                Do desejo à entrega
              </h2>
            </div>

            <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {[
                {
                  n: "01",
                  title: "Escolha sua guia",
                  desc: "Veja a galeria e sinta qual peça conversa com o seu caminho.",
                  Icon: Sparkles,
                },
                {
                  n: "02",
                  title: "Converse conosco pelo WhatsApp",
                  desc: "Conte o fundamento, o orixá e o uso — combinamos materiais e medida.",
                  Icon: MessageCircle,
                },
                {
                  n: "03",
                  title: "Produção artesanal",
                  desc: "A peça é montada à mão, conta por conta, no tempo que ela pede.",
                  Icon: HandHeart,
                },
                {
                  n: "04",
                  title: "Envio para todo o Brasil",
                  desc: "Embalamos com cuidado e despachamos para qualquer estado.",
                  Icon: Package,
                },
              ].map((step) => (
                <li key={step.n} className="group relative flex flex-col">
                  <span className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-border text-wood transition-colors duration-500 group-hover:border-gold">
                    <step.Icon size={26} strokeWidth={1.25} />
                  </span>
                  <span className="font-display text-sm text-gold">{step.n}</span>
                  <h3 className="mt-4 font-display text-xl leading-snug">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {step.desc}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Palavra */}
        <section className="border-t border-border">
          <div className="mx-auto max-w-3xl px-6 py-28 text-center md:py-40">
            <span className="rule-gold mx-auto mb-10" />
            <blockquote className="font-display text-2xl leading-[1.5] italic md:text-[2.15rem]">
              “Tudo que é feito com a mão carrega a intenção de quem fez. Por isso a gente reza
              antes de começar.”
            </blockquote>
            <p className="eyebrow mt-8">Oficina Oyalá</p>
          </div>
        </section>

        {/* CTA */}
        <section className="relative border-t border-border">
          <img
            src={textureImg}
            alt="Textura de fibra trançada em linho sobre madeira escura"
            width={1400}
            height={900}
            loading="lazy"
            className="h-64 w-full object-cover md:h-[26rem]"
          />
          <div className="mx-auto max-w-[1400px] px-6 py-24 text-center md:px-14 md:py-32">
            <span className="eyebrow">Encomendas</span>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl leading-tight md:text-[3rem]">
              A conversa começa no WhatsApp
            </h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Conte o fundamento, o orixá e o uso da peça. A partir daí desenhamos juntos a sua
              guia — prazo, materiais e valores são combinados na conversa.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <WhatsAppLink>Encomendar pelo WhatsApp</WhatsAppLink>
              <WhatsAppLink variant="ghost">Tirar uma dúvida</WhatsAppLink>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-[1400px] grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-6 py-10 md:px-14">
          <span className="min-w-0 truncate font-display text-lg tracking-[0.18em] uppercase">
            Oyalá
          </span>
          <span className="eyebrow shrink-0">Artesanato de axé · Brasil</span>
        </div>
      </footer>
    </div>
  );
}