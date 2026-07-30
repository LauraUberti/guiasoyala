import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { getCategory, getProduct, productsOf } from "@/data/catalog";
import { ProductCard, Reveal, SiteLayout, waLink } from "@/components/site";

export const Route = createFileRoute("/produto/$produtoId")({
  loader: ({ params }) => {
    const product = getProduct(params.produtoId);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Peça não encontrada — Guias Oyalá" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const title = `${product.name} — Guias Oyalá`;
    return {
      meta: [
        { title },
        { name: "description", content: product.desc },
        { property: "og:title", content: title },
        { property: "og:description", content: product.desc },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: ProdutoPage,
  notFoundComponent: ProdutoNotFound,
});

function ProdutoNotFound() {
  return (
    <SiteLayout>
      <section className="mx-auto max-w-[1400px] px-6 py-40 text-center md:px-14">
        <span className="eyebrow">Coleção</span>
        <h1 className="mt-6 font-display text-4xl">Peça não encontrada</h1>
        <Link
          to="/colecao"
          className="mt-10 inline-flex rounded-sm border border-border px-8 py-4 text-[0.66rem] uppercase tracking-[0.26em] transition-colors duration-500 hover:border-terracota hover:text-bordo"
        >
          Ver a coleção
        </Link>
      </section>
    </SiteLayout>
  );
}

function ProdutoPage() {
  const { product } = Route.useLoaderData();
  const [img, setImg] = useState(0);
  const category = getCategory(product.category);
  const related = productsOf(product.category, product.subcategory)
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  return (
    <SiteLayout>
      <section className="pt-28 md:pt-36">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <nav aria-label="Trilha" className="eyebrow flex flex-wrap items-center gap-3">
            <Link to="/" className="transition-colors duration-500 hover:text-bordo">
              Início
            </Link>
            <span className="text-terracota">/</span>
            <Link to="/colecao" className="transition-colors duration-500 hover:text-bordo">
              Coleção
            </Link>
            {category && (
              <>
                <span className="text-terracota">/</span>
                <Link
                  to="/colecao/$categoria"
                  params={{ categoria: category.id }}
                  className="transition-colors duration-500 hover:text-bordo"
                >
                  {category.label}
                </Link>
              </>
            )}
          </nav>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-12 md:grid-cols-2 md:gap-16 md:px-14 md:py-16">
          {/* galeria */}
          <div>
            <div className="overflow-hidden rounded-sm soft-card">
              <img
                key={img}
                src={product.images[img]}
                alt={`${product.name} — imagem ${img + 1}`}
                width={1200}
                height={1500}
                className="animate-fade-in aspect-[4/5] w-full object-cover"
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-4 flex gap-4">
                {product.images.map((src: string, i: number) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setImg(i)}
                    aria-label={`Ver imagem ${i + 1}`}
                    aria-current={i === img}
                    className={`overflow-hidden rounded-sm border transition-all duration-500 ${
                      i === img ? "border-bordo" : "border-border hover:border-terracota"
                    }`}
                  >
                    <img
                      src={src}
                      alt=""
                      width={300}
                      height={375}
                      loading="lazy"
                      className="h-20 w-16 object-cover sm:h-24 sm:w-20"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* informações */}
          <div className="flex flex-col">
            <span className="eyebrow text-terracota">{category?.eyebrow}</span>
            <h1 className="mt-6 font-display text-[2.2rem] leading-[1.1] md:text-[3rem]">
              {product.name}
            </h1>
            <span className="mt-6 font-display text-2xl text-bordo">{product.price}</span>
            <span className="mt-4 inline-flex w-fit items-center gap-2 rounded-sm border border-border px-4 py-2 text-[0.58rem] uppercase tracking-[0.24em] text-muted-foreground">
              <span
                className={`h-1.5 w-1.5 rounded-full ${product.available ? "bg-terracota" : "bg-border"}`}
              />
              {product.available ? "Disponível sob encomenda" : "Indisponível no momento"}
            </span>

            <span className="rule-gold mt-8" />

            <p className="mt-8 text-sm leading-relaxed text-muted-foreground">{product.longDesc}</p>

            <dl className="mt-10 space-y-6">
              <div className="border-t border-border pt-5">
                <dt className="text-sm tracking-wide text-foreground">Materiais utilizados</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {product.materials.join(" · ")}
                </dd>
              </div>
              <div className="border-t border-border pt-5">
                <dt className="text-sm tracking-wide text-foreground">Prazo de produção</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {product.productionTime}
                </dd>
              </div>
              <div className="border-t border-border pt-5">
                <dt className="text-sm tracking-wide text-foreground">Informações importantes</dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted-foreground">{product.notes}</dd>
              </div>
            </dl>

            <a
              href={waLink(`Olá! Tenho interesse na ${product.name} (${product.price}).`)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 inline-flex w-full items-center justify-center gap-3 rounded-sm bg-bordo px-9 py-6 text-[0.72rem] uppercase tracking-[0.28em] text-background shadow-[0_18px_40px_-24px_var(--bordo)] transition-colors duration-500 hover:bg-terracota"
            >
              Solicitar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="border-t border-border">
          <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-14 md:py-28">
            <Reveal className="mb-12 max-w-2xl">
              <span className="eyebrow">Também nesta linha</span>
              <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.4rem]">
                Outras peças
              </h2>
            </Reveal>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}
    </SiteLayout>
  );
}
