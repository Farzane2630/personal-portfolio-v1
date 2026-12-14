import { useTranslation } from "react-i18next"
import { TbArrowRight, TbCheck } from "react-icons/tb"
import { useState } from "react"

export default function Contact() {
  const { t } = useTranslation()
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const fullname = formData.get("fullname") || ""
    const email = formData.get("email") || ""
    const message = formData.get("message") || ""

    const subject = encodeURIComponent(`Portfolio enquiry from ${fullname}`)
    const body = encodeURIComponent(`Name: ${fullname}\nEmail: ${email}\n\n${message}`)

    setSubmitted(true)
    setTimeout(() => {
      window.location.href = `mailto:farzanekazemi8517@gmail.com?subject=${subject}&body=${body}`
    }, 300)
  }

  return (
    <article className="page-section contact" data-page="contact">
      <header className="section-header">
        <span className="section-index" aria-hidden="true">04</span>
        <h2 className="section-title">{t("pages.header.contact")}</h2>
      </header>

      <section className="contact-form-section">
        <div className="contact-copy">
          <h3 className="editorial-subheading">{t("pages.contact.title")}</h3>
          <p className="contact-intro">{t("pages.contact.intro")}</p>
        </div>

        <form className="form" onSubmit={handleSubmit}>
          <div className="input-grid">
            <label className="field-group">
              <span className="field-label">{t("pages.contact.input_1")}</span>
              <input
                type="text"
                name="fullname"
                className="form-input"
                placeholder={t("pages.contact.input_1")}
                required
                data-form-input
              />
            </label>

            <label className="field-group">
              <span className="field-label">{t("pages.contact.input_2")}</span>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder={t("pages.contact.input_2")}
                required
                data-form-input
              />
            </label>
          </div>

          <label className="field-group">
            <span className="field-label">{t("pages.contact.txt_area")}</span>
            <textarea
              name="message"
              className="form-input form-textarea"
              placeholder={t("pages.contact.txt_area")}
              required
              rows={6}
              data-form-input
            />
          </label>

          <div className="form-actions">
            <button className="btn-primary" type="submit">
              <span>{t("pages.contact.btn")}</span>
              {submitted ? (
                <TbCheck className="btn-icon" aria-hidden="true" />
              ) : (
                <TbArrowRight className="btn-icon rtl-flip" aria-hidden="true" />
              )}
            </button>
          </div>
        </form>
      </section>
    </article>
  )
}
