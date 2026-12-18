# Diagnóstico da WOA TEC

A página inicial e /contato reutilizam Diagnostic. As respostas vão ao servidor Next.js em POST /api/contato e depois a public.woatec_diagnostics no projeto woatec-diagnostico (São Paulo). A rota substitui o contrato anterior de contato. Não aplicar o antigo contact_requests.sql.

O script supabase/sql/diagnostics.sql já foi aplicado ao projeto. O acesso direto de visitantes é bloqueado. A API usa uma chave secreta exclusiva do projeto no cabeçalho apikey. Nunca expor chaves no cliente, em logs ou no Git.

## Homologação
1. Configurar SUPABASE_URL=https://naqylalmgcadutodoliv.supabase.co e SUPABASE_SECRET_KEY (sb_secret_...) no ambiente de Preview do projeto Vercel da WOA TEC. Não reutilizar credenciais da WOA Talk.
2. Executar npm run lint, npm run typecheck e npm run build. Para os testes sem credenciais iniciar npm start -- -H 127.0.0.1 -p 3071 e executar SMOKE_BASE_URL=http://127.0.0.1:3071 node tests/smoke-v3.mjs. Nunca rodar a suíte de falhas com chaves reais.
3. No preview preencher os quatro passos com dados fictícios e conferir uma única linha, alternativas, consentimento e plano. Verificar erro de rede, retorno entre etapas e visual em iOS e Android. Remover o registro fictício após conferir.
4. Antes da publicação confirmar retenção dos dados e limitação de requisições no WAF da rota POST /api/contato. Configurar as variáveis de produção somente no projeto correto, revisar com Oliver e validar após o deploy.
