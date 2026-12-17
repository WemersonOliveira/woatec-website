export const pricing = {
  visible: true,
  projects: [
    { name: "Essentials", icon: "essencial", price: 3900 },
    { name: "Operação Integrada", icon: "integracao", price: 7500 },
    { name: "Personalizado", icon: "personalizado", price: 17000 },
  ],
  monthly: [
    { name: "Essencial", icon: "essencial", price: 900 },
    { name: "Performance", icon: "performance", price: 2000 },
    { name: "Completo", icon: "completo", price: 3500 },
    { name: "Enterprise", icon: "enterprise", price: 5000, startingAt: true },
  ],
};
export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

export const legacyPlanNames: Record<string, string> = {"Digital Essentials": "Essentials", "Operação Digital": "Operação Integrada", "Digital Personalizado": "Personalizado", "Digital Essencial": "Essencial", "Digital Performance": "Performance", "Digital Completo": "Completo", "Digital Enterprise": "Enterprise"};
