import Script from "next/script"
import { BrandMark } from "@/components/brand-mark"
import type { Locale } from "@/lib/copy"

export function Hero({
  content,
  lang,
}: {
  content: (typeof import("@/lib/copy").copy)[Locale]
  lang: Locale
}) {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <canvas id="gl" className="hero-canvas" aria-hidden="true" />
      <div className="hero-fallback" aria-hidden="true"><BrandMark compact /></div>
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow hero-kicker" dir="ltr">{content.kicker}</p>
          <h1 id="hero-title">{content.heroTitle.split("\n").map((line) => <span key={line}>{line}</span>)}</h1>
          <p className="hero-lead">{content.heroLead}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#contact">{content.primaryCta}<span aria-hidden="true"> ↗</span></a>
            <a className="button button--quiet" href="#work">{content.secondaryCta}</a>
          </div>
        </div>
        <p className="hero-scroll"><span aria-hidden="true">↓</span>{content.scroll}</p>
      </div>
      <Script src="/hero.js" strategy="afterInteractive" />
    </section>
  )
}
