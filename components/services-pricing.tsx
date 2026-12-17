import type { Locale } from "@/lib/copy"

export function ServicesSection({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <section className="section section--light" id="services" aria-labelledby="services-title">
      <div className="section-heading">
        <p className="eyebrow">{content.servicesEyebrow}</p>
        <h2 id="services-title">{content.servicesTitle}</h2>
        <p>{content.servicesIntro}</p>
      </div>
      <ul className="service-grid">
        {content.services.map((service) => (
          <li className="service-item" key={service.title}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}

export function PricingSection({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <section className="section pricing-section" id="pricing" aria-labelledby="pricing-title">
      <div className="section-heading section-heading--center">
        <p className="eyebrow">{content.pricingEyebrow}</p>
        <h2 id="pricing-title">{content.pricingTitle}</h2>
        <p>{content.pricingIntro}</p>
      </div>
      <div className="pricing-grid">
        <article className="price-card preview-card">
          <p className="price-label">{content.freeLabel}</p>
          <h3>{content.freeTitle}</h3>
          <p className="price-description">{content.freeDescription}</p>
          <ul className="check-list">
            {content.freeIncludes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="text-link" href="#contact">{content.primaryCta}<span aria-hidden="true"> ↗</span></a>
        </article>
        <article className="price-card featured-price">
          <p className="price-label">{content.baseLabel}</p>
          <p className="price-amount"><span>{content.basePrice}</span><small>{content.baseUnit}</small></p>
          <p className="price-description">{content.baseDescription}</p>
          <ul className="check-list">
            {content.baseIncludes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <h4>{content.baseExcludesTitle}</h4>
          <ul className="exclude-list">
            {content.baseExcludes.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <a className="button button--primary price-cta" href="#contact">{content.contact}<span aria-hidden="true"> ↗</span></a>
        </article>
      </div>
      <div className="pricing-notes">
        <p>{content.extraPage}</p>
        <p>{content.storePrice}</p>
        <p>{content.ongoing}</p>
        <p className="tax-note">{content.taxNote}</p>
      </div>
    </section>
  )
}
