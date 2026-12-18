// Run against a locally built instance: npm start -- --port 3071.
// No successful database insert is attempted: use an unconfigured local environment.
import assert from "node:assert/strict";
const base = process.env.SMOKE_BASE_URL ?? "http://localhost:3071";
let passed = 0;
async function page(path, checks) {
  const response = await fetch(base + path);
  assert.equal(response.status, 200, path);
  const html = await response.text();
  for (const check of checks) assert.ok(html.includes(check), path + ": " + check);
  assert.doesNotMatch(html, /[↗→]/u, path + ": use SVG arrows");
  assert.match(html, /<svg class="link-arrow"/);
  assert.equal((html.match(/class="social-mark"/g) ?? []).length, 2);
  if (path === "/") {
    assert.ok(html.includes('id="presenca-digital"'));
    assert.ok(html.includes('class="instagram-topics"'));
    assert.ok(html.includes("https://www.instagram.com/woatec/"));
  }
  if (path === "/" || path.startsWith("/contato")) {
    assert.doesNotMatch(html,/docs\.google\.com\/forms|<iframe/);
    assert.ok(html.includes("Começar diagnóstico"));
  }
  passed++;
}
await page("/", ["Tecnologia inteligente para", "transformar negócios.", "WOA CRM", "WOA AI Assistant", "WOA Cloud", "WOA Business Automation", "WOA Digital Presence", "Diagnóstico Digital e Comercial", "Black November 2026", "Super Aulas", "Aulas ao Vivo", "tecnologias-integradas.webp", "aguia-woatec.png"]);
await page("/solucoes", ["Cinco soluções", 'id="crm"', 'id="ia"', 'id="cloud"', 'id="automacao"', 'id="presenca"']);
await page("/sobre", ["Tecnologia e inteligência para empresas evoluírem"]);
await page("/projetos", ["Black November 2026", "Super Aulas", "Aulas ao Vivo", "Captura real", "PROJETO EM DESTAQUE"]);
await page("/planos", ["Essentials", "Operação Integrada", "Enterprise"]);
await page("/contato?plano=Digital%20Essentials", ["Plano de interesse:", "Essentials"]);
await page("/privacidade", ["segmento empresarial"]);
const post = (body) => fetch(base + "/api/contato", {
  method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body)
});
assert.ok(["localhost","127.0.0.1"].includes(new URL(base).hostname));
const sample={id:crypto.randomUUID(), name:"Teste local",company:"QA",email:"qa@example.invalid",whatsapp:"61999999999",channels:"Nenhum",segment:"Comércio ou varejo",operation:"De 6 a 15 pessoas",resources:["Site ou plataforma digital"],priorities:["Fazer um diagnóstico para identificar prioridades"],timeline:"Em 2 a 3 meses",meeting:"Preciso alinhar com a equipe primeiro",privacy:"yes"};
for(const override of [{privacy:""},{id:"x"},{segment:"invalido"},{segment:"Outro"},{website:"bot"},{plan:"x"},{resources:[]},{resources:["Site ou plataforma digital","Ainda não temos uma estrutura digital organizada"]},{resources:["Apenas ferramentas básicas sem integração","Ainda não temos uma estrutura digital organizada"]},{priorities:["Fazer um diagnóstico para identificar prioridades","Integrar várias soluções em uma única estrutura"]},{priorities:["x"]},{email:"x"},{whatsapp:"abc"},{timeline:""},{meeting:""}]){
  assert.equal((await post({...sample,...override})).status,400);passed++;
}
assert.equal((await post(sample)).status,503);passed++;
console.log(passed,"smoke tests passed");
