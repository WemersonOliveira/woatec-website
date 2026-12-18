import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {stripTypeScriptTypes} from "node:module";
import {NextRequest,NextResponse} from "next/server.js";
const read=p=>readFileSync("src/"+p,"utf8");
const source=[read("config/plans.ts"),read("config/diagnostic.ts"),read("app/api/contato/route.ts")].join("\n").replace(/^import .*$/gm,"").replace(/^export /gm,"");
const env={SUPABASE_URL:"https://naqylalmgcadutodoliv.supabase.co",SUPABASE_SECRET_KEY:"mock-only"};
let result=201,calls=0,row;
const send=async (url,opts)=>{
  calls++;
  assert.equal(url,env.SUPABASE_URL+"/rest/v1/woatec_diagnostics");
  assert.equal(opts.headers.apikey,"mock-only");
  row=JSON.parse(opts.body);
  if(!result)throw Error("offline");
  return new Response(null,{status:result});
};
const handler=new Function("NextResponse","fetch","process",stripTypeScriptTypes(source)+"\nreturn POST")(NextResponse,send,{env});
const data={id:crypto.randomUUID(),name:"Teste",company:"QA",email:"qa@example.invalid",whatsapp:"(61) 99999-9999",channels:"Nenhum",segment:"Outro",segmentOther:"Educação",operation:"De 6 a 15 pessoas",resources:["Site ou plataforma digital"],priorities:["Fazer um diagnóstico para identificar prioridades"],timeline:"Em 2 a 3 meses",meeting:"Preciso alinhar com a equipe primeiro",privacy:"yes",plan:"Essentials"};
const request=()=>new NextRequest("http://localhost/api/contato",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(data)});
for (const [status,expected] of [[201,201],[409,409],[400,502],[0,503]]){
  result=status;
  const response=await handler(request());
  assert.equal(response.status,expected);
  assert.equal((await response.json()).ok===true,expected===201);
}
assert.equal(calls,4);
assert.equal(row.segment,"Outro: Educação");
assert.equal(row.whatsapp,"61999999999");
assert.equal(row.plan,"Essentials");
assert.equal(row.privacy_acknowledged,true);
assert.deepEqual(row.resources,data.resources);
result=201;
for (const channels of [undefined,"","  "]) {
  const payload={...data,channels};
  const res=await handler(new NextRequest("http://localhost/api/contato",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload)}));
  assert.equal(res.status,201);
  assert.equal(row.channels,"Não informado");
}
console.log("7 diagnostic API scenarios passed (mock)");

const rules=new Function(stripTypeScriptTypes(read("config/diagnostic.ts").replace(/^export /gm,""))+"\nreturn {groups,chooseOption,issue}")();
const [crm,wa]=rules.groups.resources[1];
const [basic,none]=rules.groups.resources[1].slice(-2);
const [first,second]=rules.groups.priorities[1];
assert.deepEqual(rules.chooseOption("resources",[crm,wa],none,true),[none]);
assert.deepEqual(rules.chooseOption("resources",[none],crm,true),[crm]);
assert.deepEqual(rules.chooseOption("resources",[basic],wa,true),[wa]);
assert.deepEqual(rules.chooseOption("resources",[crm],wa,true),[crm,wa]);
assert.deepEqual(rules.chooseOption("resources",[crm,wa],wa,false),[crm]);
assert.deepEqual(rules.chooseOption("priorities",[first],second,true),[second]);
assert.ok(rules.issue({priorities:[first,second]},"priorities"));
assert.ok(rules.issue({resources:[crm,none]},"resources"));
assert.equal(rules.issue({},"channels"),"");
assert.equal(rules.issue({channels:"@woatec"},"channels"),"");
console.log("10 selection and field rules passed");
