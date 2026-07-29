import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Sparkles, MessageCircle, HandHeart, Package, Plus, Star, Instagram } from "lucide-react";
import heroImg from "@/assets/hero-new.jpg";
import logoImg from "@/assets/logo.png";
import handsImg from "@/assets/hands.jpg";
import stillLifeImg from "@/assets/still-life.jpg";
import essenceImg from "@/assets/essence.jpg";
import prodOxossi from "@/assets/prod-oxossi.jpg";
import prodOgum from "@/assets/prod-ogum.jpg";
import prodOxum from "@/assets/prod-oxum.jpg";
import prodIansa from "@/assets/prod-iansa.jpg";
import prodXango from "@/assets/prod-xango.jpg";
import prodPretos from "@/assets/prod-pretos.jpg";
import av1 from "@/assets/av-1.jpg";
import av2 from "@/assets/av-2.jpg";
import av3 from "@/assets/av-3.jpg";
import av4 from "@/assets/av-4.jpg";
import av5 from "@/assets/av-5.jpg";
import av6 from "@/assets/av-6.jpg";

const WHATSAPP = "https://wa.me/5554996395035";
const INSTAGRAM = "https://instagram.com/guiasoyala";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Guias Oyalá — Guias artesanais de axé feitas à mão" },
      {
        name: "description",
        content:
          "Guias e paramentas produzidas artesanalmente, miçanga por miçanga, respeitando tradição, fundamento e propósito. Pedidos pelo WhatsApp.",
      },
      { property: "og:title", content: "Guias Oyalá — Guias artesanais de axé feitas à mão" },
      {
        property: "og:description",
        content:
          "Peças de fundamento feitas à mão com miçangas, barro, madeira e fibras naturais. Encomendas pelo WhatsApp.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/* ---------------- helpers ---------------- */

function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, className: shown ? "reveal reveal-in" : "reveal" };
}

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const { ref, className: rc } = useReveal<HTMLDivElement>();
  return (
    <div ref={ref} className={`${rc} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

function WhatsAppLink({
  children,
  variant = "solid",
  href = WHATSAPP,
}: {
  children: React.ReactNode;
  variant?: "solid" | "ghost";
  href?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-3 rounded-sm px-9 py-4 text-[0.7rem] uppercase tracking-[0.28em] transition-all duration-500";
  const styles =
    variant === "solid"
      ? "bg-bordo text-background shadow-[0_18px_40px_-24px_var(--bordo)] hover:bg-terracota"
      : "border border-border text-foreground hover:border-terracota hover:text-bordo";
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={`${base} ${styles}`}>
      {children}
    </a>
  );
}

/* ---------------- nav ---------------- */

const NAV = [
  { label: "Início", href: "#inicio" },
  { label: "Coleção", href: "#colecao" },
  { label: "Como Comprar", href: "#como-comprar" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Dúvidas", href: "#duvidas" },
];

function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-700 ${
        solid ? "border-b border-border bg-background/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-4 md:px-14">
        <a href="#inicio" className="flex shrink-0 items-center gap-3">
          <img src={logoImg} alt="Logo Guias Oyalá" width={816} height={816} className="h-10 w-10 object-contain" />
          <span className="leading-tight">
            <span className="block font-display text-lg uppercase tracking-[0.22em]">Oyalá</span>
            <span className="eyebrow hidden text-[0.55rem] sm:block">Guias de fundamento</span>
          </span>
        </a>
        <nav className="hidden items-center gap-9 lg:flex">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-[0.66rem] uppercase tracking-[0.26em] text-muted-foreground transition-colors duration-500 hover:text-bordo"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-sm border border-border px-5 py-3 text-[0.62rem] uppercase tracking-[0.26em] text-foreground transition-colors duration-500 hover:border-terracota hover:text-bordo"
        >
          WhatsApp
        </a>
      </div>
    </header>
  );
}

/* ---------------- hero ---------------- */

function HeroSection() {
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        setOffset(Math.min(window.scrollY, window.innerHeight) * 0.16);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroImg}
          alt="Guia artesanal de miçangas em terracota, bordô e palha sobre linho cru, ao lado de barro e madeira"
          width={1600}
          height={1200}
          className="veil-out h-[122%] w-full object-cover will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        />
        <div className="absolute inset-0 bg-background/70" />
        <div className="absolute inset-x-0 top-0 h-48 bg-gradient-to-b from-background to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      <div className="relative mx-auto w-full max-w-3xl px-6 py-32 text-center">
        <span className="rule-gold rule-grow mx-auto mb-10" style={{ animationDelay: "150ms" }} />
        <span className="rise-in eyebrow block" style={{ animationDelay: "200ms" }}>
          Artesanato de axé · Brasil
        </span>
        <h1
          className="rise-in mt-8 font-display text-[2.8rem] leading-[1.06] md:text-[4.6rem]"
          style={{ animationDelay: "350ms" }}
        >
          Guias que respeitam a sua espiritualidade.
        </h1>
        <p
          className="rise-in mx-auto mt-8 max-w-xl text-base leading-relaxed text-muted-foreground"
          style={{ animationDelay: "550ms" }}
        >
          Cada guia é produzida artesanalmente, miçanga por miçanga, respeitando tradição,
          fundamento e propósito.
        </p>
        <div
          className="rise-in mt-12 flex flex-wrap justify-center gap-4"
          style={{ animationDelay: "750ms" }}
        >
          <WhatsAppLink>Fazer um pedido</WhatsAppLink>
          <a
            href="#colecao"
            className="inline-flex items-center justify-center gap-3 rounded-sm border border-border px-9 py-4 text-[0.7rem] uppercase tracking-[0.28em] transition-colors duration-500 hover:border-terracota hover:text-bordo"
          >
            Conhecer a coleção
          </a>
        </div>
      </div>

      <span className="rise-in eyebrow absolute bottom-8 left-1/2 -translate-x-1/2" style={{ animationDelay: "1000ms" }}>
        Role para descer
      </span>
    </section>
  );
}

/* ---------------- data ---------------- */

type Product = { id: string; name: string; desc: string; price: string; img: string };

const PRODUCTS: Product[] = [
  {
    id: "oxossi",
    name: "Guia de Oxóssi",
    desc: "Miçangas verdes e contas de madeira entalhada em fio de algodão cru.",
    price: "a partir de R$ 280",
    img: prodOxossi,
  },
  {
    id: "ogum",
    name: "Guia de Ogum",
    desc: "Contas azul-aço com pequenos fechos de ferro forjado à mão.",
    price: "a partir de R$ 240",
    img: prodOgum,
  },
  {
    id: "oxum",
    name: "Guia de Oxum",
    desc: "Miçangas em tom mel e sementes naturais, acabamento em bronze envelhecido.",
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
    desc: "Contas pretas e brancas opacas com miçangas de madeira clara.",
    price: "a partir de R$ 220",
    img: prodPretos,
  },
];

const STEPS = [
  { n: "01", title: "Escolha sua guia", desc: "Veja a coleção e sinta qual peça conversa com o seu caminho.", Icon: Sparkles },
  { n: "02", title: "Converse pelo WhatsApp", desc: "Conte o fundamento, o orixá e o uso — combinamos materiais e medida.", Icon: MessageCircle },
  { n: "03", title: "Produção artesanal", desc: "A peça é montada à mão, miçanga por miçanga, no tempo que ela pede.", Icon: HandHeart },
  { n: "04", title: "Envio para todo o Brasil", desc: "Embalamos com cuidado e despachamos para qualquer estado.", Icon: Package },
];

const REVIEWS = [
  {
    text: "Recebi minha guia de Oxum e me emocionei. Dá para sentir o cuidado em cada miçanga — o acabamento é impecável.",
    name: "Marina A.",
    place: "Porto Alegre, RS",
    photo: av1,
    stars: 5,
  },
  {
    text: "Atendimento respeitoso do início ao fim. Conversaram comigo sobre o fundamento antes de montar a peça.",
    name: "Pai Rodrigo de Ogum",
    place: "Caxias do Sul, RS",
    photo: av2,
    stars: 5,
  },
  {
    text: "Uso nas giras há mais de um ano e continua firme. Trabalho artesanal de altíssimo padrão.",
    name: "Juliana S.",
    place: "Curitiba, PR",
    photo: av3,
    stars: 5,
  },
  {
    text: "Encomendei o conjunto de iniciação da minha filha de santo. Chegou no prazo, embalado com muito zelo.",
    name: "Mãe Célia de Oxalá",
    place: "Salvador, BA",
    photo: av4,
    stars: 5,
  },
  {
    text: "Personalizamos as cores junto com o dirigente da casa. O resultado ficou exatamente como pedimos.",
    name: "Diego M.",
    place: "Florianópolis, SC",
    photo: av5,
    stars: 5,
  },
  {
    text: "A qualidade das contas e a firmeza do fio se destacam. Já é a terceira guia que encomendo.",
    name: "Ana Beatriz R.",
    place: "Belo Horizonte, MG",
    photo: av6,
    stars: 4,
  },
];

const FAQ = [
  {
    q: "As guias são produzidas manualmente?",
    a: "Sim. Cada peça é montada à mão, miçanga por miçanga, na bancada — sem produção em série. Os nós e fechos são conferidos um a um antes do envio.",
  },
  {
    q: "É possível personalizar?",
    a: "Sim. Trabalhamos com cores, medidas, materiais e fundamentos específicos, incluindo pedidos de terreiro, conjuntos de iniciação e obrigações, sempre em diálogo com o dirigente da casa.",
  },
  {
    q: "Qual o prazo de produção?",
    a: "Em média de 7 a 15 dias, dependendo dos materiais e da complexidade da peça. O prazo exato é combinado na conversa pelo WhatsApp.",
  },
  {
    q: "Vocês enviam para todo o Brasil?",
    a: "Sim. Enviamos para todos os estados, com embalagem protegida e código de rastreio informado assim que a peça é despachada.",
  },
  {
    q: "Como funciona o pagamento?",
    a: "O pagamento é combinado diretamente pelo WhatsApp: aceitamos PIX, transferência e cartão parcelado. A produção começa após a confirmação.",
  },
];

/* ---------------- cards ---------------- */

function ProductCard({ product }: { product: Product }) {
  const wa = `${WHATSAPP}?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name}.`)}`;
  return (
    <article className="group flex flex-col overflow-hidden rounded-sm soft-card transition-shadow duration-700 hover:shadow-[0_28px_70px_-34px_var(--bordo)]">
      <div className="relative overflow-hidden">
        <img
          src={product.img}
          alt={product.name}
          width={900}
          height={1100}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
        />
      </div>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl leading-snug">{product.name}</h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
        <span className="eyebrow mt-6 block text-terracota">{product.price}</span>
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-sm border border-border px-6 py-4 text-[0.66rem] uppercase tracking-[0.26em] transition-colors duration-500 hover:border-bordo hover:bg-bordo hover:text-background"
        >
          Solicitar no WhatsApp
        </a>
      </div>
    </article>
  );
}

