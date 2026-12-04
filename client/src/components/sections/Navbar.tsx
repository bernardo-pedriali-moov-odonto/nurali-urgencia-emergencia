import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { siteConfig } from "@/config/siteConfig";
import { whatsappUrl } from "@/lib/site";
import { DiamondSparkle } from "@/components/SparkleDecor";

const NAV_LINKS = [
  ["Emergências", "#emergencias"],
  ["Como funciona", "#como-funciona"],
  ["Tecnologia", "#tecnologia"],
  ["Tratamentos", "#tratamentos"],
  ["Dúvidas", "#duvidas"],
  ["Localização", "#localizacao"],
] as const;

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [hideTopBar, setHideTopBar] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setHideTopBar(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="site-nav">
      <div
        className={`mobile-topbar transition-all duration-300 lg:hidden ${
          hideTopBar ? "mobile-topbar--hidden" : ""
        }`}
        aria-label="Informações de atendimento de urgência"
        aria-hidden={hideTopBar}
      >
        <span className="mobile-topbar__dot" aria-hidden="true" />
        <span>Atendimento de urgência e consultas rápidas</span>
        <DiamondSparkle size={8} color="#E2C687" />
        <strong className="mobile-topbar__highlight">Emergências até às 23h</strong>
      </div>
      <div className="site-nav__inner">
        <a href="#inicio" className="brand-mark" aria-label={`${siteConfig.brandName}, início`}>
          <img
            src="/brand/logo-completo.png"
            alt={siteConfig.brandName}
            width={520}
            height={155}
            decoding="async"
            fetchPriority="high"
            onLoad={(event) => {
              event.currentTarget.nextElementSibling?.setAttribute("hidden", "true");
            }}
            onError={(event) => {
              const image = event.currentTarget;
              image.style.display = "none";
              image.nextElementSibling?.removeAttribute("hidden");
            }}
          />
          <span hidden>Nuráli</span>
        </a>
        <nav className="site-nav__links" aria-label="Navegação principal">
          {NAV_LINKS.map(([name, href]) => (
            <a key={href} href={href}>{name}</a>
          ))}
        </nav>
        <div className="site-nav__actions">
          <a className="site-nav__phone" href={`tel:+${siteConfig.whatsappNumber}`}>{siteConfig.whatsappDisplay}</a>
          <a
            href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
            target="_blank"
            rel="noreferrer"
            className="button button--gold button--nav"
          >
            Atendimento de urgência <ArrowUpRight size={15} />
          </a>
        </div>
        <button
          className="nav-toggle"
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      {open && (
        <nav className="mobile-nav" aria-label="Navegação móvel">
          {NAV_LINKS.map(([name, href]) => (
            <a key={href} href={href} onClick={() => setOpen(false)}>{name}</a>
          ))}
          <a
            className="button button--gold"
            href={whatsappUrl(siteConfig.whatsappMessages.emergency)}
            target="_blank"
            rel="noreferrer"
          >
            Atendimento de urgência
          </a>
          <a href={`tel:+${siteConfig.whatsappNumber}`}>Ligar {siteConfig.whatsappDisplay}</a>
        </nav>
      )}
    </header>
  );
}
