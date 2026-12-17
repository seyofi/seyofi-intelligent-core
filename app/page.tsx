import { LandingExperience } from "@/components/landing-experience"
import { cms } from "@/lib/cms"
import type { WorkItem } from "@/lib/types"

export default async function HomePage() {
  const entries = await cms.getEntries("work")
  const projects: WorkItem[] = entries
    .filter((entry) => entry.data.status === "published")
    .map((entry) => ({
      slug: entry.slug,
      titleAr: entry.data.titleAr,
      titleEn: entry.data.titleEn,
      descriptionAr: entry.data.descriptionAr,
      descriptionEn: entry.data.descriptionEn,
      category: entry.data.category,
      image: entry.data.image,
      href: entry.data.href,
      concept: entry.data.concept,
      priority: entry.data.priority,
    }))

  return <LandingExperience projects={projects} />
}
