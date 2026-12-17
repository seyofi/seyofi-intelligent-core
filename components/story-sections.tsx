import type { Locale } from "@/lib/copy"

export function ProcessSection({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <section className="section process-section" id="process" aria-labelledby="process-title">
      <div className="section-heading">
        <p className="eyebrow">{content.processEyebrow}</p>
        <h2 id="process-title">{content.processTitle}</h2>
      </div>
      <ol className="process-grid">
        {content.process.map((step, index) => (
          <li key={step.title}>
            <span className="process-square" aria-hidden="true" />
            <span className="process-number">{String(index + 1).padStart(2, "0")}</span>
            <h3>{step.title}</h3>
            <p>{step.description}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function WhySection({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <section className="section why-section" aria-labelledby="why-title">
      <div className="why-copy">
        <p className="eyebrow">{content.whyEyebrow}</p>
        <h2 id="why-title">{content.whyTitle}</h2>
        <p>{content.whyDescription}</p>
        <ul className="why-list">
          {content.whyPoints.map((point) => <li key={point}>{point}</li>)}
        </ul>
      </div>
      <aside className="about-note" id="about" aria-labelledby="about-title">
        <p className="eyebrow">{content.aboutEyebrow}</p>
        <h3 id="about-title">{content.aboutTitle}</h3>
        <p>{content.aboutDescription}</p>
        <span className="about-mark" aria-hidden="true">S.</span>
      </aside>
    </section>
  )
}

export function FaqSection({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <section className="section faq-section" aria-labelledby="faq-title">
      <div className="section-heading">
        <p className="eyebrow">{content.faqEyebrow}</p>
        <h2 id="faq-title">{content.faqTitle}</h2>
      </div>
      <div className="faq-list">
        {content.faqs.map((item) => (
          <details key={item.q}>
            <summary>{item.q}<span aria-hidden="true">+</span></summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
