"use client";

import Image from "next/image";
import Link from "next/link";
import { FileText, Languages, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { getDictionary, type Locale } from "@/lib/i18n";

export function GithubMark({ size = 17 }: { size?: number }) {
  return <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.28 1.15-.28 2.35 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>;
}

export function PortfolioHeader({ locale }: { locale: Locale }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeMenu = () => setMenuOpen(false);
  useEffect(() => {
    if (!menuOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!navRef.current?.contains(target) && !menuButtonRef.current?.contains(target)) setMenuOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen]);
  const d = getDictionary(locale);
  const targetLocale = locale === "ar" ? "en" : "ar";
  return <header className="site-header site-header-fixed">
    <a href="#top" className="brand-mark" onClick={closeMenu} aria-label={d.header.home}><span className="brand-avatar"><Image src="/developer-hero-576.webp" alt="" fill sizes="36px" /></span><span className="brand-copy">Bassam Alhakim<span>/</span></span></a>
    <nav ref={navRef} id="portfolio-primary-nav" className={`main-nav ${menuOpen ? "is-open" : ""}`} aria-label={locale === "ar" ? "التنقل الرئيسي" : "Primary navigation"}>
      <a href="#work" onClick={closeMenu}>{d.nav.selectedWork}</a><a href="#orasoft" onClick={closeMenu}>{d.nav.orasoft}</a><a href="#approach" onClick={closeMenu}>{d.nav.approach}</a><a href="#about" onClick={closeMenu}>{d.nav.about}</a><a href="#contact" onClick={closeMenu}>{d.nav.contact}</a>
    </nav>
    <div className="header-actions"><ResumeDownloadMenu locale={locale} variant="header" /><Link href={`/${targetLocale}`} className="header-icon-button" aria-label={`${d.language.label}: ${d.language.switchTo}`} title={d.language.switchTo}><Languages size={16} /></Link><button ref={menuButtonRef} type="button" className="menu-button" aria-controls="portfolio-primary-nav" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? d.header.closeMenu : d.header.menu} aria-expanded={menuOpen}>{menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}</button></div>
  </header>;
}

export function ResumeDownloadMenu({ locale, variant = "hero" }: { locale: Locale; variant?: "hero" | "header" }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const isArabic = locale === "ar";
  useEffect(() => {
    if (!open) return;
    const closeOnEscape = (event: KeyboardEvent) => { if (event.key === "Escape") setOpen(false); };
    const closeOnOutsideClick = (event: MouseEvent) => { if (menuRef.current && !menuRef.current.contains(event.target as Node)) setOpen(false); };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => { document.removeEventListener("keydown", closeOnEscape); document.removeEventListener("mousedown", closeOnOutsideClick); };
  }, [open]);
  const triggerLabel = isArabic ? "السيرة الذاتية العربية والإنجليزية" : "Arabic & English Resumes";
  return <div ref={menuRef} className={`resume-menu resume-menu-${variant}`} dir={isArabic ? "rtl" : "ltr"}>
    <button type="button" className={variant === "header" ? "header-icon-button" : "button button-light"} onClick={() => setOpen((value) => !value)} aria-haspopup="menu" aria-expanded={open} aria-label={triggerLabel} title={triggerLabel}>
      <FileText size={variant === "header" ? 16 : 17} />
      {variant === "hero" ? triggerLabel : null}
    </button>
    {open && <div className="resume-menu-panel" role="menu" aria-label={triggerLabel}>
      <a href="/Bassam_Alhakim_Arabic_Software_Engineer_Resume.pdf" download role="menuitem" onClick={() => setOpen(false)}><span>{isArabic ? "السيرة الذاتية — النسخة العربية" : "Resume — Arabic version"}</span><small>PDF · العربية</small></a>
      <a href="/Bassam_Alhakim_Software_Engineer_Resume.pdf" download role="menuitem" onClick={() => setOpen(false)}><span>{isArabic ? "السيرة الذاتية — النسخة الإنجليزية" : "Resume — English version"}</span><small>PDF · English</small></a>
    </div>}
  </div>;
}

export function ScrollProgress() {
  const progressRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const updateProgress = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
      progressRef.current?.style.setProperty("--scroll-progress", String(progress));
    };
    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });
    window.addEventListener("resize", updateProgress);
    return () => { window.removeEventListener("scroll", updateProgress); window.removeEventListener("resize", updateProgress); };
  }, []);
  return <div ref={progressRef} className="scroll-progress" aria-hidden="true" />;
}
