export const pricing = {
  visible: true,
  projects: [
    { name: "Essentials", price: 3900 },
    { name: "Operação Integrada", price: 7500 },
    { name: "Personalizado", price: 17000 },
  ],
  monthly: [
    { name: "Essencial", price: 900 },
    { name: "Performance", price: 2000 },
    { name: "Completo", price: 3500 },
    { name: "Enterprise", price: 5000, startingAt: true },
  ],
};
export const formatPrice = (value: number) =>
  new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
    maximumFractionDigits: 0,
  }).format(value);

export const legacyPlanNames: Record<string, string> = {"Digital Essentials": "Essentials", "Operação Digital": "Operação Integrada", "Digital Personalizado": "Personalizado", "Digital Essencial": "Essencial", "Digital Performance": "Performance", "Digital Completo": "Completo", "Digital Enterprise": "Enterprise"};
