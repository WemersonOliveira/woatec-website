import type { Metadata } from "next";
import { PageIntro, ContactCTA } from "@/components/ui";
import { process } from "@/config/site";
export const metadata: Metadata = {
  title: "Sobre",
  description:
    "Conheça a WOA TEC — Soluções Digitais: tecnologia, inteligência artificial, automação e Cloud.",
  alternates: { canonical: "/sobre" },
};
export default function About() {
  return (
    <>
      <PageIntro
        label="SOBRE A WOA TEC"
        title="Tecnologia e inteligência para empresas evoluírem."
      >
        A WOA TEC é uma consultoria de tecnologia especializada em digitalização empresarial, inteligência artificial, automação de processos e infraestrutura Cloud.
      </PageIntro>
      <section className="container about-grid section-bottom">
        <h2>
          Um olhar para o todo.
          <br />
          <span className="gold">Atenção a cada detalhe.</span>
        </h2>
        <div>
          <p className="lead">
            Desenvolvemos e integramos soluções para empresas que desejam modernizar operações, melhorar o relacionamento com clientes e ampliar resultados.
          </p>
          <p className="mt-6 muted">
            O trabalho parte de uma conversa sobre necessidades e prioridades,
            com escopo definido antes da execução e espaço para planejar os
            próximos passos.
          </p>
        </div>
      </section>
      <section className="section section-tinted">
        <div className="container">
          <p className="eyebrow">NOSSO PROCESSO</p>
          <h2 className="mb-10">Da necessidade à solução.</h2>
          <div className="process-grid">
            {process.map(([title, text], i) => (
              <article key={title}>
                <span>0{i + 1}</span>
                <h3>{title}</h3>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}
