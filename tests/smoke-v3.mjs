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
    assert.ok(html.includes("https://docs.google.com/forms/d/e/1FAIpQLSc48ZxTniRGYpkGBQBCAIs3yQCd4cr-Mf1AvnQg6JFyQ4ieDg/viewform"));
    assert.ok(html.includes("Começar diagnóstico"));
    assert.ok(!html.includes("<form") && !html.includes("<iframe"), "No duplicate form or eager embed");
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
const sample = { name: "Teste local", email: "test@example.invalid", description: "Solicitação fictícia exclusivamente para teste local.", service: "CRM e automação comercial", segment: "Empresas em geral", privacyAccepted: true };
assert.equal((await post({...sample, privacyAccepted:false})).status,400); passed++;
assert.equal((await post({...sample, service:"inválido"})).status,400); passed++;
assert.equal((await post({...sample, segment:"inválido"})).status,400); passed++;
assert.equal((await post({...sample,website:"bot"})).status,200); passed++;
// Local env only: a valid payload must pass validation and safely report missing configuration.
assert.equal((await post(sample)).status,503); passed++;
console.log(`${passed} smoke tests passed`);
