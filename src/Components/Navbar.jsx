import { useContext, useEffect } from "react"
import { Link, NavLink } from "react-router-dom"
import { useTranslation } from "react-i18next"
import LanguageContext from "../context"

export default function Navbar() {
  const locales = [
    { title: "English", code: "EN", short: "en" },
    { title: "Deutsch", code: "DE", short: "de" },
    { title: "فارسی", code: "FA", short: "fa" },
  ]

  const context = useContext(LanguageContext)
  const { t, i18n } = useTranslation()

  const navLinkClass = ({ isActive }) => `navbar-link${isActive ? " active" : ""}`

  useEffect(() => {
    i18n.changeLanguage(context.language)
  }, [context.language, i18n])

  return (
    <header className="topbar">
      <Link to="/" className="topbar-brand" aria-label="Farzaneh Kazemi Home">
        <span className="brand-mark">FK</span>
        <span className="brand-sep" aria-hidden="true">/</span>
        <span className="brand-name">Farzaneh Kazemi</span>
      </Link>

      <nav className="navbar" aria-label="Main Navigation">
        <ul className="navbar-list">
          <li className="navbar-item">
            <NavLink className={navLinkClass} to="/" end>
              {t("pages.navbar.about")}
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink className={navLinkClass} to="/resume">
              {t("pages.navbar.resume")}
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink className={navLinkClass} to="/portfolio">
              {t("pages.navbar.portfolio")}
            </NavLink>
          </li>
          <li className="navbar-item">
            <NavLink className={navLinkClass} to="/contact">
              {t("pages.navbar.contact")}
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="lang-switcher" role="group" aria-label="Language switcher">
        {locales.map((locale, index) => {
          const isActive = context.language === locale.short
          return (
            <span key={locale.short} className="lang-option-wrap">
              {index > 0 && (
                <span className="lang-dot" aria-hidden="true">·</span>
              )}
              <button
                type="button"
                className={`lang-option ${isActive ? "active" : ""}`}
                onClick={() => context.setLanguage(locale.short)}
                aria-pressed={isActive}
                title={locale.title}
              >
                {locale.code}
              </button>
            </span>
          )
        })}
      </div>
    </header>
  )
}
