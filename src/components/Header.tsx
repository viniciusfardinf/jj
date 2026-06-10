"use client";

import Image from "next/image";
import React from "react";
import { Menu, Moon, Phone, Sun, X } from "lucide-react";

const whatsappMessage = `Olá! Vim pelo site e gostaria de conhecer mais sobre os serviços da JJ Soluções Elétricas`;

export const whatsappUrl = `https://wa.me/5528999564523?text=${encodeURIComponent(whatsappMessage)}`;

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#processo", label: "Como trabalhamos" },
  { href: "#contato", label: "Contato" },
];

export default function Header() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [theme, setTheme] = React.useState<"dark" | "light">("dark");

  React.useEffect(() => {
    const storedTheme = window.localStorage.getItem("jj-theme");
    const initialTheme = storedTheme === "light" ? "light" : "dark";
    setTheme(initialTheme);
    document.documentElement.dataset.theme = initialTheme;
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    window.localStorage.setItem("jj-theme", nextTheme);
    document.documentElement.dataset.theme = nextTheme;
  }

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[var(--line)] bg-[var(--header-bg)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <a href="#" className="flex min-w-0 items-center gap-3" aria-label="JJ Soluções Elétricas">
          <Image
            src="/jj-logo.jpeg"
            alt="Logotipo da JJ Soluções Elétricas"
            width={52}
            height={52}
            priority
            className="h-[52px] w-[52px] rounded-full border border-[var(--logo-ring)] object-cover shadow-sm"
          />
          <div className="hidden min-w-0 sm:block">
            <span className="block text-sm font-extrabold tracking-[0.18em] text-[var(--text)]">JJ SOLUÇÕES</span>
            <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
              Elétricas
            </span>
          </div>
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Navegação principal">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-semibold text-[var(--muted)] transition hover:text-[var(--accent)]">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)] transition hover:border-[var(--accent)]"
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
            title={theme === "dark" ? "Tema claro" : "Tema escuro"}
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-extrabold text-white shadow-[0_12px_28px_rgba(249,115,22,0.24)] transition hover:bg-[var(--accent-strong)]"
          >
            <Phone size={17} />
            Solicitar Orçamento
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)]"
            aria-label={theme === "dark" ? "Ativar tema claro" : "Ativar tema escuro"}
          >
            {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--text)]"
            aria-label="Abrir menu principal"
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {isOpen ? (
        <div className="border-t border-[var(--line)] bg-[var(--page-bg)] px-4 py-5 md:hidden">
          <nav className="space-y-2" aria-label="Navegação mobile">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block rounded-lg px-3 py-3 text-sm font-bold text-[var(--text)] hover:bg-[var(--surface)]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-5 py-3 text-sm font-extrabold text-white"
          >
            <Phone size={17} />
            Solicitar Orçamento
          </a>
        </div>
      ) : null}
    </header>
  );
}
