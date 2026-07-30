import { createFileRoute, Link } from "@tanstack/react-router";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { Reveal, SiteLayout } from "@/components/site";

export const Route = createFileRoute("/colecao/")({
  head: () => ({
    meta: [
      { title: "Coleção — Guias Oyalá | Umbanda, Pombagiras, Exus e Orixás" },
      {
        name: "description",
        content:
          "Conheça a coleção Guias Oyalá organizada por linha: Umbanda, Pombagiras, Exus e Orixás. Guias artesanais feitas à mão sob encomenda.",
      },
      { property: "og:title", content: "Coleção — Guias Oyalá" },
      {
        property: "og:description",
        content: "Guias artesanais organizadas por linha e fundamento: Umbanda, Pombagiras, Exus e Orixás.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ColecaoIndex,
});

function ColecaoIndex() {
  return (
    <SiteLayout>
      <section className="border-b border-border pt-32 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 pb-16 md:px-14 md:pb-24">
          <Reveal className="max-w-2xl">
            <span className="eyebrow">Coleção</span>
            <h1 className="mt-6 font-display text-[2.4rem] leading-[1.08] md:text-[3.6rem]">
              Peças de fundamento
            </h1>
            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">
              A coleção é organizada por linha e por fundamento. Escolha uma categoria para ver as
              peças disponíveis — o valor final varia conforme materiais e medida.
            </p>
            <span className="rule-gold mt-10" />
          </Reveal>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-14 md:py-28">
          <CategoryCards />
        </div>
      </section>
    </SiteLayout>
  );
}

export function CategoryCards() {
  return (
    <div className="grid gap-8 sm:grid-cols-2">
      {CATEGORIES.map((c, i) => {
        const count = PRODUCTS.filter((p) => p.category === c.id).length;
        return (
          <Reveal key={c.id} delay={i * 100}>
            <Link
              to="/colecao/$categoria"
              params={{ categoria: c.id }}
              className="group flex h-full flex-col overflow-hidden rounded-sm soft-card transition-shadow duration-700 hover:shadow-[0_28px_70px_-34px_var(--bordo)]"
            >
              <div className="overflow-hidden">
                <img
                  src={c.cover}
                  alt={`Peças da linha ${c.label}`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]"
                />
              </div>
              <div className="flex flex-1 flex-col p-8 md:p-10">
                <span className="eyebrow text-terracota">
                  {count} {count === 1 ? "peça" : "peças"}
                </span>
                <h3 className="mt-4 font-display text-3xl leading-tight md:text-[2.2rem]">{c.label}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>
                <span className="mt-8 inline-flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.26em] text-bordo">
                  Ver linha
                  <span className="block h-px w-8 bg-terracota transition-all duration-500 group-hover:w-14" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
