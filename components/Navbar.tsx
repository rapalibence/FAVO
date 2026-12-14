"use client";

import { useEffect, useState } from "react";
import type { Copy } from "@/lib/content";
import { LANG_PATH, otherLang, type Lang } from "@/lib/i18n";
import { NAV } from "@/lib/structure";
import { UI } from "@/lib/ui";

export default function Navbar({ lang, labels, download }: { lang: Lang; labels: Copy["nav"]; download: string }) {
  const ui = UI[lang];
  const other = otherLang(lang);
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);

  // Aktív szekció jelzése a menüben (scrollspy)
  useEffect(() => {
    const ids = NAV.map((n) => n.href.slice(1));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length || !("IntersectionObserver" in window)) return;
    const visible = new Map<string, boolean>();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => visible.set(e.target.id, e.isIntersecting));
        const first = ids.find((id) => visible.get(id));
        setCurrent(first ?? null);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setSticky(window.scrollY > 100);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth > 991 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div
      role="banner"
      data-collapse="medium"
      className={`navbar w-nav${sticky ? " is-sticky" : ""}${open ? " is-open" : ""}`}
    >
      <div className="container w-container">
        <div className="head-sec">
          <a href="#top" aria-label={ui.backToTop} className="brand w-nav-brand w--current" onClick={close}>
            <img src="/images/favo-logo.svg" alt="FAVO" width={131} height={50} />
          </a>
          <nav id="fo-menu" aria-label={ui.mainNav} className="nav-menu w-nav-menu">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`nav-link w-nav-link${current === item.href.slice(1) ? " is-current" : ""}`}
                aria-current={current === item.href.slice(1) ? "location" : undefined}
                onClick={close}
              >
                {labels[item.key]}
              </a>
            ))}
            <a
              href={LANG_PATH[other]}
              hrefLang={other}
              lang={other}
              className="nav-link w-nav-link nav-lang"
              aria-label={ui.langSwitch.label}
            >
              {ui.langSwitch.code}
            </a>
            <div className="navigation-button-wraper">
              <a href="#letoltes" className="nav-button w-button" onClick={close}>
                {download}
              </a>
            </div>
          </nav>
          <button
            type="button"
            className={`menu-button w-nav-button${open ? " w--open" : ""}`}
            aria-label={open ? ui.menuClose : ui.menuOpen}
            aria-expanded={open}
            aria-controls="fo-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <img src="/images/menu-icon.svg" alt="" width={24} height={24} />
          </button>
        </div>
      </div>
    </div>
  );
}
