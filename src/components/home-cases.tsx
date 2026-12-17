import { ArrowIcon } from "@/components/icons";
import Image from "next/image";

const cases = [
  {
    type: "PLATAFORMA COMERCIAL DE IDIOMAS",
    title: "Aulas ao Vivo",
    description: "Experiência digital para a WOA Talk, com aulas demonstrativas, apresentação dos planos de conversação, comparação de ofertas e links de contratação.",
    image: "/images/aulas-ao-vivo.webp",
    href: "https://www.woatalk.com.br/aulasaovivo",
    link: "Conhecer o projeto",
    theme: "live",
  },
  {
    type: "CAMPANHA DIGITAL",
    title: "Black November 2026",
    description: "Landing pages, captação de leads e integração de ferramentas para uma campanha comercial da WOA Talk.",
    image: "/images/blacknovember.png",
    href: "https://woatalk.com.br/blacknovember",
    link: "Conhecer a campanha",
    theme: "campaign",
  },
  {
    type: "EXPERIÊNCIA EDUCACIONAL",
    title: "Super Aulas",
    description: "Catálogo de aulas especiais com vídeos, materiais em PDF e acesso aos planos de conversação da WOA Talk.",
    image: "/images/superaulas.webp",
    href: "https://www.woatalk.com.br/superaulas",
    link: "Explorar as aulas",
    theme: "lessons",
  },
] as const;

type Project = (typeof cases)[number];

function DevicePreview({ project }: { project: Project }) {
  return (
    <figure className={`woa-device-scene woa-device-${project.theme}`}>
      <div className="woa-device-laptop" aria-hidden="true">
        <div className="woa-device-screen">
          <Image src={project.image} alt="" fill sizes="(max-width: 900px) 65vw, 40vw" />
        </div>
        <span className="woa-device-base" />
      </div>
      <div className="woa-device-tablet" aria-hidden="true">
        <div className="woa-device-screen">
          <Image src={project.image} alt="" fill sizes="(max-width: 900px) 32vw, 18vw" />
        </div>
      </div>
      <div className="woa-device-phone" aria-hidden="true">
        <div className="woa-device-screen">
          <Image src={project.image} alt="" fill sizes="100px" />
        </div>
      </div>
      <figcaption className="sr-only">Captura real de {project.title}, em montagem ilustrativa de notebook, tablet e celular.</figcaption>
    </figure>
  );
}

export function HomeCases() {
  return (
    <div className="woa-cases-grid">
      {cases.map((project, index) => (
        <article className={`woa-case-card${index === 0 ? " woa-case-featured" : ""}`} key={project.theme}>
          <DevicePreview project={project} />
          <div className="woa-case-info">
            <p className="eyebrow">{index === 0 ? "PROJETO EM DESTAQUE" : project.type}</p>
            <h3>{project.title}</h3>
            {index === 0 && <p className="woa-case-type">{project.type}</p>}
            <p>{project.description}</p>
            <a className="button button-primary" href={project.href} target="_blank" rel="noopener noreferrer">
              {project.link}<ArrowIcon />
              <span className="sr-only"> (abre em nova aba)</span>
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}
