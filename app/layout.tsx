import type { Metadata, Viewport } from "next"
import { StructuredData } from "@/app/structured-data"
import "./globals.css"

const production = process.env.VERCEL_ENV === "production"
const canonicalUrl = "https://seyofi.github.io/seyofi-intelligent-core/"

export const metadata: Metadata = {
  metadataBase: new URL(canonicalUrl),
  title: {
    default: "SEYOFI — من الفكرة إلى الإطلاق",
    template: "%s | SEYOFI",
  },
  description: "نبني مواقع ومتاجر رقمية بهوية واضحة وتجربة سهلة، ثم نطلقها جاهزة للعمل.",
  applicationName: "SEYOFI Intelligent Core",
  alternates: {
    canonical: canonicalUrl,
    languages: {
      ar: canonicalUrl,
      en: `${canonicalUrl}?lang=en`,
    },
  },
  openGraph: {
    type: "website",
    locale: "ar_SA",
    alternateLocale: ["en_US"],
    url: canonicalUrl,
    siteName: "SEYOFI Intelligent Core",
    title: "SEYOFI — من الفكرة إلى الإطلاق",
    description: "مواقع ومتاجر وتجارب رقمية مصممة لتبدأ بها عملك.",
    images: [{ url: "img/mansoob-home.webp", width: 960, height: 600, alt: "نموذج تصميم من أعمال SEYOFI" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEYOFI — من الفكرة إلى الإطلاق",
    description: "مواقع ومتاجر وتجارب رقمية مصممة لتبدأ بها عملك.",
    images: ["img/mansoob-home.webp"],
  },
  robots: {
    index: production,
    follow: production,
    googleBot: { index: production, follow: production, "max-image-preview": "large" },
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#090720",
  colorScheme: "dark",
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="bg-background">
      <body className="font-sans">
        <StructuredData />
        {children}
      </body>
    </html>
  )
}
