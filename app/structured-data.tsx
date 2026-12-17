export function StructuredData() {
  const business = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "SEYOFI Intelligent Core",
    url: "https://seyofi.github.io/seyofi-intelligent-core/",
    email: "seyofi85@gmail.com",
    telephone: "+966508500819",
    slogan: "From idea to launch",
    description: "Digital design and development for websites, stores and custom digital experiences.",
    areaServed: ["Saudi Arabia", "Gulf region", "Arabic-speaking markets"],
    knowsLanguage: ["Arabic", "English"],
  }

  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(business) }} />
}
