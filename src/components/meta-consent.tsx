"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import styles from "./meta-consent.module.css";

import {
  STORAGE_KEY, readAdvertisingConsent, setAdvertisingConsent, trackPageView,
  type Choice,
} from "@/lib/meta-pixel";

export function MetaConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<Choice | null | "loading">("loading");
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  useEffect(() => {
    // Read persisted consent after mount, without a synchronous state update
    // inside the effect (react-hooks/set-state-in-effect).
    function sync() {
      const stored = readAdvertisingConsent();
      setAdvertisingConsent(stored);
      setChoice(stored);
    }
    const task = window.setTimeout(sync, 0);
    function onStorage(event: StorageEvent) {
      if (event.key === STORAGE_KEY || event.key === null) sync();
    }
    window.addEventListener("storage", onStorage);
    return () => {
      window.clearTimeout(task);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  useEffect(() => {
    if (choice === "accepted") trackPageView(pathname ?? "/");
  }, [choice, pathname]);

  function decide(next: Choice) {
    // Update in-memory consent synchronously before any tracking can occur.
    setAdvertisingConsent(next, true);
    setChoice(next);
    setPreferencesOpen(false);
  }

  if (choice === "loading") return null;

  return (
    <>
      <button
        type="button"
        className={styles.preferencesButton}
        onClick={() => setPreferencesOpen((open) => !open)}
        aria-expanded={preferencesOpen}
        aria-controls={preferencesOpen ? "advertising-preferences" : undefined}
        aria-label="Revisar preferências de cookies de publicidade"
      >
        Cookies de publicidade
      </button>
      {preferencesOpen && (
        <section id="advertising-preferences" className={styles.panel} role="region" aria-label="Preferências de publicidade">
          <h2>Suas escolhas de privacidade</h2>
          <p>
            Podemos usar o Meta Pixel para medir visitas e diagnósticos concluídos e avaliar anúncios da WOA TEC.
            Se você recusar, não carregaremos esse rastreador.
            A sua escolha não impede a navegação nem o contato com a empresa.
          </p>
          <p className={styles.details}>
            O serviço pode receber informações técnicas de navegação e usar cookies.
            Não enviamos as respostas nem os dados de contato do formulário para o Pixel.
            Consulte a <Link href="/privacidade">Política de Privacidade</Link>.
          </p>
          <div className={styles.actions}>
            <button type="button" onClick={() => decide("rejected")} className={styles.reject}>
              Recusar publicidade
            </button>
            <button type="button" onClick={() => decide("accepted")} className={styles.accept}>
              Aceitar publicidade
            </button>
            <button type="button" onClick={() => setPreferencesOpen(false)} className={styles.close}>
              Fechar
            </button>
          </div>
        </section>
      )}
    </>
  );
}
