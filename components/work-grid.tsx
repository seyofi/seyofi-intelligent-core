"use client"

import Image from "next/image"
import { useMemo, useState } from "react"
import type { Locale } from "@/lib/copy"
import type { WorkItem } from "@/lib/types"

export function WorkGrid({
  projects,
  lang,
  content,
}: {
  projects: WorkItem[]
  lang: Locale
  content: (typeof import("@/lib/copy").copy)[Locale]
}) {
  const [filter, setFilter] = useState<"all" | WorkItem["category"]>("all")
  const filters = [
    { id: "all" as const, label: content.filters.all },
    { id: "website" as const, label: content.filters.website },
    { id: "store" as const, label: content.filters.store },
    { id: "digital-product" as const, label: content.filters.digital },
  ]
  const visible = useMemo(() => projects.filter((project) => filter === "all" || project.category === filter), [filter, projects])

  return (
    <section className="section work-section" id="work" aria-labelledby="work-title">
      <div className="section-heading">
        <p className="eyebrow">{content.workEyebrow}</p>
        <h2 id="work-title">{content.workTitle}</h2>
        <p>{content.workIntro}</p>
      </div>
      <div className="work-toolbar">
        <p>{content.conceptFlag}</p>
        <div className="work-filters" role="group" aria-label={lang === "ar" ? "تصفية الأعمال" : "Filter selected work"}>
          {filters.map((item) => (
            <button
              className={`filter-button${filter === item.id ? " is-active" : ""}`}
              type="button"
              key={item.id}
              aria-pressed={filter === item.id}
              onClick={() => setFilter(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <ul className="work-grid">
        {visible.map((project) => {
          const title = lang === "ar" ? project.titleAr : project.titleEn
          const description = lang === "ar" ? project.descriptionAr : project.descriptionEn
          return (
            <li className="work-card" key={project.slug}>
              <div className="work-image-wrap">
                <Image src={project.image} alt={lang === "ar" ? `واجهة نموذج ${title}` : `${title} concept website preview`} width={960} height={600} sizes="(max-width: 700px) 92vw, (max-width: 1100px) 45vw, 30vw" />
                {project.concept && <span className="concept-badge">{content.demo}</span>}
              </div>
              <div className="work-card-copy">
                <div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </div>
                {project.href ? (
                  <a className="text-link" href={project.href} target="_blank" rel="noopener noreferrer">
                    {content.openProject}<span aria-hidden="true"> ↗</span>
                  </a>
                ) : <span className="work-note">{content.demo}</span>}
              </div>
            </li>
          )
        })}
      </ul>
    </section>
  )
}
