"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navigation } from "@/config/site";

export function Navigation() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 801px)");
    const close = () => setOpen(false);
    function outside(event: Event) {
      if (event.target instanceof Element && !event.target.closest("#main-nav, .menu-toggle")) close();
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        document.querySelector<HTMLButtonElement>(".menu-toggle")?.focus();
      }
    }
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <>
      <button
        className="menu-toggle"
        aria-expanded={open}
        aria-controls="main-nav"
        onClick={() => setOpen(!open)}
      >
        {open ? "Fechar ×" : "Menu +"}
      </button>
      <nav
        id="main-nav"
        aria-label="Navegação principal"
        className={open ? "navigation is-open" : "navigation"}
      >
        {navigation.map(([href, label]) => (
          <Link
            key={href}
            href={href}
            aria-current={pathname === href ? "page" : undefined}
            onClick={() => setOpen(false)}
          >
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
