"use client";

import { useEffect, useRef } from "react";
import { WhatsAppIcon } from "@/components/icons";
import { getWhatsAppUrl } from "@/config/site";

export function FloatingWhatsApp() {
  const href = getWhatsAppUrl();
  const ref = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const bubble = ref.current;
    if (!bubble) return;
    let frame = 0;
    const measure = () => {
      frame = 0;
      const box = bubble.getBoundingClientRect();
      const overlaps = Array.from(document.querySelectorAll(
        "main a, main button, footer a"
      )).some((action) => {
        const rect = action.getBoundingClientRect();
        return rect.width > 0 && rect.right > box.left - 5 && rect.left < box.right + 5 &&
          rect.bottom > box.top - 5 && rect.top < box.bottom + 5;
      });
      bubble.classList.toggle("over-action", overlaps);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(document.body);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    schedule();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  if (!href) return null;

  return (
    <a
      ref={ref}
      className="floating-whatsapp"
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Conversar com a WOA TEC pelo WhatsApp"
      aria-describedby="whatsapp-new-tab"
    >
      <WhatsAppIcon />
      <span id="whatsapp-new-tab" className="sr-only">Abre em nova aba. Confirme o envio da mensagem no WhatsApp.</span>
    </a>
  );
}
