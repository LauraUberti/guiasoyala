import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getCategory, getProduct, productsOf } from "@/data/catalog";
import { ProductCard, Reveal, SectionDivider, SiteLayout, waLink } from "@/components/site";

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
        <Link to="/colecao" className="site-button site-button-secondary mt-10">
          Ver a coleção
          <ArrowRight size={16} strokeWidth={1.6} />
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
      <section className="bg-background pt-32 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 md:px-14">
          <nav aria-label="Trilha" className="eyebrow flex flex-wrap items-center gap-3">
            <Link to="/" className="transition-colors duration-300 hover:text-primary">Início</Link>
            <span aria-hidden="true" className="h-px w-3 bg-gold" />
            <Link to="/colecao" className="transition-colors duration-300 hover:text-primary">Coleção</Link>
            {category && (
              <>
                <span aria-hidden="true" className="h-px w-3 bg-gold" />
                <Link
                  to="/colecao/$categoria"
                  params={{ categoria: category.id }}
                  className="transition-colors duration-300 hover:text-primary"
                >
                  {category.label}
                </Link>
              </>
            )}
          </nav>
        </div>
      </section>

      <section className="bg-background">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-14 md:grid-cols-2 md:gap-20 md:px-14 md:py-20">
          {/* galeria */}
          <div>
            <div className="overflow-hidden rounded-2xl soft-card">
              <img
                key={img}
                src={product.images[img]}
                alt={`${product.name} — imagem ${img + 1}`}
                width={1200}
                height={1500}
                className="animate-fade-in h-[26rem] w-full object-cover sm:h-[32rem] md:aspect-[4/5] md:h-auto"
              />
            </div>
            {product.images.length > 1 && (
              <div className="mt-5 flex gap-4">
                {product.images.map((src: string, i: number) => (
                  <button
                    key={src + i}
                    type="button"
                    onClick={() => setImg(i)}
                    aria-label={`Ver imagem ${i + 1}`}
                    aria-current={i === img}
                    className={`overflow-hidden rounded-xl border-2 transition-all duration-300 ${
                      i === img ? "border-primary" : "border-transparent hover:border-gold"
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
            <span className="eyebrow text-primary">{category?.eyebrow}</span>
            <h1 className="mt-6 font-display text-[2.2rem] leading-[1.1] md:text-[3rem]">
              {product.name}
            </h1>
            <span className="mt-6 font-display text-2xl text-primary">{product.price}</span>
            <span className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-border bg-section px-5 py-2.5 text-[0.58rem] uppercase tracking-[0.22em] text-muted-foreground">
              <span className={`h-1.5 w-1.5 rounded-full ${product.available ? "bg-secondary" : "bg-border"}`} />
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
              className="site-button site-button-primary mt-12 w-full"
            >
              <MessageCircle size={18} strokeWidth={1.6} />
              Solicitar pelo WhatsApp
            </a>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="relative bg-section">
          <SectionDivider />
          <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-32">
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
