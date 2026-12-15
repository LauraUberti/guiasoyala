import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { Reveal } from "@/components/site";

export function CategoryCards() {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {CATEGORIES.map((c, i) => {
        const count = PRODUCTS.filter((p) => p.category === c.id).length;
        return (
          <Reveal key={c.id} delay={i * 100}>
            <Link
              to="/colecao/$categoria"
              params={{ categoria: c.id }}
              className="group flex h-full flex-col overflow-hidden rounded-2xl soft-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_-34px_var(--foreground)]"
            >
              <div className="overflow-hidden">
                <img
                  src={c.cover}
                  alt={`Peças da linha ${c.label}`}
                  width={1200}
                  height={900}
                  loading="lazy"
                  className="aspect-[16/11] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
              </div>
              <div className="flex flex-1 flex-col p-6 md:p-7">
                <span className="eyebrow text-primary">
                  {count} {count === 1 ? "peça" : "peças"}
                </span>
                <h3 className="mt-4 font-display text-2xl leading-tight md:text-[1.7rem]">{c.label}</h3>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-muted-foreground">{c.intro}</p>
                <span className="mt-8 inline-flex items-center gap-3 text-[0.62rem] uppercase tracking-[0.24em] text-primary">
                  Ver linha
                  <ArrowRight size={15} strokeWidth={1.5} className="text-gold transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </Link>
          </Reveal>
        );
      })}
    </div>
  );
}
