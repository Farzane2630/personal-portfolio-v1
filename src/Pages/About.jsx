import { TbArrowUpRight, TbArrowRight } from "react-icons/tb"
import { Suspense } from "react"
import { useTranslation } from "react-i18next"
import { Link } from "react-router-dom"

function Index() {
  const { t } = useTranslation()

  return (
    <article className="page-section about" data-page="about">
      <header className="about-hero">
        <span className="section-kicker">{t("pages.header.about")}</span>
        <h2 className="hero-headline">
          {t("pages.about_me.hero_headline")}
        </h2>
      </header>

      <section className="about-narrative">
        <p>{t("pages.about_me.desc.p1")}</p>
        <p>{t("pages.about_me.desc.p2")}</p>
        <p>{t("pages.about_me.desc.p3")}</p>
        <p>{t("pages.about_me.desc.p4")}</p>
        <p>{t("pages.about_me.desc.p5")}</p>
      </section>

      <section className="hero-actions" aria-label="Portfolio actions">
        <a
          className="btn-primary"
          href="https://mypanelapp.ir"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span>{t("pages.about_me.actions.view_saas")}</span>
          <TbArrowUpRight className="btn-icon" aria-hidden="true" />
        </a>
        <Link className="btn-secondary" to="/contact">
          <span>{t("pages.about_me.actions.contact_me")}</span>
          <TbArrowRight className="btn-icon rtl-flip" aria-hidden="true" />
        </Link>
      </section>

      <section className="spec-strip" aria-label="Professional highlights">
        <div className="spec-cell">
          <span className="spec-num" aria-hidden="true">01</span>
          <strong className="spec-label">{t("pages.about_me.highlights.saas.label")}</strong>
          <span className="spec-value">{t("pages.about_me.highlights.saas.value")}</span>
        </div>
        <div className="spec-cell">
          <span className="spec-num" aria-hidden="true">02</span>
          <strong className="spec-label">{t("pages.about_me.highlights.tech.label")}</strong>
          <span className="spec-value">{t("pages.about_me.highlights.tech.value")}</span>
        </div>
        <div className="spec-cell">
          <span className="spec-num" aria-hidden="true">03</span>
          <strong className="spec-label">{t("pages.about_me.highlights.multilingual.label")}</strong>
          <span className="spec-value">{t("pages.about_me.highlights.multilingual.value")}</span>
        </div>
      </section>

      {/* Temporarily commented out (StockPro cancelled for now)
      <section className="currently-working" aria-label={t("pages.about_me.currently_working.title")}>
        <header className="sub-section-header">
          <span className="section-index" aria-hidden="true">04</span>
          <h3 className="editorial-subheading">{t("pages.about_me.currently_working.title")}</h3>
        </header>

        <div className="currently-working-block">
          <div className="currently-working-header">
            <div>
              <span className="currently-working-role">
                {t("pages.about_me.currently_working.role_label")}: {t("pages.about_me.currently_working.role")}
              </span>
              <h4 className="currently-working-project">
                {t("pages.about_me.currently_working.project")}
              </h4>
            </div>
            <span className="currently-working-status">
              {t("pages.about_me.currently_working.status")}
            </span>
          </div>

          <p className="currently-working-desc">
            {t("pages.about_me.currently_working.description")}
          </p>
        </div>
      </section>
      */}

      <section className="languages-section">
        <header className="sub-section-header">
          <span className="section-index" aria-hidden="true">04</span>
          <h3 className="editorial-subheading">{t("pages.about_me.langs.title")}</h3>
        </header>

        <ul className="languages-ledger">
          <li className="language-row">
            <div className="language-meta">
              <span className="language-name">{t("pages.about_me.langs.lang1")}</span>
              <data value="80" className="language-level">{t("pages.about_me.langs.c1")}</data>
            </div>
            <div className="rule-meter" aria-hidden="true">
              <div className="rule-meter-fill" style={{ width: "80%" }} />
            </div>
          </li>

          <li className="language-row">
            <div className="language-meta">
              <span className="language-name">{t("pages.about_me.langs.lang2")}</span>
              <data value="55" className="language-level">{t("pages.about_me.langs.b2")}</data>
            </div>
            <div className="rule-meter" aria-hidden="true">
              <div className="rule-meter-fill" style={{ width: "55%" }} />
            </div>
          </li>

          <li className="language-row">
            <div className="language-meta">
              <span className="language-name">{t("pages.about_me.langs.lang3")}</span>
              <data value="100" className="language-level">{t("pages.about_me.langs.profi")}</data>
            </div>
            <div className="rule-meter" aria-hidden="true">
              <div className="rule-meter-fill" style={{ width: "100%" }} />
            </div>
          </li>
        </ul>
      </section>
    </article>
  )
}

export default function WrappedApp() {
  return (
    <Suspense fallback={<div className="loading-state">Loading...</div>}>
      <Index />
    </Suspense>
  )
}