function Stars({ count }: { count: number }) {
  return (
    <span className="flex items-center gap-1" aria-label={`${count} de 5 estrelas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={12}
          strokeWidth={1}
          className={i < count ? "fill-terracota text-terracota" : "text-border"}
        />
      ))}
    </span>
  );
}

type Review = (typeof REVIEWS)[number];

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="flex h-full w-[19rem] shrink-0 flex-col rounded-sm soft-card p-8 sm:w-[23rem]">
      <Stars count={r.stars} />
      <blockquote className="mt-6 flex-1 font-display text-lg leading-[1.6] italic">
        “{r.text}”
      </blockquote>
      <figcaption className="mt-8 flex items-center gap-4 border-t border-border pt-5">
        <img
          src={r.photo}
          alt={`Retrato de ${r.name}`}
          width={512}
          height={512}
          loading="lazy"
          className="h-11 w-11 rounded-full object-cover"
        />
        <span className="leading-tight">
          <span className="block text-sm text-foreground">{r.name}</span>
          <span className="eyebrow mt-1 block text-[0.58rem]">{r.place}</span>
        </span>
      </figcaption>
    </figure>
  );
}

function ReviewMarquee() {
  return (
    <div className="marquee-pause marquee-mask overflow-hidden">
      <div className="marquee-track gap-8 py-2">
        {[...REVIEWS, ...REVIEWS].map((r, i) => (
          <ReviewCard key={`${r.name}-${i}`} r={r} />
        ))}
      </div>
    </div>
  );
}

function FaqItem({ q, a, open, onToggle }: { q: string; a: string; open: boolean; onToggle: () => void }) {
  return (
    <div className="border-b border-border">
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-6 text-left"
        >
          <span className="font-display text-xl leading-snug md:text-2xl">{q}</span>
          <Plus
            size={18}
            strokeWidth={1.25}
            className={`shrink-0 text-terracota transition-transform duration-500 ${open ? "rotate-45" : ""}`}
          />
        </button>
      </h3>
      <div
        className="grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-6 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  );
}

function FloatingWhatsApp() {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar no WhatsApp: +55 54 99639-5035"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-3 rounded-full bg-bordo px-5 py-4 text-background shadow-[0_18px_40px_-16px_var(--bordo)] transition-colors duration-500 hover:bg-terracota"
    >
      <MessageCircle size={20} strokeWidth={1.4} />
      <span className="hidden text-[0.62rem] uppercase tracking-[0.26em] sm:inline">WhatsApp</span>
    </a>
  );
}

/* ---------------- page ---------------- */

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />

      <main>
        <HeroSection />

        {/* Essência */}
        <section className="border-t border-border">
          <div className="grid md:grid-cols-2">
            <div className="flex items-center px-6 py-24 md:order-1 md:px-16 md:py-36">
              <Reveal className="max-w-md">
                <span className="eyebrow">Nossa essência</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.8rem]">
                  Ancestralidade
                  <br />
                  em cada detalhe
                </h2>
                <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
                  Cada guia é produzida manualmente, respeitando fundamentos, simbolismos e
                  tradições. Não produzimos apenas acessórios. Produzimos peças carregadas de
                  significado, beleza e respeito às religiões de matriz africana.
                </p>
                <span className="rule-gold mt-10" />
              </Reveal>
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

        {/* Coleção */}
        <section id="colecao" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <Reveal className="mb-16 max-w-2xl">
              <span className="eyebrow">Coleção</span>
              <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.9rem]">
                Peças de fundamento
              </h2>
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Uma seleção de guias e paramentas produzidas sob encomenda. O valor final varia
                conforme materiais e medida.
              </p>
            </Reveal>

            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {PRODUCTS.map((p, i) => (
                <Reveal key={p.id} delay={(i % 3) * 120}>
                  <ProductCard product={p} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* O ofício */}
        <section className="border-t border-border">
          <div className="grid md:grid-cols-2">
            <img
              src={handsImg}
              alt="Mãos enfiando miçangas em um fio de algodão sobre bancada de madeira"
              width={1200}
              height={1504}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="flex items-center px-6 py-24 md:px-16 md:py-36">
              <Reveal className="max-w-md">
                <span className="eyebrow">O ofício</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.6rem]">
                  Feito uma a uma,
                  <br />
                  na bancada
                </h2>
                <dl className="mt-12 space-y-8">
                  {[
                    { t: "Matéria natural", d: "Miçangas, sementes, madeira, barro, ferro e bronze envelhecido." },
                    { t: "Sob encomenda", d: "Cada peça é conversada antes de nascer: orixá, fundamento, medida e cor." },
                    { t: "Acabamento firme", d: "Fios reforçados e nós conferidos um a um, para durar anos de uso e giras." },
                  ].map((item) => (
                    <div key={item.t} className="border-t border-border pt-5">
                      <dt className="text-sm tracking-wide text-foreground">{item.t}</dt>
                      <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.d}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Como comprar */}
        <section id="como-comprar" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <Reveal className="mb-16 max-w-2xl">
              <span className="eyebrow">Como comprar</span>
              <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.9rem]">
                Do desejo à entrega
              </h2>
            </Reveal>
            <ol className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
              {STEPS.map((step, i) => (
                <Reveal key={step.n} delay={i * 120}>
                  <li className="group flex flex-col">
                    <span className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-border text-terracota transition-colors duration-500 group-hover:border-terracota">
                      <step.Icon size={26} strokeWidth={1.25} />
                    </span>
                    <span className="font-display text-sm text-terracota">{step.n}</span>
                    <h3 className="mt-4 font-display text-xl leading-snug">{step.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                  </li>
                </Reveal>
              ))}
            </ol>
          </div>
        </section>

        {/* Avaliações */}
        <section id="avaliacoes" className="scroll-mt-24 border-t border-border bg-secondary/40">
          <div className="py-24 md:py-36">
            <div className="mx-auto mb-16 max-w-[1400px] px-6 md:px-14">
              <Reveal className="max-w-2xl">
                <span className="eyebrow">Avaliações</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.9rem]">
                  Quem já recebeu nossas guias
                </h2>
              </Reveal>
            </div>
            <ReviewMarquee />
          </div>
        </section>

        {/* Dúvidas */}
        <section id="duvidas" className="scroll-mt-24 border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
            <div className="grid gap-12 md:grid-cols-12">
              <Reveal className="md:col-span-4">
                <span className="eyebrow">Dúvidas</span>
                <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.6rem]">
                  Perguntas
                  <br />
                  frequentes
                </h2>
              </Reveal>
              <Reveal className="md:col-span-8">
                <div className="border-t border-border">
                  {FAQ.map((f, i) => (
                    <FaqItem
                      key={f.q}
                      q={f.q}
                      a={f.a}
                      open={openFaq === i}
                      onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                    />
                  ))}
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="relative border-t border-border">
          <img
            src={stillLifeImg}
            alt="Vela branca, cumbuca de barro e folhas verdes sobre pano de linho"
            width={1408}
            height={1008}
            loading="lazy"
            className="h-64 w-full object-cover md:h-[26rem]"
          />
          <div className="mx-auto max-w-[1400px] px-6 py-24 text-center md:px-14 md:py-32">
            <Reveal>
              <span className="eyebrow">Encomendas</span>
              <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl leading-tight md:text-[3rem]">
                A conversa começa no WhatsApp
              </h2>
              <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
                Conte o fundamento, o orixá e o uso da peça. Prazo, materiais e valores são
                combinados na conversa.
              </p>
              <div className="mt-12 flex flex-wrap justify-center gap-4">
                <WhatsAppLink>Fazer um pedido</WhatsAppLink>
                <WhatsAppLink variant="ghost">Tirar uma dúvida</WhatsAppLink>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-16 md:grid-cols-3 md:px-14 md:py-20">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={logoImg}
                alt="Logo Guias Oyalá"
                width={816}
                height={816}
                loading="lazy"
                className="h-10 w-10 object-contain"
              />
              <span className="font-display text-xl uppercase tracking-[0.2em]">Guias Oyalá</span>
            </div>
            <span className="rule-gold mt-6" />
            <p className="mt-6 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Produzindo guias artesanais com respeito à ancestralidade.
            </p>
          </div>

          <div>
            <span className="eyebrow">Contato</span>
            <ul className="mt-6 space-y-4">
              <li>
                <a
                  href={WHATSAPP}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo"
                >
                  <MessageCircle size={16} strokeWidth={1.3} className="text-terracota" />
                  +55 54 99639-5035
                </a>
              </li>
              <li>
                <a
                  href={INSTAGRAM}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo"
                >
                  <Instagram size={16} strokeWidth={1.3} className="text-terracota" />
                  @guiasoyala
                </a>
              </li>
            </ul>
          </div>

          <div>
            <span className="eyebrow">Navegação</span>
            <ul className="mt-6 space-y-3">
              {NAV.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border">
          <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-14">
            <span className="eyebrow">Artesanato de axé · Brasil</span>
            <span className="eyebrow">© {new Date().getFullYear()} Guias Oyalá</span>
          </div>
        </div>
      </footer>

      <FloatingWhatsApp />
    </div>
  );
}
