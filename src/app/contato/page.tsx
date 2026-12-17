import { ArrowIcon } from "@/components/icons";
import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro, WhatsAppButton } from "@/components/ui";
import { Diagnostic } from "@/components/diagnostic";
import { pricing, legacyPlanNames } from "@/config/plans";
export const metadata: Metadata = {
  title: "Contato",
  description:
    "Solicite uma proposta para os desafios tecnológicos da sua empresa.",
  alternates: { canonical: "/contato" },
};
export default async function Contact({
  searchParams,
}: {
  searchParams: Promise<{ plano?: string }>;
}) {
  const { plano } = await searchParams;
  const plan = [...pricing.projects, ...pricing.monthly].find(
    (item) => item.name === (plano ? legacyPlanNames[plano] ?? plano : plano),
  )?.name;
  return (
    <>
      <PageIntro label="VAMOS CONVERSAR" title="Vamos transformar seu negócio com tecnologia?">
        Compartilhe o contexto do seu projeto. O primeiro passo é entender o que
        faz sentido para sua operação.
      </PageIntro>
      <section
        className="container contact-grid section-bottom"
        aria-label="Diagnóstico e contato"
      >
        <Diagnostic plan={plan} />
        <aside className="contact-aside">
          <p className="eyebrow">CONEXÕES QUE IMPORTAM</p>
          <h2>Uma boa solução começa com escuta.</h2>
          <p>
            Conte o que você precisa, em que momento está e quais desafios
            deseja resolver.
          </p>
          <div className="aside-divider" />
          <WhatsAppButton />
          <Link className="text-link mt-8" href="/privacidade">
            Informações de privacidade <ArrowIcon right />
          </Link>
        </aside>
      </section>
    </>
  );
}
