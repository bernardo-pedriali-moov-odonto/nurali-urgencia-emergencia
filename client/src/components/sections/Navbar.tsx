import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = [["A clínica", "#experience"], ["Tratamentos", "#treatments"], ["Atendimento", "#specialist"], ["Contato", "#contact"]];
  const whatsapp = whatsappUrl();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return <nav className={`sticky left-0 right-0 top-0 z-50 px-5 py-4 transition-[background-color,box-shadow,border-color] duration-500 ease-out md:px-10 ${
    scrolled
      ? "border-b border-[#1C1A18]/10 bg-[#F9F8F6]/90 shadow-[0_8px_30px_rgba(28,26,24,0.08)] backdrop-blur-md"
      : "border-b border-transparent bg-[#F9F8F6]"
  }`}>
    <div className="mx-auto flex max-w-7xl items-center justify-between">
      <a href="#hero" aria-label={`${siteConfig.brandName}, início`}>
        <img src="/brand/selo-circular.jpg" alt="" aria-hidden="true" className="h-10 w-10 rounded-full object-cover md:hidden" />
        <img src="/brand/logo-principal.jpg" alt={siteConfig.brandName} className="hidden h-14 w-40 object-contain mix-blend-multiply md:block" />
      </a>
      <div className="hidden items-center gap-8 md:flex">{links.map(([name, href]) => <a key={name} href={href} className="shine-link text-xs uppercase tracking-[0.13em] text-[#3f3730]/75 hover:text-[#9a6e3e]">{name}</a>)}</div>
      <a href={whatsapp} target="_blank" rel="noreferrer" className="hidden rounded-full bg-[#3f3730] px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#EFDCB5] transition hover:bg-[#9a6e3e] md:block">Agendar avaliação</a>
      <button className="text-[#3f3730] md:hidden" onClick={() => setOpen(!open)} aria-label={open ? "Fechar menu" : "Abrir menu"}>{open ? <X /> : <Menu />}</button>
    </div>
    <div className={`${open ? "max-h-96 py-4 opacity-100" : "max-h-0 opacity-0"} overflow-hidden transition-all md:hidden`}>
      {links.map(([name, href]) => <a key={name} href={href} onClick={() => setOpen(false)} className="block border-t border-[#3f3730]/10 py-4 text-sm text-[#3f3730]">{name}</a>)}
      <a href={whatsapp} target="_blank" rel="noreferrer" className="mt-2 block rounded-full bg-[#3f3730] px-5 py-3 text-center text-xs uppercase tracking-[0.12em] text-[#EFDCB5]">Agendar avaliação</a>
    </div>
  </nav>;
}