import { createFileRoute } from "@tanstack/react-router";
import { Reveal, SectionDivider, SiteLayout } from "@/components/site";
import { CategoryCards } from "@/components/category-cards";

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
      <section className="bg-background pt-32 md:pt-40">
        <div className="mx-auto max-w-[1400px] px-6 pb-24 md:px-14 md:pb-32">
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

      <section className="relative bg-section">
        <SectionDivider />
        <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-14 md:py-32">
          <CategoryCards />
        </div>
      </section>
    </SiteLayout>
  );
}
