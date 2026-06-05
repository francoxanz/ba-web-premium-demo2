"use client";

import { AnimatePresence, motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { contact } from "@/data/contact";

const navItems = [
  { label: "Estudio", href: "#estudio" },
  { label: "Servicios", href: "#servicios" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Proceso", href: "#proceso" },
  { label: "FAQ", href: "#faq" },
  { label: "Contacto", href: "#contacto" }
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b text-warm backdrop-blur-xl transition-all duration-300 ${
        isScrolled
          ? "border-stone/18 bg-[#11100d]/95 shadow-[0_18px_54px_rgba(0,0,0,0.32)]"
          : "border-white/10 bg-[#11100d]/76 shadow-[0_12px_38px_rgba(0,0,0,0.18)]"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 md:h-20 md:px-8">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="BA inicio">
          <span className="relative grid h-10 w-10 place-items-center overflow-hidden border border-stone/60 bg-black transition-colors group-hover:border-copper md:h-12 md:w-12">
            <Image
              src={contact.logoImage}
              alt="BA Arquitectos & Desarrolladores"
              fill
              sizes="48px"
              className="object-contain p-1.5"
            />
          </span>
          <span className="hidden text-[11px] font-semibold uppercase leading-5 tracking-[0.22em] text-warm/88 sm:block">
            Arquitectos
            <br />& Desarrolladores
          </span>
        </a>

        <nav className="hidden items-center gap-7 text-[11px] font-semibold uppercase tracking-[0.18em] text-warm/82 lg:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group relative py-2 transition-colors hover:text-warm"
            >
              {item.label}
              <span className="absolute inset-x-0 -bottom-1 h-px origin-left scale-x-0 bg-copper transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href={contact.whatsappMessageUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden border border-copper/80 bg-copper/14 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-warm transition-colors hover:bg-copper hover:text-white sm:inline-flex"
          >
            Agendar reunión
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-stone/45 bg-[#11100d]/70 lg:hidden"
            aria-label="Abrir menú"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((value) => !value)}
          >
            <span className="grid gap-1.5">
              <span className={`block h-px w-5 bg-warm transition-transform ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
              <span className={`block h-px w-5 bg-warm transition-opacity ${isOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px w-5 bg-warm transition-transform ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen ? (
          <motion.div
            className="border-t border-stone/15 bg-carbon/98 px-4 py-5 shadow-[0_28px_70px_rgba(0,0,0,0.35)] lg:hidden"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <nav className="grid gap-1">
              {navItems.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="border-b border-stone/10 py-3.5 font-serif text-2xl text-warm"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <a
              href={contact.whatsappMessageUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-full justify-center bg-copper px-5 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-white"
            >
              Agendar reunión
            </a>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </header>
  );
}
