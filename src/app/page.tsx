import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink, SpecialtyCards, ContactCTA } from "@/components/ui";
import { site, process, segments } from "@/config/site";
import { DigitalGlobe } from "@/components/digital-globe";
import { InstagramSection } from "@/components/institutional-sections";
import { CommercialPlans } from "@/components/commercial-plans";
import { ContactForm } from "@/components/contact-form";
import { HomeCases } from "@/components/home-cases";
import "./woa-home.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const segmentImages = ["cafeteria", "clinica", "advocacia", "contabilidade", "empresas"] as const;

const technologies = [
  ["nextdotjs", "Next.js"], ["react", "React"], ["typescript", "TypeScript"],
  ["supabase", "Supabase"], ["vercel", "Vercel"], ["githubactions", "GitHub Actions"],
  ["docker", "Docker"], ["openai", "OpenAI API"], ["n8n", "n8n"],
  ["api", "APIs e integrações empresariais"],
] as const;

export default function Home() {
  return (
    <>
      <section className="hero-band woa-hero-band">
        <div className="hero container woa-home-hero">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> TECNOLOGIA · IA · AUTOMAÇÃO · CLOUD
            </p>
            <h1>
              Tecnologia inteligente para <span>transformar negócios.</span>
            </h1>
            <p className="lead">
              Integramos CRM, inteligência artificial, Cloud e automação para ajudar empresas a otimizar operações, conquistar clientes e crescer.
            </p>
            <div className="hero-actions">
              <ButtonLink href="/contato">Solicitar uma proposta</ButtonLink>
              <ButtonLink href="/solucoes" secondary>
                Conhecer nossas soluções
              </ButtonLink>
            </div>
            <p className="hero-audience">
              Soluções empresariais integradas.
            </p>
          </div>
          <div className="woa-hero-art">
            <div className="woa-globe-glow" aria-hidden="true" />
            {site.globe ? (
              <div className="woa-globe-illustration">
                <Image
                  src={site.globe}
                  alt="Globo digital dourado da WOA TEC, símbolo de conexão e tecnologia"
                  fill
                  priority
                  sizes="(max-width: 900px) 95vw, 46vw"
                  className="woa-globe-transparent"
                />
              </div>
            ) : (
              <DigitalGlobe />
            )}
            <span className="woa-hero-caption" aria-hidden="true">
              TECNOLOGIA · IA · AUTOMAÇÃO · CLOUD
            </span>
          </div>
        </div>
      </section>

      <section className="section container woa-tech-overview" id="sobre">
        <div className="woa-tech-copy">
        <h2>Tecnologia e inteligência para empresas evoluírem.</h2>
        <p className="lead mt-6">A WOA TEC é uma consultoria de tecnologia especializada em digitalização empresarial, inteligência artificial, automação de processos e infraestrutura Cloud.</p>
        <p className="muted mt-4">Desenvolvemos e integramos soluções para empresas que desejam modernizar operações, melhorar o relacionamento com clientes e ampliar resultados.</p>
        <ul className="service-list mt-6"><li>Soluções integradas</li><li>Tecnologia e automação</li><li>Implantação personalizada</li><li>Suporte e evolução contínua</li></ul>
        </div>
        <div className="woa-tech-art">
          <Image src="/images/tecnologias-integradas.webp" alt="Ilustração 3D de CRM, inteligência artificial, automação e Cloud integrados em notebook e celular" width={1000} height={750} sizes="(max-width: 900px) 90vw, 42vw" />
        </div>
      </section>

      <section className="section container solutions-section" id="solucoes">
        <div className="section-heading">
          <div>
            <p className="eyebrow">01 — NOSSAS SOLUÇÕES</p>
            <h2>
              Cinco soluções. Um negócio mais inteligente.
            </h2>
          </div>
          <p>
            Soluções independentes ou integradas, adaptadas às necessidades de cada empresa.
          </p>
        </div>
        <SpecialtyCards />
      </section>

      <section className="section container" id="segmentos">
        <h2>Tecnologia aplicada à realidade de cada negócio.</h2>
        <div className="segment-grid mt-8">
          {segments.map(([name, description], index) => (
            <article className="industry" key={name}>
              <Image src={`/images/visual/${segmentImages[index]}.webp`} width={320} height={320} sizes="160px" alt="" />
              <div><h3>{name}</h3><p>{description}</p></div>
            </article>
          ))}
        </div>
        <p className="section-note">Cada negócio possui necessidades próprias. Desenvolvemos soluções adequadas à sua operação.</p>
      </section>

      <section className="section section-tinted woa-cases-section" id="cases">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">02 — PROJETOS</p>
              <h2>Tecnologia aplicada a resultados reais.</h2>
            </div>
            <Link className="text-link" href="/projetos">
              Conhecer o portfólio <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <HomeCases />
        </div>
      </section>


      {/* A águia é símbolo da WOA TEC, não fotografia de nenhum case. */}
      <section className="woa-eagle-band" aria-labelledby="woa-eagle-title">
        <div className="container woa-eagle-grid">
          <div className="woa-eagle-copy">
            <p className="eyebrow">VISÃO ESTRATÉGICA</p>
            <h2 id="woa-eagle-title">
              Uma visão ampla.<br />
              <span>Atenção a cada detalhe.</span>
            </h2>
            <p>
              Transformamos desafios digitais em soluções integradas, com arquitetura e implantação dimensionadas para cada negócio.
            </p>
            <Link href="/sobre" className="woa-eagle-link">
              Conheça a WOA TEC <span aria-hidden="true">↗</span>
            </Link>
          </div>
          <div className="woa-eagle-art">
            <Image
              src={site.eagle}
              fill
              sizes="(max-width: 800px) 100vw, 45vw"
              alt="Águia tecnológica da identidade visual WOA TEC"
              className="woa-eagle-image"
            />
          </div>
        </div>
      </section>

      <section className="section container" id="processo">
        <div className="section-heading">
          <div>
            <p className="eyebrow">04 — COMO TRABALHAMOS</p>
            <h2>Da necessidade à solução.</h2>
          </div>
          <p>Do primeiro entendimento<br />à evolução do projeto.</p>
        </div>
        <ol className="project-steps">
          {process.map(([title, text], i) => (
            <li key={title}>
              <div className="step-art">
                <Image src={`/images/visual/etapa-${i + 1}.webp`} width={320} height={320} sizes="142px" alt="" />
                <span aria-hidden="true">{i + 1}</span>
              </div>
              <div><h3>{title}</h3><p>{text}</p></div>
            </li>
          ))}
        </ol>
      </section>
      <section className="section container" id="tecnologias" aria-label="Tecnologias de referência">
        <h2>Tecnologias de referência.</h2>
        <ul className="technology-list">
          {technologies.map(([icon, name]) => (
            <li key={icon}>
              <Image src={`/images/visual/${icon}.svg`} width={40} height={40} alt="" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <p className="muted mt-6">A infraestrutura será dimensionada conforme as necessidades de cada cliente, podendo incluir AWS e outros provedores Cloud.</p>
      </section>
      <CommercialPlans />
      <section className="section container" id="contato">
        <h2>Vamos transformar seu negócio com tecnologia?</h2>
        <p className="lead mt-4 mb-8">Conte quais desafios sua empresa deseja resolver.</p>
        <ContactForm />
      </section>
      <InstagramSection />
      <ContactCTA />
    </>
  );
}
