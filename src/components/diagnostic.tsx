"use client";

import Image from "next/image";
import { useRef, useState, type FormEvent } from "react";
import { groups, labels, limits, multi, issue, steps, displayLabels, priorityHints, chooseOption, type Answers } from "@/config/diagnostic";
import { InstagramIcon } from "@/components/icons";
import styles from "./diagnostic.module.css";
import { trackConfirmedDiagnosticLead } from "@/lib/meta-pixel";

const titles=["Contato e presença digital","Perfil da empresa","Ferramentas e prioridades","Prazo e reunião"];
const sectionHints=["Como podemos entrar em contato?","Conte um pouco sobre a sua operação.","Vamos entender suas ferramentas e identificar o primeiro passo.","Diga quando e como prefere conversar."];
const priorityArt=["solucao-crm","solucao-ia","solucao-cloud","solucao-automacao","solucao-presenca","integracao","etapa-1"];
const segmentArt=["cafeteria","clinica","contabilidade","advocacia","empresas","empresas","solucao-ia","empresas",null];
export function Diagnostic({plan}:{plan?:string}){
  const [step,move]=useState(-1);
  const [error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  const [answers,set]=useState<Answers>({});
  const [done,finish]=useState(false);
  const ref=useRef<HTMLHeadingElement>(null);
  const id=useRef("");
  const sending=useRef(false);
  function go(n:number){
    move(n);setError("");
    requestAnimationFrame(()=>ref.current?.focus());
  }
  function update(k:string,v:string|string[]){
    set(a=>({...a,[k]:v}));setError("");
  }
  async function submit(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(sending.current)return;
    for(const k of steps[step]){
      const msg=issue(answers,k);
      if(msg){
        setError((labels[k]||groups[k]?.[0]||"Privacidade")+" — "+msg);
        const key=answers[k]==="Outro" && groups[k]?k+"Other":k;
        e.currentTarget.querySelector<HTMLElement>('[name="'+key+'"]')?.focus();
        return;
      }
    }
    if(step<3)return go(step+1);
    sending.current=true;setBusy(true);
    try {
      id.current ||= crypto.randomUUID();
      const response=await fetch("/api/contato",{method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...answers,plan,id:id.current}),signal:AbortSignal.timeout(15000)});
      const data=await response.json();
      if(response.status!==201 || data.ok!==true){
        setError(data.error||"Envio não confirmado. Tente novamente.");return;
      }
      trackConfirmedDiagnosticLead(id.current,response.status,data.ok);
      set({});finish(true);go(-1);
    } catch {setError("Não conseguimos confirmar o envio. Confira sua conexão e tente novamente.");}
    finally {setBusy(false);sending.current=false;}
  }
  if(step<0)return <div className={styles.wrap}><div className={styles.card}>
    <div className={styles.copy}>
      <p className={styles.kicker}>WOA TEC · {done?"Confirmação":"3 a 5 minutos"}</p>
      <h2 tabIndex={-1} ref={ref}>{done?"Diagnóstico recebido":"Diagnóstico Digital e Comercial"}</h2>
      <p className={styles.summary}>{done?"A equipe da WOA TEC vai analisar suas respostas e entrar em contato.":"Conte como sua empresa trabalha e o que deseja melhorar. Vamos identificar quais soluções fazem sentido para você."}</p>
      {plan && <p className={styles.plan}>Plano de interesse: <strong>{plan}</strong></p>}
      {!done && <><button type="button" className={styles.start} onClick={()=>go(0)}>Começar diagnóstico</button>
      <p className={styles.note}>8 perguntas · <a href="/privacidade">Privacidade</a></p></>}
    </div>
    <div className={styles.art}><Image src="/images/visual/etapa-1.webp" width={320} height={320} alt="" /></div>
  </div></div>;
  return <div className={styles.wrap}><form className={styles.form} noValidate onSubmit={submit}>
    <header className={styles.stepHeader}>
      <div className={styles.headerCopy}><p>WOA TEC · Etapa {step+1} de 4</p>
        <h2 ref={ref} tabIndex={-1}>{titles[step]}</h2>
        <span className={styles.subtitle}>{sectionHints[step]}</span>
        {plan && <p className={styles.headerPlan}>Plano de interesse: {plan}</p>}
      </div>
      <Image className={styles.stepArt} src={`/images/visual/etapa-${step+1}.webp`} width={132} height={132} alt="" />
      <div className={styles.stepTrack} aria-hidden="true">{titles.map((label,i)=><span key={label} className={i<=step?styles.activeStep:""} />)}</div>
      <progress className={styles.srOnly} max={4} value={step+1} aria-label="Progresso do diagnóstico" />
    </header>
    <fieldset disabled={busy} className={`${styles.body} ${step===0?styles.contactBody:""}`}>
      {steps[step].map(k=>{
        const value=answers[k]??"";
        if(k==="privacy")return <div key={k}><a href="/privacidade" target="_blank" rel="noopener noreferrer">Consultar Política de Privacidade</a>
          <label className={styles.choice}><input type="checkbox" name={k} checked={value==="yes"} onChange={e=>update(k,e.target.checked?"yes":"")}/>Li a política e estou ciente do uso dos dados para análise e contato comercial.</label></div>;
        if(k==="channels") return <div key={k} className={styles.channels}>
          <label htmlFor="diagnostic-channels"><span className={styles.socialIcon}><InstagramIcon /></span>{labels[k]}</label>
          <input id="diagnostic-channels" name={k} type="text" placeholder="@suaempresa ou www.suaempresa.com.br" maxLength={limits[k]} value={value} onChange={e=>update(k,e.target.value)} />
          <small>Se tiver mais de um canal, separe por vírgula.</small>
        </div>;
        if(labels[k])return <label key={k}>{labels[k]}
          <input name={k} type={k==="email"?"email":k==="whatsapp"?"tel":"text"} autoComplete={k==="company"?"organization":k==="whatsapp"?"tel":k}
            placeholder={k==="whatsapp"?"(61) 99999-9999":k==="email"?"voce@empresa.com.br":k==="company"?"Nome da sua empresa":"Seu nome completo"} maxLength={limits[k]} value={value} onChange={e=>update(k,e.target.value)}/></label>;
        const [question,options]=groups[k];
        const selected=Array.isArray(value)?value:[];
        return <fieldset key={k} className={styles.question}><legend>{question}</legend>
          {k==="resources"&&<small>Selecione as ferramentas que utiliza. As duas últimas opções são exclusivas.</small>}
          {k==="priorities"&&<small>Escolha uma prioridade. A equipe poderá avaliar outras necessidades com você.</small>}
          {options.map((o,i)=>{
            const art=k==="priorities"?priorityArt[i]:k==="segment"?segmentArt[i]:null;
            return <label key={o} className={`${styles.choice} ${art?styles.visualChoice:""}`}>
              <input type={k==="resources"?"checkbox":"radio"} name={k} value={o} checked={multi(k)?selected.includes(o):o===value}
                onChange={e=>update(k,multi(k)?chooseOption(k,selected,o,e.target.checked):o)}/>
              {art&&<Image src={`/images/visual/${art}.webp`} width={40} height={40} alt="" className={styles.optionArt}/>}
              <span>{displayLabels[o]||o}{k==="priorities"&&<small>{priorityHints[i]}</small>}</span>
            </label>;
          })}
          {value==="Outro"&&<label>Especifique<input name={k+"Other"} type="text" maxLength={180} value={answers[k+"Other"]??""} onChange={e=>update(k+"Other",e.target.value)}/></label>}
        </fieldset>;
      })}
      {error&&<p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.actions}><button type="button" onClick={()=>go(step-1)}>Voltar</button>
        <button type="submit" className={styles.start}>{busy?"Enviando…":step===3?"Enviar diagnóstico":"Continuar"}</button></div>
    </fieldset>
  </form></div>;
}
