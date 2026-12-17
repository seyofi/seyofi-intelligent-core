import { BrandMark } from "@/components/brand-mark"
import type { Locale } from "@/lib/copy"

export function SiteFooter({ content }: { content: (typeof import("@/lib/copy").copy)[Locale] }) {
  return (
    <footer className="site-footer">
      <a href="#top" aria-label={content.backTop}><BrandMark /></a>
      <p>{content.footerNote}</p>
      <div className="footer-links">
        <a href="https://wa.me/966508500819" target="_blank" rel="noopener noreferrer">WhatsApp</a>
        <a href="mailto:seyofi85@gmail.com">seyofi85@gmail.com</a>
      </div>
      <p dir="ltr">© {new Date().getFullYear()} SEYOFI Intelligent Core</p>
    </footer>
  )
}
