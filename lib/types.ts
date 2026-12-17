export type WorkItem = {
  slug: string
  titleAr: string
  titleEn: string
  descriptionAr: string
  descriptionEn: string
  category: "website" | "store" | "digital-product"
  image: string
  href?: string
  concept: boolean
  priority: number
}
