import Image from "next/image";
import Link from "next/link";
import { site, specialties, getWhatsAppUrl } from "@/config/site";
import type { ReactNode } from "react";
import { ProjectPreview } from "@/components/project-preview";

export function Logo({ priority = false }: { priority?: boolean }) {
  return (
    <Link href="/" aria-label="WOA TEC — Início" className="logo">
      <Image
        src={site.logo}
        fill
        sizes="(max-width: 800px) 192px, 216px"
        alt="WOA TEC — Soluções Digitais"
        priority={priority}
      />
    </Link>
  );
}
export function ButtonLink({
  href,
  children,
  secondary = false,
}: {
  href: string;
  children: ReactNode;
  secondary?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`button ${secondary ? "button-secondary" : "button-primary"}`}
    >
      {children}
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
export function PageIntro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="intro-band">
      <div className="page-intro container">
        <p className="eyebrow">{label}</p>
        <h1>{title}</h1>
        <p className="lead">{children}</p>
      </div>
    </section>
  );
}
export function SpecialtyCards({ detailed = false }: { detailed?: boolean }) {
  return (
    <div
      className={`specialty-grid${detailed ? " specialty-grid-detailed" : ""}`}
    >
      {specialties.map((item) => (
        <article
          className="specialty-card"
          key={item.number}
          id={detailed ? item.id : undefined}
        >
          <div className="card-top">
            <Image
              src={`/images/visual/solucao-${item.id}.webp`}
              alt=""
              width={360}
              height={360}
              sizes="180px"
            />
          </div>
          <h3>{item.title}</h3>
          <p>{item.description}</p>
          <div className="service-content">
            <ul className="service-list">
              {item.items.map((text) => (
                <li key={text}>{text}</li>
              ))}
            </ul>
          </div>
          {!detailed && (
            <Link className="text-link" href={`/solucoes#${item.id}`}>
              Explorar soluções <span aria-hidden="true">→</span>
            </Link>
          )}
        </article>
      ))}
    </div>
  );
}
export function ProjectCards() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {[
        "Experiências e plataformas digitais",
        "Presença e comunicação digital",
      ].map((title, i) => (
        <article className="project-card" key={title}>
          <div className={`project-placeholder project-${i}`}>
            <span className="placeholder-tag">
              PLACEHOLDER · SEM PROJETO PUBLICADO
            </span>
            <ProjectPreview />
            <span className="placeholder-bottom">
              Espaço reservado para imagem autorizada
            </span>
          </div>
          <div className="project-caption">
            <h3>{title}</h3>
            <span aria-hidden="true">↗</span>
          </div>
          <p>Apresentação disponível após seleção e autorização do material.</p>
        </article>
      ))}
    </div>
  );
}
export function ContactCTA() {
  return (
    <section className="container">
      <div className="contact-cta">
        <div>
          <p className="eyebrow">O PRÓXIMO PASSO</p>
          <h2>Vamos transformar seu negócio com tecnologia?</h2>
          <p className="cta-description">
            Conte quais desafios sua empresa deseja resolver. Nossa equipe avaliará sua necessidade e apresentará uma solução adequada.
          </p>
        </div>
        <div className="cta-actions">
          <ButtonLink href="/contato">Solicitar uma proposta</ButtonLink>
          <WhatsAppButton label="Falar pelo WhatsApp" />
        </div>
      </div>
    </section>
  );
}
export function WhatsAppButton({
  label = "Conversar pelo WhatsApp",
}: {
  label?: string;
}) {
  const url = getWhatsAppUrl();
  return url ? (
    <a
      className="button button-secondary"
      href={url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label} <span aria-hidden="true">↗</span>
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  ) : (
    <div>
      <button className="button button-secondary" disabled>
        {label}
      </button>
      <p className="small mt-3">Canal aguardando configuração oficial.</p>
    </div>
  );
}
