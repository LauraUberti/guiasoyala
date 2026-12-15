import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Sparkles, MessageCircle, HandHeart, Package, Plus, ArrowRight } from "lucide-react";
import heroImg from "@/assets/hero-new.jpg";
import handsImg from "@/assets/hands.jpg";
import essenceImg from "@/assets/essence.jpg";
import av1 from "@/assets/av-1.jpg";
import av2 from "@/assets/av-2.jpg";
import av3 from "@/assets/av-3.jpg";
import av4 from "@/assets/av-4.jpg";
import av5 from "@/assets/av-5.jpg";
import av6 from "@/assets/av-6.jpg";
import { CategoryCards } from "@/components/category-cards";
import { Reveal, SectionDivider, SiteLayout, Stars, WhatsAppLink } from "@/components/site";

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
    <section id="inicio" className="relative flex min-h-[100svh] items-center overflow-hidden bg-background">
      <div className="absolute inset-0 overflow-hidden">
        <img
          src={heroImg}
          alt="Guia artesanal de miçangas em terracota, bordô e palha sobre linho cru, ao lado de barro e madeira"
          width={1600}
          height={1200}
          className="veil-out h-[122%] w-full object-cover will-change-transform"
          style={{ transform: `translate3d(0, ${offset}px, 0)` }}
        />
        <div className="absolute inset-0 bg-background/78" />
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
          <Link to="/colecao" className="site-button site-button-secondary">
            Conhecer a coleção
            <ArrowRight size={17} strokeWidth={1.6} />
          </Link>
        </div>
      </div>

      <span
        className="rise-in eyebrow absolute bottom-8 left-1/2 -translate-x-1/2"
        style={{ animationDelay: "1000ms" }}
      >
        Role para descer
      </span>
    </section>
  );
}

/* ---------------- dados ---------------- */

const STEPS = [
  { n: "01", title: "Escolha sua guia", desc: "Veja a coleção e sinta qual peça conversa com o seu caminho.", Icon: Sparkles },
  { n: "02", title: "Converse pelo WhatsApp", desc: "Conte o fundamento, o orixá e o uso — combinamos materiais e medida.", Icon: MessageCircle },
  { n: "03", title: "Produção artesanal", desc: "A peça é montada à mão, miçanga por miçanga, no tempo que ela pede.", Icon: HandHeart },
  { n: "04", title: "Envio para todo o Brasil", desc: "Embalamos com cuidado e despachamos para qualquer estado.", Icon: Package },
];

const REVIEWS = [
  { text: "Recebi minha guia de Oxum e me emocionei. Dá para sentir o cuidado em cada miçanga — o acabamento é impecável.", name: "Marina A.", place: "Porto Alegre, RS", photo: av1, stars: 5 },
  { text: "Atendimento respeitoso do início ao fim. Conversaram comigo sobre o fundamento antes de montar a peça.", name: "Pai Rodrigo de Ogum", place: "Caxias do Sul, RS", photo: av2, stars: 5 },
  { text: "Uso nas giras há mais de um ano e continua firme. Trabalho artesanal de altíssimo padrão.", name: "Juliana S.", place: "Curitiba, PR", photo: av3, stars: 5 },
  { text: "Encomendei o conjunto de iniciação da minha filha de santo. Chegou no prazo, embalado com muito zelo.", name: "Mãe Célia de Oxalá", place: "Salvador, BA", photo: av4, stars: 5 },
  { text: "Personalizamos as cores junto com o dirigente da casa. O resultado ficou exatamente como pedimos.", name: "Diego M.", place: "Florianópolis, SC", photo: av5, stars: 5 },
  { text: "A qualidade das contas e a firmeza do fio se destacam. Já é a terceira guia que encomendo.", name: "Ana Beatriz R.", place: "Belo Horizonte, MG", photo: av6, stars: 4 },
];

const FAQ = [
  { q: "As guias são produzidas manualmente?", a: "Sim. Cada peça é montada à mão, miçanga por miçanga, na bancada — sem produção em série. Os nós e fechos são conferidos um a um antes do envio." },
  { q: "É possível personalizar?", a: "Sim. Trabalhamos com cores, medidas, materiais e fundamentos específicos, incluindo pedidos de terreiro, conjuntos de iniciação e obrigações, sempre em diálogo com o dirigente da casa." },
  { q: "Qual o prazo de produção?", a: "Em média de 7 a 15 dias, dependendo dos materiais e da complexidade da peça. O prazo exato é combinado na conversa pelo WhatsApp." },
  { q: "Vocês enviam para todo o Brasil?", a: "Sim. Enviamos para todos os estados, com embalagem protegida e código de rastreio informado assim que a peça é despachada." },
  { q: "Como funciona o pagamento?", a: "O pagamento é combinado diretamente pelo WhatsApp: aceitamos PIX, transferência e cartão parcelado. A produção começa após a confirmação." },
];

type Review = (typeof REVIEWS)[number];

function ReviewCard({ r }: { r: Review }) {
  return (
    <figure className="flex h-full w-[19rem] shrink-0 flex-col rounded-2xl soft-card p-8 sm:w-[23rem]">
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
          className="h-11 w-11 rounded-full object-cover ring-1 ring-gold/40"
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
          className="flex w-full cursor-pointer items-center justify-between gap-6 py-7 text-left"
        >
          <span className="font-display text-xl leading-snug md:text-2xl">{q}</span>
          <Plus
            size={18}
            strokeWidth={1.25}
            className={`shrink-0 text-gold transition-transform duration-500 ${open ? "rotate-45" : ""}`}
          />
        </button>
      </h3>
      <div
        className="grid transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ gridTemplateRows: open ? "1fr" : "0fr", opacity: open ? 1 : 0 }}
      >
        <div className="overflow-hidden">
          <p className="max-w-2xl pb-7 text-sm leading-relaxed text-muted-foreground">{a}</p>
        </div>
      </div>
    </div>
  );
}

