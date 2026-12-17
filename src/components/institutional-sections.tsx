import { ArrowIcon, InstagramIcon } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import { getInstagramProfile } from "@/config/site";

export function InstitutionalSection() {
  return (
    <section
      className="institutional-section"
      aria-labelledby="institutional-title"
    >
      <div className="container institutional-grid">
        <div>
          <p className="eyebrow">03 — ESTRUTURA PARA CRESCER</p>
          <h2 id="institutional-title">
            Sua presença digital precisa de estrutura,{" "}
            <span>não de improviso.</span>
          </h2>
        </div>
        <div className="institutional-copy">
          <p>
            Na WOA TEC, conectamos tecnologia, marketing e comunicação para
            transformar necessidades em soluções digitais bem planejadas.
          </p>
          <p>
            Cada projeto é desenvolvido com atenção à estratégia, à experiência
            do usuário e aos objetivos de quem deseja construir ou fortalecer
            sua presença digital.
          </p>
          <Link href="/sobre" className="text-link">
            Conheça a WOA TEC <ArrowIcon />
          </Link>
        </div>
        <div className="connection-diagram" aria-hidden="true">
          <span>TECNOLOGIA</span>
          <i />
          <span>ESTRATÉGIA</span>
          <i />
          <span>COMUNICAÇÃO</span>
        </div>
      </div>
    </section>
  );
}

export function InstagramSection() {
  const profile = getInstagramProfile();
  return (
    <section id="presenca-digital" className="social-section" aria-labelledby="social-title">
      <div className="container social-grid">
        <div className="social-copy">
          <p className="eyebrow">05 — PRESENÇA DIGITAL</p>
          <h2 id="social-title">
            Continue conectado
            <br />à WOA TEC.
          </h2>
          <p>
            Acompanhe nossos conteúdos, bastidores, novidades e a evolução dos
            projetos de tecnologia, inteligência artificial e automação.
          </p>
        </div>
        <article className="instagram-card">
          <div className="instagram-heading">
            <span className="instagram-icon">
              <InstagramIcon />
            </span>
            <div>
              <h3>WOA TEC</h3>
              <p>{profile?.handle ?? "Perfil oficial a confirmar"}</p>
            </div>
            <span className="social-platform">INSTAGRAM</span>
          </div>
          <div className="instagram-topics">
            {[
              ["crm", "CRM"],
              ["ia", "IA"],
              ["automacao", "Automação"],
            ].map(([icon, label]) => (
              <div key={icon}>
                <Image src={`/images/visual/solucao-${icon}.webp`} width={360} height={360}
                  sizes="(max-width: 520px) 23vw, 116px" alt="" />
                <span>{label}</span>
              </div>
            ))}
          </div>
          <div className="instagram-action">
            {profile ? (
              <a
                className="button button-primary"
                href={profile.url}
                target="_blank"
                rel="noopener noreferrer"
              >
                Acessar Instagram <ArrowIcon />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <>
                <button
                  className="button button-secondary"
                  type="button"
                  disabled
                  aria-describedby="instagram-pending"
                >
                  Acessar Instagram <ArrowIcon />
                </button>
                <p id="instagram-pending">
                  O link será disponibilizado após a confirmação do perfil
                  oficial.
                </p>
              </>
            )}
          </div>
        </article>
      </div>
    </section>
  );
}

export function BrandStrip() {
  return (
    <div className="brand-strip">
      <div className="container">
        <p>
          Tecnologia <span>com estratégia.</span>
        </p>
        <p>
          Comunicação <span>com clareza.</span>
        </p>
        <p>
          Presença digital <span>com propósito.</span>
        </p>
      </div>
    </div>
  );
}
