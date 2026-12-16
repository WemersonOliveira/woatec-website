import type { Metadata } from "next";
import { PageIntro, SpecialtyCards, ContactCTA } from "@/components/ui";
export const metadata: Metadata = {
  title: "Soluções",
  description:
    "Soluções de CRM, IA, Cloud, automação e presença digital.",
  alternates: { canonical: "/solucoes" },
};
export default function Solutions() {
  return (
    <>
      <PageIntro
        label="NOSSAS SOLUÇÕES"
        title="Cinco soluções. Um negócio mais inteligente."
      >
        Soluções independentes ou integradas, adaptadas às necessidades de cada empresa.
      </PageIntro>
      <section className="container section-bottom" aria-label="Produtos comerciais">
        <SpecialtyCards detailed />
        <p className="section-note">
          Cada projeto começa pela definição do escopo. As frentes podem ser
          contratadas de forma independente ou combinadas conforme a
          necessidade.
        </p>
      </section>
      <ContactCTA />
    </>
  );
}
