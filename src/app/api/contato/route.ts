import { NextRequest, NextResponse } from "next/server";
import { issue, multi, steps, type Answers } from "@/config/diagnostic";
import { pricing } from "@/config/plans";

export const runtime = "nodejs";
export async function POST(request: NextRequest) {
  const origin = request.headers.get("origin");

  if (origin && origin !== request.nextUrl.origin) {
    return NextResponse.json(
      { error: "Origem não permitida." },
      { status: 403 }
    );
  }

  if (!(request.headers.get("content-type") ?? "").includes("application/json")) {
    return NextResponse.json(
      { error: "Formato inválido." },
      { status: 415 }
    );
  }

  if (Number(request.headers.get("content-length") || 0) > 12000) {
    return NextResponse.json(
      { error: "Solicitação muito grande." },
      { status: 413 }
    );
  }

  let body: Record<string, unknown>;

  try {
    const value: unknown = await request.json();

    if (!value || typeof value !== "object" || Array.isArray(value)) {
      throw new Error("invalid");
    }

    body = value as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: "Dados inválidos." },
      { status: 400 }
    );
  }

  const bad = () => NextResponse.json({error:"Revise as respostas do diagnóstico."},{status:400});
  if (body.website || typeof body.id !== "string" || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(body.id)) return bad();
  const answers = body as Answers;
  const plan = body.plan ?? null;
  if (plan!==null && ![...pricing.projects,...pricing.monthly].some(p=>p.name===plan)) return bad();
  const row:Record<string,unknown>={id:body.id,plan,privacy_notice_version:"2026-12-17"};
  for (const key of steps.flat()) {
    if (issue(answers,key)) return bad();
    const value=answers[key];
    if(key==="privacy") row.privacy_acknowledged=true;
    else if(multi(key)) row[key]=value;
    else if(key==="channels") row[key]=typeof value==="string" && value.trim() ? value.trim() : "Não informado";
    else if(key==="whatsapp") row[key]=String(value).replace(/\D/g,"");
    else row[key]=value==="Outro" && ["timeline","meeting","segment"].includes(key)
      ? "Outro: "+String(answers[key+"Other"]).trim() : String(value).trim();
  }
  const url=process.env.SUPABASE_URL?.replace(/\/$/,"");
  const secret=process.env.SUPABASE_SECRET_KEY;
  const unavailable=()=>NextResponse.json({error:"Serviço indisponível. Tente novamente em instantes."},{status:503});
  if (url!=="https://naqylalmgcadutodoliv.supabase.co" || !secret) return unavailable();
  try {
    const response=await fetch(url+"/rest/v1/woatec_diagnostics",{
      method:"POST", headers:{apikey:secret,"Content-Type":"application/json",Prefer:"return=minimal"},
      body:JSON.stringify(row),cache:"no-store",signal:AbortSignal.timeout(10000),redirect:"error"
    });
    if(response.status===409) return NextResponse.json({error:"Envio já registrado. Confira antes de reenviar."},{status:409});
    if(response.status!==201){
      console.error("Falha no diagnóstico",response.status);
      return NextResponse.json({error:"Não foi possível salvar. Tente novamente."},{status:502});
    }
    return NextResponse.json({ok:true},{status:201});
  } catch { return unavailable(); }
}
