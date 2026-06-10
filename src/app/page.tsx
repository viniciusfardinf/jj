"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Fan,
  Home as HomeIcon,
  Instagram,
  MessageCircle,
  PhoneCall,
  ShieldCheck,
  Snowflake,
  Timer,
  Wrench,
  Zap,
} from "lucide-react";
import Header, { whatsappUrl } from "../components/Header";

const instagramUrl = "https://www.instagram.com/jjota.solucoes/";
const reelUrl = "https://www.instagram.com/p/DYu5pt6A5BD/";

const credibility = [
  { icon: Timer, title: "Atendimento rápido", text: "Resposta em até 2h" },
  { icon: ShieldCheck, title: "Serviço garantido", text: "Acabamento limpo e seguro" },
  { icon: HomeIcon, title: "Residencial", text: "Instalações e manutenções" },
  { icon: Building2, title: "Comercial", text: "Rotina técnica para empresas" },
];

const services = [
  {
    icon: Zap,
    title: "Elétrica",
    text: "Instalações, manutenções e projetos elétricos com foco em segurança, organização do quadro e diagnóstico claro antes da execução.",
    items: ["Instalação e troca de tomadas", "Iluminação interna e externa", "Quadros, disjuntores e proteção", "Correção de falhas e sobrecargas"],
  },
  {
    icon: Fan,
    title: "Ar-condicionado e climatização",
    text: "Instalação, limpeza e manutenção de equipamentos para manter o ambiente confortável, eficiente e sem improviso aparente.",
    items: ["Instalação de split", "Higienização e limpeza técnica", "Manutenção preventiva", "Correção de vazamentos e baixo rendimento"],
  },
  {
    icon: Snowflake,
    title: "Refrigeração",
    text: "Atendimento para refrigeração em geral, buscando recuperar desempenho, reduzir paradas e preservar equipamentos essenciais.",
    items: ["Geladeiras e freezers", "Equipamentos comerciais", "Troca de componentes", "Diagnóstico de falhas de refrigeração"],
  },
];

const process = [
  { icon: MessageCircle, title: "Contato", text: "Você chama no WhatsApp e envia o local, fotos ou vídeo do que precisa." },
  { icon: ClipboardCheck, title: "Orçamento", text: "A demanda é avaliada com clareza para combinar escopo, prazo e materiais." },
  { icon: Wrench, title: "Execução", text: "O serviço é feito com ferramenta adequada, atenção ao acabamento e segurança." },
  { icon: CheckCircle2, title: "Entrega", text: "Teste final, orientação de uso e garantia do serviço combinado." },
];

const fadeUp = {
  initial: { opacity: 0, y: 22 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.55, ease: "easeOut" },
};

