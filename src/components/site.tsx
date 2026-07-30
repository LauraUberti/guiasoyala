import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { MessageCircle, Instagram, Star } from "lucide-react";
import logoImg from "@/assets/logo.png";
import type { Product } from "@/data/catalog";

export const WHATSAPP = "https://wa.me/5554996395035";
export const INSTAGRAM = "https://instagram.com/guiasoyala";

export function waLink(text?: string) {
  return text ? `${WHATSAPP}?text=${encodeURIComponent(text)}` : WHATSAPP;
}

/* ---------------- animação ---------------- */

export function useReveal<T extends HTMLElement>() {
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

export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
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

/* ---------------- botões ---------------- */

export function WhatsAppLink({
  children,
  variant = "solid",
  href = WHATSAPP,
  className = "",
}: {
  children: ReactNode;
  variant?: "solid" | "ghost";
  href?: string;
  className?: string;
}) {
  const base =
    "inline-flex items-center justify-center gap-3 rounded-sm px-9 py-4 text-[0.7rem] uppercase tracking-[0.28em] transition-all duration-500";
  const styles =
    variant === "solid"
      ? "bg-bordo text-background shadow-[0_18px_40px_-24px_var(--bordo)] hover:bg-terracota"
      : "border border-border text-foreground hover:border-terracota hover:text-bordo";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${styles} ${className}`}
    >
      {children}
    </a>
  );
}

export function Stars({ count }: { count: number }) {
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

/* ---------------- header ---------------- */

const linkClass =
  "text-[0.66rem] uppercase tracking-[0.26em] text-muted-foreground transition-colors duration-500 hover:text-bordo";

export function Header() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const items = (
    <>
      <Link to="/" className={linkClass} activeProps={{ className: "text-bordo" }} onClick={() => setOpen(false)}>
        Início
      </Link>
      <Link to="/colecao" className={linkClass} activeProps={{ className: "text-bordo" }} onClick={() => setOpen(false)}>
        Coleção
      </Link>
      <Link to="/" hash="avaliacoes" className={linkClass} onClick={() => setOpen(false)}>
        Avaliações
      </Link>
      <Link to="/" hash="duvidas" className={linkClass} onClick={() => setOpen(false)}>
        Dúvidas
      </Link>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={linkClass}>
        Contato
      </a>
    </>
  );

  return (
    <header
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-700 ${
        solid || open
          ? "border-b border-border bg-background/95 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-6 py-4 md:px-14">
        <Link to="/" className="flex shrink-0 items-center gap-3">
          <img
            src={logoImg}
            alt="Logo Guias Oyalá"
            width={816}
            height={816}
            className="h-10 w-10 object-contain"
          />
          <span className="leading-tight">
            <span className="block font-display text-lg uppercase tracking-[0.22em]">Oyalá</span>
            <span className="eyebrow hidden text-[0.55rem] sm:block">Guias de fundamento</span>
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex">{items}</nav>

        <div className="flex items-center gap-3">
          <a
            href={WHATSAPP}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden shrink-0 rounded-sm border border-border px-5 py-3 text-[0.62rem] uppercase tracking-[0.26em] text-foreground transition-colors duration-500 hover:border-terracota hover:text-bordo sm:inline-flex"
          >
            WhatsApp
          </a>
          <button
            type="button"
            aria-expanded={open}
            aria-label="Abrir menu"
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-[5px] rounded-sm border border-border lg:hidden"
          >
            <span
              className={`block h-px w-4 bg-foreground transition-transform duration-500 ${open ? "translate-y-[3px] rotate-45" : ""}`}
            />
            <span
              className={`block h-px w-4 bg-foreground transition-transform duration-500 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
            />
          </button>
        </div>
      </div>

      <div
        className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-5 px-6 pb-8 pt-2">{items}</nav>
        </div>
      </div>
    </header>
  );
}

/* ---------------- footer ---------------- */

export function Footer() {
  return (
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
            <li>
              <Link to="/" className="text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo">
                Início
              </Link>
            </li>
            <li>
              <Link to="/colecao" className="text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo">
                Coleção
              </Link>
            </li>
            <li>
              <Link to="/" hash="avaliacoes" className="text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo">
                Avaliações
              </Link>
            </li>
            <li>
              <Link to="/" hash="duvidas" className="text-sm text-muted-foreground transition-colors duration-500 hover:text-bordo">
                Dúvidas
              </Link>
            </li>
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
  );
}

export function FloatingWhatsApp() {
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

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>{children}</main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

/* ---------------- produto ---------------- */

export function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-sm soft-card transition-shadow duration-700 hover:shadow-[0_28px_70px_-34px_var(--bordo)]">
      <Link
        to="/produto/$produtoId"
        params={{ produtoId: product.id }}
        className="relative block overflow-hidden"
      >
        <img
          src={product.images[0]}
          alt={product.name}
          width={900}
          height={1100}
          loading="lazy"
          className="aspect-[4/5] w-full object-cover transition-transform duration-[1100ms] ease-out group-hover:scale-[1.06]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl leading-snug">
          <Link
            to="/produto/$produtoId"
            params={{ produtoId: product.id }}
            className="transition-colors duration-500 hover:text-bordo"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
        <span className="eyebrow mt-6 block text-terracota">{product.price}</span>
        <Link
          to="/produto/$produtoId"
          params={{ produtoId: product.id }}
          className="mt-5 inline-flex w-full items-center justify-center gap-3 rounded-sm border border-border px-6 py-4 text-[0.66rem] uppercase tracking-[0.26em] transition-colors duration-500 hover:border-bordo hover:bg-bordo hover:text-background"
        >
          Ver detalhes
        </Link>
        <a
          href={waLink(`Olá! Tenho interesse na ${product.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 text-center text-[0.62rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-500 hover:text-bordo"
        >
          Solicitar pelo WhatsApp
        </a>
      </div>
    </article>
  );
}

export function ProductGrid({ products, animationKey }: { products: Product[]; animationKey?: string }) {
  if (!products.length) {
    return (
      <p className="text-sm text-muted-foreground">
        Peças desta linha são montadas sob encomenda — fale conosco pelo WhatsApp.
      </p>
    );
  }
  return (
    <div key={animationKey} className="grid animate-fade-in gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
