import { ArrowIcon, InstagramIcon, WhatsAppIcon } from "@/components/icons";
import Link from "next/link";
import { Logo } from "@/components/ui";
import { getInstagramProfile, getWhatsAppUrl, navigation, specialties } from "@/config/site";

export function Footer() {
  const instagram = getInstagramProfile();
  const whatsapp = getWhatsAppUrl();
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div className="footer-brand">
            <Logo />
            <p>
              Tecnologia | IA | Automação | Cloud
            </p>
          </div>
          <nav className="footer-column" aria-label="Navegação do rodapé">
            <h2>Navegação</h2>
            <Link href="/#segmentos">Segmentos</Link>
            {navigation.map(([href, label]) => (
              <Link key={href} href={href}>
                {label}
              </Link>
            ))}
          </nav>
          <nav className="footer-column" aria-label="Soluções no rodapé">
            <h2>Soluções</h2>
            {specialties.map((item) => (
              <Link key={item.id} href={`/solucoes#${item.id}`}>{item.title}</Link>
            ))}
          </nav>
          <div className="footer-column footer-social">
            <h2>Presença digital</h2>
            {instagram ? (
              <a href={instagram.url} target="_blank" rel="noopener noreferrer">
                <span className="social-mark"><InstagramIcon /></span>
                Instagram <ArrowIcon />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <p className="channel-pending">
                Instagram
                <br />
                <span>Perfil em confirmação</span>
              </p>
            )}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noopener noreferrer">
                <span className="social-mark"><WhatsAppIcon /></span>
                WhatsApp <ArrowIcon />
                <span className="sr-only"> (abre em nova aba)</span>
              </a>
            ) : (
              <p className="channel-pending">
                WhatsApp
                <br />
                <span>Canal em configuração</span>
              </p>
            )}
            <Link href="/contato">
              Solicitar uma proposta <ArrowIcon />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} WOA TEC — Soluções Digitais</span>
          <Link href="/privacidade">Política de Privacidade</Link>
          <span>woatec.com.br</span>
        </div>
      </div>
    </footer>
  );
}