export default function Home() {
  const currentYear = new Date().getFullYear();

  return (
    <>
      <Header />

      <main className="bg-[var(--page-bg)] text-[var(--text)]">
        <section className="relative overflow-hidden border-b border-[var(--line)] pt-28 lg:pt-32">
          <div className="absolute inset-0 -z-10 bg-[linear-gradient(135deg,rgba(249,115,22,0.09)_0,transparent_30%),linear-gradient(90deg,transparent_0,rgba(251,191,36,0.05)_58%,transparent_100%)]" />
          <div className="mx-auto grid min-h-[calc(100vh-5rem)] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:px-8 lg:py-20">
            <motion.div {...fadeUp} className="max-w-3xl">
              <h1 className="max-w-4xl text-4xl font-black leading-[1.02] tracking-normal text-[var(--text)] sm:text-6xl lg:text-7xl">
                Soluções Elétricas, Ar-Condicionado e Refrigeração
              </h1>
              <p className="mt-7 max-w-2xl text-lg leading-8 text-[var(--muted)] sm:text-xl">
                Serviço técnico para quem quer resolver certo: avaliação objetiva, instalação bem feita e manutenção sem enrolação, com segurança do começo ao fim.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-extrabold text-white shadow-[0_18px_40px_rgba(249,115,22,0.28)] transition hover:bg-[var(--accent-strong)]"
                >
                  <MessageCircle size={19} />
                  Solicitar Orçamento via WhatsApp
                </a>
                <a
                  href="#servicos"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-7 py-4 text-sm font-extrabold text-[var(--text)] transition hover:border-[var(--accent)]"
                >
                  Ver serviços
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.div>

            <motion.div {...fadeUp} transition={{ ...fadeUp.transition, delay: 0.12 }} className="relative">
              <div className="relative mx-auto max-w-[560px] overflow-hidden rounded-full shadow-2xl shadow-black/25">
                <Image
                  src="/jj-logo.jpeg"
                  alt="JJ Soluções Elétricas"
                  width={900}
                  height={900}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </section>

        <section aria-label="Credibilidade" className="border-b border-[var(--line)] bg-[var(--section-bg)]">
          <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[var(--line)] px-4 sm:grid-cols-2 sm:divide-x sm:divide-y-0 sm:px-6 lg:grid-cols-4 lg:px-8">
            {credibility.map((item) => (
              <div key={item.title} className="flex items-center gap-4 py-7 sm:px-6">
                <item.icon className="h-6 w-6 shrink-0 text-[var(--accent)]" />
                <div>
                  <h2 className="text-sm font-extrabold text-[var(--text)]">{item.title}</h2>
                  <p className="mt-1 text-sm text-[var(--muted)]">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="servicos" className="bg-[var(--page-bg)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="max-w-3xl">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[var(--accent)]">Serviços</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-[var(--text)] sm:text-5xl">
                O essencial bem feito, sem prometer o que não precisa.
              </h2>
              <p className="mt-5 text-lg leading-8 text-[var(--muted)]">
                Três frentes técnicas para atender casas e comércios com diagnóstico, execução e entrega organizados.
              </p>
            </motion.div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {services.map((service, index) => (
                <motion.article
                  key={service.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: index * 0.08 }}
                  className="group flex min-h-full flex-col rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6 transition hover:-translate-y-1 hover:border-[var(--accent)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                      <service.icon size={23} />
                    </div>
                  </div>
                  <h3 className="mt-9 text-2xl font-black text-[var(--text)]">{service.title}</h3>
                  <p className="mt-4 leading-7 text-[var(--muted)]">{service.text}</p>
                  <ul className="mt-7 space-y-3">
                    {service.items.map((item) => (
                      <li key={item} className="flex gap-3 text-sm font-semibold text-[var(--text)]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-9 inline-flex items-center gap-2 text-sm font-black text-[var(--accent)]"
                  >
                    Solicitar orçamento
                    <ArrowUpRight size={16} className="transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                </motion.article>
              ))}
            </div>

            <motion.div {...fadeUp} className="mt-10 flex flex-col gap-4 rounded-2xl border border-[var(--line)] bg-[var(--section-bg)] p-6 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="text-lg font-black text-[var(--text)]">Trabalhos reais no Instagram</h3>
              </div>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-extrabold text-[var(--text)] transition hover:border-[var(--accent)]"
              >
                <Instagram size={17} />
                Abrir Instagram
              </a>
            </motion.div>
          </div>
        </section>

        <section id="processo" className="border-y border-[var(--line)] bg-[var(--section-bg)] py-24 sm:py-28">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[var(--accent)]">Como trabalhamos</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-[var(--text)] sm:text-5xl">
                Do primeiro contato à entrega, tudo combinado com clareza.
              </h2>
            </motion.div>

            <div className="mt-14 grid gap-5 md:grid-cols-4">
              {process.map((step, index) => (
                <motion.article
                  key={step.title}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: index * 0.08 }}
                  className="relative rounded-2xl border border-[var(--line)] bg-[var(--surface)] p-6"
                >
                  <span className="text-xs font-black text-[var(--subtle)]">0{index + 1}</span>
                  <step.icon className="mt-8 h-7 w-7 text-[var(--accent)]" />
                  <h3 className="mt-6 text-xl font-black text-[var(--text)]">{step.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <section id="contato" className="bg-[var(--page-bg)] py-24 sm:py-28">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <motion.div {...fadeUp}>
              <p className="text-sm font-black uppercase tracking-[0.22em] text-[var(--accent)]">Contato</p>
              <h2 className="mt-4 text-3xl font-black leading-tight text-[var(--text)] sm:text-5xl">
                Precisa de um profissional confiável?
              </h2>
              <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[var(--muted)]">
                Chame no WhatsApp, envie o local do serviço e uma foto ou vídeo. Isso ajuda a acelerar o orçamento.
              </p>
              <div className="mt-9 flex justify-center">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-8 py-4 text-sm font-extrabold text-white shadow-[0_18px_40px_rgba(249,115,22,0.28)] transition hover:bg-[var(--accent-strong)]"
                >
                  <PhoneCall size={19} />
                  Abrir WhatsApp
                </a>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 bg-[#05070b] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex items-center gap-4">
            <Image
              src="/jj-logo.jpeg"
              alt="Logotipo da JJ Soluções Elétricas"
              width={54}
              height={54}
              className="h-[54px] w-[54px] rounded-full border border-orange-500/40 object-cover"
            />
            <div>
              <p className="font-black tracking-[0.14em]">JJ SOLUÇÕES ELÉTRICAS</p>
              <p className="mt-1 text-sm text-slate-400">Muniz Freire - ES</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-200 transition hover:border-orange-500">
              <Instagram size={16} />
              Instagram
            </a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm font-bold text-slate-200 transition hover:border-orange-500">
              <MessageCircle size={16} />
              WhatsApp
            </a>
          </div>
          <p className="text-sm text-slate-500">© {currentYear} JJ Soluções Elétricas. Todos os direitos reservados.</p>
        </div>
      </footer>

      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-5 right-5 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_18px_40px_rgba(37,211,102,0.34)] transition hover:scale-105"
        aria-label="Abrir WhatsApp da JJ Soluções Elétricas"
      >
        <MessageCircle size={30} fill="currentColor" />
      </a>
    </>
  );
}
