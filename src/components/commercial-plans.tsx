"use client";

import { useState } from "react";
import { ButtonLink } from "@/components/ui";
import Image from "next/image";
import { pricing, formatPrice } from "@/config/plans";

export function CommercialPlans() {
  const [monthly, setMonthly] = useState(false);
  const plans = monthly ? pricing.monthly : pricing.projects;
  return (
    <section className="section container" id="planos" aria-labelledby="commercial-title">
      <h2 id="commercial-title">Uma solução para cada necessidade.</h2>
      <div className="commercial-tabs" role="group" aria-label="Modalidade de contratação">
        <button type="button" aria-pressed={!monthly} onClick={() => setMonthly(false)} className="button button-secondary">Projetos de implantação</button>
        <button type="button" aria-pressed={monthly} onClick={() => setMonthly(true)} className="button button-secondary">Planos mensais</button>
      </div>
      <div className={`grid gap-4 md:grid-cols-2 ${monthly ? "xl:grid-cols-4" : "xl:grid-cols-3"}`}>
        {plans.map((plan) => (
          <article className="price-card" key={plan.name}>
            <Image className="plan-art" src={`/images/visual/${plan.icon}.webp`} alt="" width={320} height={320} sizes="112px" />
            <h3>{plan.name}</h3>
            <div className="price">
              {pricing.visible ? <>{("startingAt" in plan && plan.startingAt) && <small>A partir de</small>}{formatPrice(plan.price)}{monthly && <span>/mês</span>}</> : "Sob consulta"}
            </div>
            <ButtonLink href={`/contato?plano=${encodeURIComponent(plan.name)}`} secondary>Consultar escopo</ButtonLink>
          </article>
        ))}
      </div>
      <p className="section-note">Valores de referência. O escopo e os custos de ferramentas de terceiros serão definidos na proposta comercial.</p>
    </section>
  );
}
