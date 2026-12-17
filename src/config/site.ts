

export const site = {
  name: "WOA TEC",
  url: "https://woatec.com.br",

  description:
    "Consultoria em tecnologia, inteligência artificial, automação e Cloud para empresas.",

  logo: "/brand/woa-tec-logo.png",

  globe: "/images/globo-woatec-transparente.png",

  eagle: "/images/aguia-woatec.png",

  whatsapp: "556181176884" as string | null,
  whatsappMessage:
    "Olá, Oliver! Conheci a WOA TEC pelo site e gostaria de saber mais sobre as soluções digitais.",

  instagramUrl: "https://www.instagram.com/woatec/" as string | null,
};

// Retorna somente perfis oficiais válidos do Instagram.
// URLs vazias ou inválidas mantêm os links inativos.
export function getInstagramProfile(
  value: string | null = site.instagramUrl
) {
  if (!value) return null;

  try {
    const url = new URL(value);

    const match = url.pathname.match(
      /^\/([a-zA-Z0-9._]{1,30})\/?$/
    );

    const invalidPaths = [
      "p",
      "reel",
      "reels",
      "stories",
      "explore",
      "accounts",
      "direct",
    ];

    if (
      url.protocol !== "https:" ||
      !["instagram.com", "www.instagram.com"].includes(
        url.hostname
      ) ||
      url.username ||
      url.password ||
      url.port ||
      url.search ||
      url.hash ||
      !match ||
      invalidPaths.includes(match[1].toLowerCase())
    ) {
      return null;
    }

    const handle = match[1];

    return {
      url: `https://www.instagram.com/${handle}/`,
      handle: `@${handle}`,
    };
  } catch {
    return null;
  }
}

// Gera o link do WhatsApp somente quando
// o número estiver em formato internacional válido.
export function getWhatsAppUrl(
  value: string | null = site.whatsapp
) {
  if (!value) return null;

  const phone = value.trim();

  if (!/^\d{10,15}$/.test(phone)) {
    return null;
  }

  return `https://wa.me/${phone}?text=${encodeURIComponent(site.whatsappMessage)}`;
}

// Navegação principal da WOA TEC.
export const navigation = [
  ["/", "Início"],
  ["/solucoes", "Soluções"],
  ["/projetos", "Projetos"],
  ["/sobre", "Sobre"],
  ["/planos", "Planos"],
  ["/contato", "Contato"],
] as const;

// Produtos comerciais — Jira WTEC-3, COPY V3.0.
export const specialties = [
  { number: "01", id: "crm", title: "WOA CRM & Sales", description: "CRM, gestão de clientes, funil comercial e automação de vendas.", items: ["Gestão de clientes e leads", "WhatsApp e e-mail marketing", "Automação comercial"] },
  { number: "02", id: "ia", title: "WOA AI Assistant", description: "Agentes inteligentes, atendimento automatizado e qualificação de leads.", items: ["Agentes de IA", "Chatbots e assistentes virtuais", "Qualificação de oportunidades"] },
  { number: "03", id: "cloud", title: "WOA Cloud & Security", description: "Infraestrutura Cloud, migração, armazenamento, backup e segurança.", items: ["Migração e infraestrutura", "Backup e segurança", "Monitoramento"] },
  { number: "04", id: "automacao", title: "WOA Business Automation", description: "Integração de sistemas, workflows, dashboards e inteligência operacional.", items: ["Integração de sistemas", "Automação de processos", "Dashboards e workflows"] },
  { number: "05", id: "presenca", title: "WOA Digital Presence", description: "Sites profissionais, landing pages, SEO e geração de clientes.", items: ["Sites e landing pages", "SEO e presença digital", "Captação de clientes"] },
];
export const segments = [
  ["Restaurantes, bares e cafeterias", "Reservas, fidelização, atendimento e automação comercial."],
  ["Clínicas e consultórios", "Agendamentos, atendimento inteligente e relacionamento com pacientes."],
  ["Advocacia", "Captação, triagem e gestão de oportunidades."],
  ["Contabilidade", "Onboarding, documentos, comunicação e automação de processos."],
  ["Empresas em geral", "CRM, Cloud, integração de sistemas e transformação digital."],
] as const;
export const serviceOptions = [
  "CRM e automação comercial",
  "Inteligência Artificial e atendimento",
  "Cloud e segurança",
  "Automação e integração de sistemas",
  "Sites e presença digital",
  "Projeto integrado",
  "Consultoria e diagnóstico",
  "Outro",
] as const;
export const process = [
  ["Diagnóstico", "Entendemos o negócio e seus desafios."],
  ["Planejamento", "Definimos a solução e o escopo."],
  ["Implementação", "Configuramos, desenvolvemos e integramos."],
  ["Evolução", "Acompanhamos, mantemos e aprimoramos."],
] as const;
