"use client"

import { useState, type FormEvent } from "react"
import type { Locale } from "@/lib/copy"

const PHONE = "966508500819"
const EMAIL = "seyofi85@gmail.com"

export function ContactPanel({
  lang,
  content,
}: {
  lang: Locale
  content: (typeof import("@/lib/copy").copy)[Locale]
}) {
  const [notice, setNotice] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get("name") ?? "").trim()
    const phone = String(data.get("phone") ?? "").trim()
    const email = String(data.get("email") ?? "").trim()
    const idea = String(data.get("idea") ?? "").trim()

    if (!name || !idea || (!phone && !email)) {
      setNotice(content.validation)
      return
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setNotice(lang === "ar" ? "تحقق من صيغة البريد الإلكتروني." : "Check the e-mail address format.")
      return
    }
    if (phone && phone.replace(/\D/g, "").length < 9) {
      setNotice(lang === "ar" ? "تحقق من رقم الجوال." : "Check the mobile number.")
      return
    }

    const message = [
      `${lang === "ar" ? "الاسم" : "Name"}: ${name}`,
      phone && `${lang === "ar" ? "الجوال" : "Mobile"}: ${phone}`,
      email && `${lang === "ar" ? "البريد" : "E-mail"}: ${email}`,
      `${lang === "ar" ? "المشروع" : "Project"}: ${idea}`,
    ].filter(Boolean).join("\n")
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null
    const channel = submitter?.value ?? "whatsapp"
    const url = channel === "email"
      ? `mailto:${EMAIL}?subject=${encodeURIComponent(lang === "ar" ? "طلب معاينة مجانية — SEYOFI" : "Free preview request — SEYOFI")}&body=${encodeURIComponent(message)}`
      : `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`

    if (channel === "email") window.location.href = url
    else window.open(url, "_blank", "noopener,noreferrer")
    setNotice(lang === "ar" ? "أكمل إرسال رسالتك من التطبيق الذي فُتح." : "Finish sending your message in the app that opened.")
  }

  return (
    <section className="section contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-intro">
        <p className="eyebrow">{content.finalEyebrow}</p>
        <h2>{content.finalTitle}</h2>
        <p>{content.finalDescription}</p>
        <div className="contact-direct">
          <a href={`https://wa.me/${PHONE}`} target="_blank" rel="noopener noreferrer">+966 50 850 0819</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        </div>
      </div>
      <form className="contact-form" onSubmit={handleSubmit} noValidate>
        <div className="form-heading">
          <h3 id="contact-title">{content.contactTitle}</h3>
          <p>{content.contactDescription}</p>
        </div>
        <label className="field">
          <span>{content.name}</span>
          <input name="name" autoComplete="name" maxLength={80} required />
        </label>
        <div className="field-pair">
          <label className="field">
            <span>{content.phone}</span>
            <input name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={24} dir="ltr" />
          </label>
          <label className="field">
            <span>{content.email}</span>
            <input name="email" type="email" autoComplete="email" maxLength={120} dir="ltr" />
          </label>
        </div>
        <label className="field">
          <span>{content.idea}</span>
          <textarea name="idea" rows={4} maxLength={600} placeholder={content.ideaPlaceholder} required />
        </label>
        <div className="form-actions">
          <button className="button button--primary" type="submit" name="channel" value="whatsapp">{content.sendWhatsapp}<span aria-hidden="true"> ↗</span></button>
          <button className="button button--outline" type="submit" name="channel" value="email">{content.sendEmail}</button>
        </div>
        <p className="form-notice" role="status" aria-live="polite">{notice}</p>
      </form>
    </section>
  )
}
