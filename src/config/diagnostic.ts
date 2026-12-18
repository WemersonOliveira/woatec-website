export const groups: Record<string, [string, string[]]> = {
  segment: ["Em qual segmento sua empresa atua?", [
    "Restaurante, bar ou cafeteria", "Clínica, consultório ou odontologia",
    "Escritório de contabilidade", "Escritório de advocacia", "Comércio ou varejo",
    "Prestação de serviços", "Tecnologia ou empresa digital", "Indústria ou distribuição", "Outro"]],
  operation: ["Quantas pessoas fazem parte da sua equipe?", [
    "Trabalho sozinho ou com uma estrutura enxuta", "Equipe de até 5 pessoas", "De 6 a 15 pessoas",
    "De 16 a 50 pessoas", "Mais de 50 pessoas ou várias unidades"]],
  resources: ["Quais ferramentas sua empresa usa no dia a dia?", [
    "CRM ou gestão de clientes e vendas", "WhatsApp Business para atendimento", "Agentes de IA ou chatbots",
    "Site ou plataforma digital", "Automações e integrações", "Sistema de gestão (ERP)",
    "E-mail profissional e armazenamento em nuvem", "Backup, monitoramento e segurança",
    "Painéis e relatórios de gestão", "Apenas ferramentas básicas sem integração",
    "Ainda não temos uma estrutura digital organizada"]],
  priorities: ["Qual é o principal desafio que você quer resolver?", [
    "WOA CRM & Sales — organizar clientes e vendas", "WOA AI Assistant — automatizar atendimento e agendamentos",
    "WOA Cloud & Security — proteger dados e infraestrutura", "WOA Business Automation — integrar sistemas e reduzir tarefas manuais",
    "WOA Digital Presence — criar um site e atrair clientes", "Integrar várias soluções em uma única estrutura",
    "Fazer um diagnóstico para identificar prioridades"]],
  timeline: ["Quando você pretende implementar uma solução?", [
    "Podemos começar imediatamente", "Nos próximos 30 dias", "Em 2 a 3 meses",
    "Precisamos avaliar propostas e planejar", "Ainda sem previsão de investimento", "Outro"]],
  meeting: ["Como você prefere avançar com a WOA TEC?", [
    "Sim, quero agendar o quanto antes", "Sim, quero conhecer as soluções e receber uma proposta",
    "Preciso alinhar com a equipe primeiro", "Por enquanto, quero apenas mais informações", "Outro"]]
};
export const steps = [["name","company","email","whatsapp","channels"],["segment","operation"],["resources","priorities"],["timeline","meeting","privacy"]];
export const multi = (key:string) => key === "resources" || key === "priorities";
// Keep stored values stable for previous CRM records. Wording on the screen is independent.
export const displayLabels: Record<string,string> = {
  "Trabalho sozinho ou com uma estrutura enxuta":"Trabalho sozinho",
  "Equipe de até 5 pessoas":"De 2 a 5 pessoas",
  "Mais de 50 pessoas ou várias unidades":"Mais de 50 pessoas ou várias unidades",
  "Apenas ferramentas básicas sem integração":"Só ferramentas básicas, sem integração",
  "Ainda não temos uma estrutura digital organizada":"Nenhuma ferramenta digital estruturada",
  "WOA CRM & Sales — organizar clientes e vendas":"Organizar clientes e aumentar vendas",
  "WOA AI Assistant — automatizar atendimento e agendamentos":"Agilizar atendimento e agendamentos com IA",
  "WOA Cloud & Security — proteger dados e infraestrutura":"Proteger dados e melhorar a infraestrutura",
  "WOA Business Automation — integrar sistemas e reduzir tarefas manuais":"Reduzir tarefas manuais e integrar sistemas",
  "WOA Digital Presence — criar um site e atrair clientes":"Melhorar a presença digital e atrair clientes",
  "Integrar várias soluções em uma única estrutura":"Integrar diferentes áreas da empresa",
  "Fazer um diagnóstico para identificar prioridades":"Ainda não sei — preciso de orientação",
  "Podemos começar imediatamente":"Assim que possível",
  "Precisamos avaliar propostas e planejar":"Ainda estou avaliando propostas",
  "Ainda sem previsão de investimento":"Estou pesquisando, sem prazo definido",
  "Sim, quero agendar o quanto antes":"Agendar uma conversa inicial",
  "Sim, quero conhecer as soluções e receber uma proposta":"Conhecer as soluções e solicitar uma proposta",
  "Preciso alinhar com a equipe primeiro":"Conversar com minha equipe antes de decidir",
  "Por enquanto, quero apenas mais informações":"Receber informações primeiro"
};
export const priorityHints = ["CRM & Sales","AI Assistant","Cloud & Security","Business Automation","Digital Presence","Soluções integradas","Consultoria estratégica"];
export const resourceExclusive = groups.resources[1].slice(-2);
export function chooseOption(key:string,selected:string[],option:string,checked:boolean):string[] {
  if(key==="priorities") return [option];
  if(!checked) return selected.filter(x=>x!==option);
  if(resourceExclusive.includes(option)) return [option];
  return [...selected.filter(x=>!resourceExclusive.includes(x)&&x!==option),option];
}
export const labels: Record<string,string> = {name:"Nome completo",company:"Empresa", email:"E-mail",whatsapp:"WhatsApp",channels:"Redes sociais ou site (opcional)"};
export const limits: Record<string,number> = {name:120,company:160,email:254,whatsapp:24,channels:1200};
export type Answers = Record<string, string | string[]>;
export function issue(a: Answers, k:string) {
  const v=a[k];
  if (k==="privacy") return v==="yes" ? "" : "Confirme a leitura da política de privacidade.";
  if(k==="channels" && (v===undefined || typeof v==="string" && !v.trim())) return "";
  if(multi(k)){
    if(!Array.isArray(v) || !v.length || new Set(v).size!==v.length || !v.every(x=>groups[k][1].includes(x))) return "Selecione uma opção válida.";
    if(k==="priorities" && v.length!==1) return "Escolha apenas o desafio principal.";
    if(k==="resources" && v.length>1 && v.some(x=>resourceExclusive.includes(x))) return "Escolha ferramentas específicas ou uma das opções gerais.";
    return "";
  }
  if(typeof v!=="string" || !v.trim() || v.includes("\0")) return "Preencha este campo.";
  if(groups[k]){
    if(!groups[k][1].includes(v)) return "Escolha uma opção válida.";
    const other=a[k+"Other"];
    if(v==="Outro" && (typeof other!=="string" || !other.trim() || other.length>180 || other.includes("\0"))) return "Descreva a outra opção.";
  }
  if(v.length>limits[k] || (k==="name" && v.trim().length<2)) return "Revise o tamanho do campo.";
  if(k==="email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return "Informe um e-mail válido.";
  if(k==="whatsapp" && (!/^\+?[\d ().-]+$/.test(v) || !/^\d{10,15}$/.test(v.replace(/\D/g,"")))) return "Informe o WhatsApp com DDD.";
  return "";
}
