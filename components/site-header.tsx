"use client"

import { useState } from "react"
import { BrandMark } from "@/components/brand-mark"
import type { Locale } from "@/lib/copy"

export function SiteHeader({
  lang,
  content,
  onLanguageChange,
}: {
  lang: Locale
  content: (typeof import("@/lib/copy").copy)[Locale]
  onLanguageChange: () => void
}) {
  const [menuOpen, setMenuOpen] = useState(false)
  const ids = ["services", "work", "pricing", "process", "about"]

  return (
    <>
      <a className="skip-link" href="#main">{content.skip}</a>
      <header className="site-header">
        <a className="brand-link" href="#hero" aria-label="SEYOFI Intelligent Core">
          <BrandMark />
        </a>
        <nav id="mobile-navigation" className={`main-nav${menuOpen ? " is-open" : ""}`} aria-label={lang === "ar" ? "التنقل الرئيسي" : "Main navigation"}>
          {content.nav.map((item, index) => (
            <a key={ids[index]} href={`#${ids[index]}`} onClick={() => setMenuOpen(false)}>{item}</a>
          ))}
        </nav>
        <div className="header-actions">
          <button className="language-button" type="button" onClick={onLanguageChange} lang={lang === "ar" ? "en" : "ar"}>
            {content.language}
          </button>
          <a className="button button--small button--primary header-cta" href="#contact">{content.contact}</a>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? content.closeMenu : content.menu}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span className={`menu-icon${menuOpen ? " is-open" : ""}`} aria-hidden="true" />
          </button>
        </div>
      </header>
    </>
  )
}
