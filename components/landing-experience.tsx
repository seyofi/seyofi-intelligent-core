"use client"

import { useEffect, useState } from "react"
import { ContactPanel } from "@/components/contact-panel"
import { Hero } from "@/components/hero"
import { SiteFooter } from "@/components/site-footer"
import { SiteHeader } from "@/components/site-header"
import { PricingSection, ServicesSection } from "@/components/services-pricing"
import { FaqSection, ProcessSection, WhySection } from "@/components/story-sections"
import { WorkGrid } from "@/components/work-grid"
import { copy, type Locale } from "@/lib/copy"
import type { WorkItem } from "@/lib/types"

export function LandingExperience({ projects }: { projects: WorkItem[] }) {
  const [lang, setLang] = useState<Locale>("ar")
  const content = copy[lang]

  useEffect(() => {
    const initial = new URLSearchParams(window.location.search).get("lang")
    if (initial === "en") setLang("en")
  }, [])

  function changeLanguage() {
    const next = lang === "ar" ? "en" : "ar"
    setLang(next)
    document.documentElement.lang = next
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr"
    const url = new URL(window.location.href)
    url.searchParams.set("lang", next)
    window.history.replaceState(null, "", url)
    window.dispatchEvent(new Event("langchange"))
  }

  return (
    <>
      <SiteHeader lang={lang} content={content} onLanguageChange={changeLanguage} />
      <main id="main">
        <Hero lang={lang} content={content} />
        <ServicesSection content={content} />
        <WorkGrid projects={projects} lang={lang} content={content} />
        <ProcessSection content={content} />
        <PricingSection content={content} />
        <WhySection content={content} />
        <FaqSection content={content} />
        <ContactPanel lang={lang} content={content} />
      </main>
      <SiteFooter content={content} />
    </>
  )
}
