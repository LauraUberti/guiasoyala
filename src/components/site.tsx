import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowRight, MessageCircle, Instagram, Star } from "lucide-react";
import logoNova from "@/assets/logoNova.png";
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

/* ---------------- botões e detalhes ---------------- */

export function WhatsAppLink({
  children,
  variant = "solid",
  href = WHATSAPP,
  className = "",
}: {
  children: ReactNode;
  variant?: "solid" | "secondary";
  href?: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`site-button ${variant === "solid" ? "site-button-primary" : "site-button-secondary"} ${className}`}
    >
      <MessageCircle size={17} strokeWidth={1.6} />
      {children}
    </a>
  );
}

export function SectionDivider() {
  return (
    <div aria-hidden="true" className="absolute inset-x-6 top-0 z-10 md:inset-x-14">
      <div className="relative mx-auto h-px max-w-[1312px] bg-gold/55">
        <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 px-4">
          <span className="h-2 w-2 rounded-full border border-gold bg-background shadow-sm" />
          <span className="h-2.5 w-2.5 rounded-full bg-gold shadow-sm" />
          <span className="h-2 w-2 rounded-full border border-gold bg-background shadow-sm" />
        </span>
      </div>
    </div>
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
          className={i < count ? "fill-gold text-gold" : "text-border"}
        />
      ))}
    </span>
  );
}

/* ---------------- header ---------------- */

const linkClass =
  "text-[0.66rem] uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-300 hover:text-primary";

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
      <Link to="/" className={linkClass} activeProps={{ className: "text-primary" }} onClick={() => setOpen(false)}>
        Início
      </Link>
      <Link to="/colecao" className={linkClass} activeProps={{ className: "text-primary" }} onClick={() => setOpen(false)}>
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
      className={`fixed inset-x-0 top-0 z-30 transition-all duration-500 ${
        solid || open
          ? "border-b border-border bg-background/95 shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-background/60 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex max-w-[1400px] items-center justify-between gap-6 px-5 py-3 md:px-14 md:py-4">
        <Link to="/" className="flex shrink-0 items-center gap-3 md:gap-4" aria-label="Guias Oyalá — Início">
          <span className="flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl bg-section p-0.5 ring-1 ring-gold/35 md:h-14 md:w-14">
            <img
              src={logoNova}
              alt="Logo Guias Oyalá"
              width={816}
              height={816}
              className="h-full w-full object-contain"
            />
          </span>
          <span className="leading-tight text-foreground">
            <span className="block font-display text-xl uppercase tracking-[0.18em] md:text-2xl">Oyalá</span>
            <span className="mt-1 hidden text-[0.5rem] uppercase tracking-[0.24em] text-primary sm:block">
              Luz que cria · Axé que guia
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Navegação principal">{items}</nav>

        <button
          type="button"
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          onClick={() => setOpen((v) => !v)}
          className="flex h-11 w-11 flex-col items-center justify-center gap-[5px] rounded-full border border-border bg-background/70 transition-colors hover:bg-section lg:hidden"
        >
          <span
            className={`block h-px w-4 bg-foreground transition-transform duration-500 ${open ? "translate-y-[3px] rotate-45" : ""}`}
          />
          <span
            className={`block h-px w-4 bg-foreground transition-transform duration-500 ${open ? "-translate-y-[3px] -rotate-45" : ""}`}
          />
        </button>
      </div>

      <div
        className="grid overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] lg:hidden"
        style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden">
          <nav className="flex flex-col gap-5 px-6 pb-8 pt-3" aria-label="Navegação móvel">{items}</nav>
        </div>
      </div>
    </header>
  );
}

/* ---------------- footer ---------------- */

export function Footer() {
  const footerLink = "text-sm text-background/75 transition-colors duration-300 hover:text-gold";

  return (
    <footer className="bg-foreground text-background">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-6 py-20 md:grid-cols-3 md:px-14 md:py-24">
        <div>
          <div className="flex items-center gap-4">
            <span className="flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-background/10 p-0.5 ring-1 ring-gold/40">
              <img
                src={logoNova}
                alt="Logo Guias Oyalá"
                width={816}
                height={816}
                loading="lazy"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="font-display text-2xl uppercase tracking-[0.16em]">Guias Oyalá</span>
          </div>
          <span className="rule-gold mt-7" />
          <p className="mt-7 max-w-xs text-sm leading-relaxed text-background/70">
            Produzindo guias artesanais com respeito à ancestralidade.
          </p>
        </div>

        <div>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-background/65">Contato</span>
          <ul className="mt-7 space-y-4">
            <li>
              <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${footerLink}`}>
                <MessageCircle size={16} strokeWidth={1.3} className="text-gold" />
                +55 54 99639-5035
              </a>
            </li>
            <li>
              <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className={`inline-flex items-center gap-3 ${footerLink}`}>
                <Instagram size={16} strokeWidth={1.3} className="text-gold" />
                @guiasoyala
              </a>
            </li>
          </ul>
        </div>

        <div>
          <span className="text-[0.65rem] uppercase tracking-[0.28em] text-background/65">Navegação</span>
          <ul className="mt-7 space-y-3">
            <li><Link to="/" className={footerLink}>Início</Link></li>
            <li><Link to="/colecao" className={footerLink}>Coleção</Link></li>
            <li><Link to="/" hash="avaliacoes" className={footerLink}>Avaliações</Link></li>
            <li><Link to="/" hash="duvidas" className={footerLink}>Dúvidas</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-background/15">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-4 px-6 py-8 md:px-14">
          <span className="text-[0.62rem] uppercase tracking-[0.26em] text-background/55">Artesanato de axé · Brasil</span>
          <span className="text-[0.62rem] uppercase tracking-[0.26em] text-background/55">© {new Date().getFullYear()} Guias Oyalá</span>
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
      className="site-button site-button-primary fixed bottom-5 right-5 z-40 md:bottom-7 md:right-7"
    >
      <MessageCircle size={20} strokeWidth={1.5} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground">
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
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl soft-card transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_28px_70px_-34px_var(--foreground)]">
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
          className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
        />
      </Link>
      <div className="flex flex-1 flex-col p-7">
        <h3 className="font-display text-2xl leading-snug">
          <Link
            to="/produto/$produtoId"
            params={{ produtoId: product.id }}
            className="transition-colors duration-300 hover:text-primary"
          >
            {product.name}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{product.desc}</p>
        <span className="mt-6 block font-display text-xl text-primary">{product.price}</span>
        <div className="mt-7 grid gap-3">
          <Link
            to="/produto/$produtoId"
            params={{ produtoId: product.id }}
            className="site-button site-button-secondary w-full"
          >
            Ver detalhes
            <ArrowRight size={16} strokeWidth={1.6} />
          </Link>
          <a
            href={waLink(`Olá! Tenho interesse na ${product.name}.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="site-button site-button-primary w-full"
          >
            <MessageCircle size={16} strokeWidth={1.6} />
            Solicitar pelo WhatsApp
          </a>
        </div>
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
