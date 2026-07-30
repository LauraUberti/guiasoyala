import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { CATEGORIES, getCategory, productsOf, type Subcategory } from "@/data/catalog";
import { ProductGrid, Reveal, SiteLayout } from "@/components/site";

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
        <Link
          to="/colecao"
          className="mt-10 inline-flex rounded-sm border border-border px-8 py-4 text-[0.66rem] uppercase tracking-[0.26em] transition-colors duration-500 hover:border-terracota hover:text-bordo"
        >
          Ver todas as linhas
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
      <section className="relative border-b border-border">
        <div className="relative h-[46vh] min-h-[20rem] overflow-hidden">
          <img
            src={category.cover}
            alt={`Peças da linha ${category.label}`}
            width={1600}
            height={1000}
            className="veil-out h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-background/72" />
          <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-background to-transparent" />
          <div className="absolute inset-0 flex items-end">
            <div className="mx-auto w-full max-w-[1400px] px-6 pb-12 md:px-14 md:pb-16">
              <nav aria-label="Trilha" className="eyebrow flex flex-wrap items-center gap-3">
                <Link to="/" className="transition-colors duration-500 hover:text-bordo">
                  Início
                </Link>
                <span className="text-terracota">/</span>
                <Link to="/colecao" className="transition-colors duration-500 hover:text-bordo">
                  Coleção
                </Link>
                <span className="text-terracota">/</span>
                <span className="text-bordo">{category.label}</span>
              </nav>
              <h1 className="rise-in mt-6 font-display text-[2.4rem] leading-[1.06] md:text-[3.6rem]">
                {category.label}
              </h1>
            </div>
          </div>
        </div>
      </section>

      {/* navegação entre linhas */}
      <section className="border-b border-border">
        <div className="mx-auto flex max-w-[1400px] snap-x gap-3 overflow-x-auto px-6 py-5 md:px-14">
          {CATEGORIES.map((c) => (
            <Link
              key={c.id}
              to="/colecao/$categoria"
              params={{ categoria: c.id }}
              className={`shrink-0 snap-start rounded-sm border px-6 py-3 text-[0.62rem] uppercase tracking-[0.24em] transition-all duration-500 ${
                c.id === category.id
                  ? "border-terracota text-bordo"
                  : "border-border text-muted-foreground hover:border-terracota hover:text-bordo"
              }`}
            >
              {c.label}
            </Link>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-14 md:py-28">
          <Reveal className="mb-12 max-w-2xl">
            <span className="eyebrow">{category.eyebrow}</span>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">{category.intro}</p>
            <span className="rule-gold mt-8" />
          </Reveal>

          {subs.length > 0 && (
            <div
              role="tablist"
              aria-label="Subcategorias"
              className="-mx-6 mb-14 flex snap-x gap-3 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0"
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
                    className={`shrink-0 snap-start rounded-sm border px-6 py-3 text-[0.62rem] uppercase tracking-[0.24em] transition-all duration-500 ${
                      isActive
                        ? "border-bordo bg-bordo text-background shadow-[0_16px_36px_-24px_var(--bordo)]"
                        : "border-border text-muted-foreground hover:border-terracota hover:text-bordo"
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