const MARQUEE_WORDS = ["Guias Oyalá", "Feitas à mão", "Fundamento", "Axé", "Respeito", "Exclusividade"];

function MarqueeBanner() {
  return (
    <div className="marquee-mask overflow-hidden border-y border-border bg-background py-7">
      <div className="marquee-track gap-10">
        {[...Array(2)].flatMap((_, rep) =>
          MARQUEE_WORDS.map((word, i) => (
            <span
              key={`${rep}-${word}-${i}`}
              className="flex shrink-0 items-center gap-10 font-display text-2xl uppercase tracking-[0.15em] text-primary md:text-3xl"
            >
              {word}
              <span aria-hidden="true" className="flex items-center gap-1">
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
                <span className="h-2 w-2 rounded-full bg-gold" />
                <span className="h-1.5 w-1.5 rounded-full bg-gold" />
              </span>
            </span>
          )),
        )}
      </div>
    </div>
  );
}

/* ---------------- página ---------------- */

function Index() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <SiteLayout>
      <HeroSection />

      {/* Essência */}
      <section className="relative bg-section">
        <SectionDivider />
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:px-14 md:py-36">
          <Reveal className="max-w-lg md:order-1">
            <span className="eyebrow">Nossa essência</span>
            <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.8rem]">
              Ancestralidade
              <br />
              em cada detalhe
            </h2>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Cada guia é produzida manualmente, respeitando fundamentos, simbolismos e tradições.
            </p>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Não produzimos apenas guias, produzimos A SUA guia, com todo amor, axé e respeito pelos seus!
            </p>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              Venha conversar conosco pelo WhatsApp, traga a essência que deseja e vamos juntos criar a peça que vai te acompanhar em sua caminhada espiritual.
            </p>
            <span className="rule-gold mt-10" />
          </Reveal>
          <Reveal className="md:order-2">
            <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_-36px_var(--foreground)]">
              <img
                src={essenceImg}
                alt="Mãos montando guia artesanal com miçangas sobre esteira de palha"
                width={1200}
                height={2181}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80 md:aspect-[4/3] md:h-auto"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* Destaque da coleção */}
      <section id="colecao" className="relative scroll-mt-24 bg-background">
        <SectionDivider />
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-36">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">Coleção</span>
            <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.9rem]">
              Conheça nossa coleção
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Quatro linhas de trabalho, cada uma com seu fundamento. Escolha uma para ver as peças
              disponíveis.
            </p>
          </Reveal>

          <CategoryCards />

          <Reveal className="mt-16">
            <Link to="/colecao" className="site-button site-button-secondary">
              Ver a coleção completa
              <ArrowRight size={17} strokeWidth={1.6} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* O ofício */}
      <section className="relative bg-section">
        <SectionDivider />
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 py-24 md:grid-cols-2 md:gap-20 md:px-14 md:py-36">
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_-36px_var(--foreground)]">
              <img
                src={handsImg}
                alt="Mãos enfiando miçangas em um fio de algodão sobre bancada de madeira"
                width={1000}
                height={1104}
                loading="lazy"
                className="h-64 w-full object-cover sm:h-80 md:aspect-[4/3] md:h-auto"
              />
            </div>
          </Reveal>
          <Reveal className="max-w-lg">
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
      </section>

      {/* Como comprar */}
      <section id="como-comprar" className="relative scroll-mt-24 bg-background">
        <SectionDivider />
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
                  <span className="mb-8 inline-flex h-16 w-16 items-center justify-center rounded-full border border-gold/50 bg-section text-gold transition-transform duration-300 group-hover:-translate-y-1">
                    <step.Icon size={26} strokeWidth={1.25} />
                  </span>
                  <span className="font-display text-sm text-primary">{step.n}</span>
                  <h3 className="mt-4 font-display text-xl leading-snug">{step.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.desc}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Avaliações */}
      <section id="avaliacoes" className="relative scroll-mt-24 bg-section">
        <SectionDivider />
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
      <section id="duvidas" className="relative scroll-mt-24 bg-background">
        <SectionDivider />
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

      <section className="relative bg-section">
        <SectionDivider />
        <MarqueeBanner />
        <div className="mx-auto max-w-[1400px] px-6 py-24 text-center md:px-14 md:py-36">
          <Reveal>
            <span className="eyebrow">Encomendas</span>
            <h2 className="mx-auto mt-6 max-w-2xl font-display text-3xl leading-tight md:text-[3rem]">
              A conversa começa no WhatsApp
            </h2>
            <p className="mx-auto mt-6 max-w-md text-sm leading-relaxed text-muted-foreground">
              Conte o fundamento, o orixá e o uso da peça. Prazo, materiais e valores são combinados
              na conversa.
            </p>
            <div className="mt-12 flex flex-wrap justify-center gap-4">
              <WhatsAppLink>Fazer um pedido</WhatsAppLink>
              <WhatsAppLink variant="secondary">Tirar uma dúvida</WhatsAppLink>
            </div>
          </Reveal>
        </div>
      </section>
    </SiteLayout>
  );
}
