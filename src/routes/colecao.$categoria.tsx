import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, getCategory, productsOf, type Subcategory } from "@/data/catalog";
import { ProductGrid, Reveal, SectionDivider, SiteLayout } from "@/components/site";

export const Route = createFileRoute("/colecao/$categoria")({
  loader: ({ params }) => {
    const category = getCategory(params.categoria);
    if (!category) throw notFound();
    return { category };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Linha não encontrada — Guias Oyalá" }, { name: "robots", content: "noindex" }] };
    }
    const { category } = loaderData;
    const title = `${category.label} — Coleção Guias Oyalá`;
    return {
      meta: [
        { title },
        { name: "description", content: category.intro },
        { property: "og:title", content: title },
        { property: "og:description", content: category.intro },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: CategoriaPage,
  notFoundComponent: CategoriaNotFound,
});

function CategoriaNotFound() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1400px] px-6 py-40 text-center md:px-14">
        <span className="eyebrow">Coleção</span>
        <h1 className="mt-6 font-display text-4xl">Linha não encontrada</h1>
        <Link to="/colecao" className="site-button site-button-secondary mt-10">
          Ver todas as linhas
          <ArrowRight size={16} strokeWidth={1.6} />
        </Link>
      </section>
    </SiteLayout>
  );
}

function CategoriaPage() {
  const { category } = Route.useLoaderData();
  const subs = category.subcategories ?? [];
  const [active, setActive] = useState(subs[0]?.id ?? "");
  const products = productsOf(category.id, subs.length ? active : undefined);

  return (
    <SiteLayout>
      {/* banner */}
      <section className="bg-background pt-32 md:pt-40">
        <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-6 pb-24 md:grid-cols-2 md:gap-20 md:px-14 md:pb-32">
          <Reveal>
            <nav aria-label="Trilha" className="eyebrow flex flex-wrap items-center gap-3">
              <Link to="/" className="transition-colors duration-300 hover:text-primary">Início</Link>
              <span aria-hidden="true" className="h-px w-3 bg-gold" />
              <Link to="/colecao" className="transition-colors duration-300 hover:text-primary">Coleção</Link>
              <span aria-hidden="true" className="h-px w-3 bg-gold" />
              <span className="text-primary">{category.label}</span>
            </nav>
            <span className="eyebrow mt-10 block">{category.eyebrow}</span>
            <h1 className="rise-in mt-6 font-display text-[2.6rem] leading-[1.06] md:text-[3.8rem]">
              {category.label}
            </h1>
            <p className="mt-8 max-w-lg text-sm leading-relaxed text-muted-foreground">{category.intro}</p>
            <span className="rule-gold mt-10" />
          </Reveal>
          <Reveal>
            <div className="overflow-hidden rounded-2xl shadow-[0_24px_60px_-36px_var(--foreground)]">
              <img
                src={category.cover}
                alt={`Peças da linha ${category.label}`}
                width={1600}
                height={1000}
                className="veil-out h-64 w-full object-cover sm:h-80 md:aspect-[4/3] md:h-auto"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* navegação entre linhas */}
      <section className="relative bg-section">
        <SectionDivider />
        <div className="mx-auto flex max-w-[1400px] snap-x gap-3 overflow-x-auto px-6 py-8 md:px-14">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/colecao/$categoria"
              params={{ categoria: c.id }}
              className={`shrink-0 snap-start rounded-full border px-6 py-3 text-[0.62rem] uppercase tracking-[0.22em] transition-all duration-300 ${
                c.id === category.id
                  ? "border-primary bg-primary text-primary-foreground shadow-sm"
                  : "border-border bg-background/45 text-muted-foreground hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section className="relative bg-background">
        <SectionDivider />
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-32">
          {subs.length > 0 && (
            <div
              role="tablist"
              aria-label="Subcategorias"
              className="-mx-6 mb-14 flex snap-x gap-3 overflow-x-auto px-6 pb-3 md:mx-0 md:flex-wrap md:px-0"
            >
              {subs.map((s: Subcategory) => {
                const isActive = s.id === active;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActive(s.id)}
                    className={`shrink-0 snap-start rounded-full border px-6 py-3 text-[0.62rem] uppercase tracking-[0.22em] transition-all duration-300 ${
                      isActive
                        ? "border-secondary bg-secondary text-secondary-foreground shadow-sm"
                        : "border-border text-muted-foreground hover:-translate-y-0.5 hover:border-secondary hover:text-secondary"
                    }`}
                  >
                    {s.label}
                  </button>
                );
              })}
            </div>
          )}

          <ProductGrid products={products} animationKey={`${category.id}-${active}`} />
        </div>
      </section>
    </SiteLayout>
  );
}
