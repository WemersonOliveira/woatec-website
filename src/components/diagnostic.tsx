"use client";

import { ArrowIcon } from "@/components/icons";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import styles from "./diagnostic.module.css";

const formUrl = "https://docs.google.com/forms/d/e/1FAIpQLSc48ZxTniRGYpkGBQBCAIs3yQCd4cr-Mf1AvnQg6JFyQ4ieDg/viewform";
const title = "Diagnóstico Digital e Comercial";

export function Diagnostic({ plan }: { plan?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [started, setStarted] = useState(false);

  function start(event: MouseEvent<HTMLAnchorElement>) {
    const panel = dialog.current;
    if (!panel?.showModal || event.ctrlKey || event.metaKey || event.shiftKey ||
        event.altKey || event.button !== 0 ||
        window.matchMedia("(max-width: 700px), (max-height: 500px)").matches) return;

    // Keep the iframe mounted when closed so answers survive a pause on this page.
    panel.showModal();
    event.preventDefault();
    setStarted(true);
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <div className={styles.copy}>
          <p className={styles.kicker}>WOA TEC <span>·</span> 3 a 5 minutos</p>
          <h2>{title}</h2>
          <p className={styles.summary}>
            Conte como sua empresa atende clientes e organiza as vendas.
            Com suas respostas, vamos identificar onde a tecnologia pode ajudar.
          </p>
          {plan && <p className={styles.plan}>Plano de interesse: <strong>{plan}</strong>.
            Para incluir o plano na resposta, mencione o nome no primeiro campo.</p>}
          <a href={formUrl} target="_blank" rel="noopener noreferrer"
             className={styles.start} onClick={start}>
            {started ? "Reabrir diagnóstico" : "Começar diagnóstico"} <ArrowIcon />
          </a>
          <p className={styles.note}>8 perguntas no Google Forms · <Link href="/privacidade">Privacidade</Link></p>
        </div>
        <div className={styles.art} aria-hidden="true">
          <Image src="/images/visual/etapa-1.webp" width={320} height={320} sizes="(max-width: 620px) 88px, 245px" alt="" />
        </div>
      </div>
      <dialog ref={dialog} aria-label={title} className={styles.dialog}>
        <div className={styles.toolbar}>
          <strong>WOA TEC</strong>
          <a href={formUrl} target="_blank" rel="noopener noreferrer">Abrir em outra aba <ArrowIcon /></a>
          <button type="button" onClick={() => dialog.current?.close()}>Fechar ×</button>
        </div>
        {started && <iframe title={title} src={formUrl + "?embedded=true"} referrerPolicy="no-referrer" />}
      </dialog>
    </div>
  );
}
