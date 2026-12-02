"use client";

import { useEffect, useState } from "react";
import { nav } from "@/lib/content";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [sticky, setSticky] = useState(false);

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
          <a href="#top" aria-label="FAVO – vissza az oldal tetejére" className="brand w-nav-brand w--current" onClick={close}>
            <img src="/images/favo-logo.svg" alt="FAVO" width={131} height={50} />
          </a>
          <nav id="fo-menu" aria-label="Fő navigáció" className="nav-menu w-nav-menu">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="nav-link w-nav-link" onClick={close}>
                {item.label}
              </a>
            ))}
            <div className="navigation-button-wraper">
              <a href="#letoltes" className="nav-button w-button" onClick={close}>
                Letöltés
              </a>
            </div>
          </nav>
          <button
            type="button"
            className={`menu-button w-nav-button${open ? " w--open" : ""}`}
            aria-label={open ? "Menü bezárása" : "Menü megnyitása"}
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
