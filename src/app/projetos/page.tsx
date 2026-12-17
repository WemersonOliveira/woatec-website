import type { Metadata } from "next";
import { PageIntro, ContactCTA } from "@/components/ui";
import { HomeCases } from "@/components/home-cases";
import "../woa-home.css";
export const metadata: Metadata = {
  title: "Projetos",
  description: "Espaço para o portfólio e os cases autorizados da WOA TEC.",
  alternates: { canonical: "/projetos" },
};
export default function Projects() {
  return (
    <>
      <PageIntro label="PORTFÓLIO & CASES" title="Tecnologia aplicada a resultados reais.">
        Conheça os projetos da WOA TEC, com entregas e materiais reais.
      </PageIntro>
      <section
        className="container section-bottom"
        aria-label="Portfólio de projetos"
      >
        <HomeCases />
      </section>
      <ContactCTA />
    </>
  );
}
