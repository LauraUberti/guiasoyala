import { useState } from "react";
import { CATALOG, type Category, type Product } from "@/data/catalog";

const WHATSAPP = "https://wa.me/5554996395035";

function ProductCard({ product }: { product: Product }) {
  const wa = `${WHATSAPP}?text=${encodeURIComponent(`Olá! Tenho interesse na ${product.name}.`)}`;
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm soft-card transition-shadow duration-700 hover:shadow-[0_28px_70px_-34px_var(--bordo)]">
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
          Solicitar pelo WhatsApp
        </a>
      </div>
    </article>
  );
}

function ProductGrid({ products, animationKey }: { products: Product[]; animationKey: string }) {
  return (
    <div key={animationKey} className="grid animate-fade-in gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}

function SubcategoryTabs({
  items,
  active,
  onSelect,
}: {
  items: { id: string; label: string }[];
  active: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div
      role="tablist"
      aria-label="Subcategorias"
      className="-mx-6 mb-14 flex snap-x gap-3 overflow-x-auto px-6 pb-2 md:mx-0 md:flex-wrap md:px-0"
    >
      {items.map((item) => {
        const isActive = item.id === active;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onSelect(item.id)}
            className={`shrink-0 snap-start rounded-sm border px-6 py-3 text-[0.62rem] uppercase tracking-[0.24em] transition-all duration-500 ${
              isActive
                ? "border-bordo bg-bordo text-background shadow-[0_16px_36px_-24px_var(--bordo)]"
                : "border-border text-muted-foreground hover:border-terracota hover:text-bordo"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

function CategorySection({ category }: { category: Category }) {
  const subs = category.subcategories ?? [];
  const [active, setActive] = useState(subs[0]?.id ?? "");
  const current = subs.find((s) => s.id === active) ?? subs[0];
  const products = subs.length ? (current?.products ?? []) : (category.products ?? []);

  return (
    <section
      id={`colecao-${category.id}`}
      className="scroll-mt-24 border-t border-border"
      aria-labelledby={`titulo-${category.id}`}
    >
      <div className="mx-auto max-w-[1400px] px-6 py-20 md:px-14 md:py-28">
        <div className="mb-12 max-w-2xl">
          <span className="eyebrow">{category.eyebrow}</span>
          <h3
            id={`titulo-${category.id}`}
            className="mt-6 font-display text-3xl leading-tight md:text-[2.6rem]"
          >
            {category.label}
          </h3>
          <p className="mt-5 text-sm leading-relaxed text-muted-foreground">{category.intro}</p>
          <span className="rule-gold mt-8" />
        </div>

        {subs.length > 0 && (
          <SubcategoryTabs items={subs} active={active} onSelect={setActive} />
        )}

        {products.length > 0 ? (
          <ProductGrid products={products} animationKey={`${category.id}-${active}`} />
        ) : (
          <p className="text-sm text-muted-foreground">
            Peças desta linha são montadas sob encomenda — fale conosco pelo WhatsApp.
          </p>
        )}
      </div>
    </section>
  );
}

export function Collection() {
  return (
    <div id="colecao" className="scroll-mt-24">
      <section className="border-t border-border">
        <div className="mx-auto max-w-[1400px] px-6 pt-24 pb-4 md:px-14 md:pt-36">
          <div className="max-w-2xl">
            <span className="eyebrow">Coleção</span>
            <h2 className="mt-6 font-display text-3xl leading-tight md:text-[2.9rem]">
              Peças de fundamento
            </h2>
            <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
              Nossa coleção é organizada por linha e por fundamento. Escolha a categoria e, quando
              houver, a subcategoria — o valor final varia conforme materiais e medida.
            </p>
          </div>
          <nav aria-label="Categorias" className="mt-10 flex flex-wrap gap-3">
            {CATALOG.map((c) => (
              <a
                key={c.id}
                href={`#colecao-${c.id}`}
                className="rounded-sm border border-border px-6 py-3 text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-500 hover:border-terracota hover:text-bordo"
              >
                {c.label}
              </a>
            ))}
          </nav>
        </div>
      </section>

      {CATALOG.map((category) => (
        <CategorySection key={category.id} category={category} />
      ))}
    </div>
  );
}