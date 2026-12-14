import { useContext, useEffect, useState } from "react"
import { TbArrowUpRight, TbChevronDown, TbChevronUp } from "react-icons/tb"
import { useTranslation } from "react-i18next"
import LanguageContext from "../context"

export default function Sidebar() {
  const [isShowContact, setIsShowContact] = useState(false)
  const context = useContext(LanguageContext)
  const { t, i18n } = useTranslation()

  useEffect(() => {
    i18n.changeLanguage(context.language)
  }, [context.language, i18n])

  return (
    <aside className={`sidebar ${isShowContact ? "active" : ""}`} data-sidebar>
      <div className="sidebar-identity">
        <figure className="avatar-frame">
          <img
            src="/images/avatar.jpg"
            alt="Farzaneh Kazemi"
            className="avatar-image"
          />
        </figure>

        <div className="identity-meta">
          <h1 className="identity-name">Farzaneh Kazemi</h1>
          <p className="identity-role">{t("sidebar.job_title")}</p>
          <p className="identity-availability">{t("sidebar.status")}</p>
        </div>
      </div>

      <button
        type="button"
        className="sidebar-toggle-btn"
        onClick={() => setIsShowContact(!isShowContact)}
        aria-expanded={isShowContact}
        aria-label={isShowContact ? t("sidebar.hide_contact") : t("sidebar.show_contact")}
      >
        <span>
          {isShowContact ? t("sidebar.hide_contact") : t("sidebar.show_contact")}
        </span>
        {isShowContact ? (
          <TbChevronUp className="toggle-icon" />
        ) : (
          <TbChevronDown className="toggle-icon" />
        )}
      </button>

      <div className="sidebar-details">
        <dl className="contacts-list">
          <div className="contact-row">
            <dt className="contact-label">{t("sidebar.email")}</dt>
            <dd className="contact-value">
              <a
                href="mailto:farzanekazemi8517@gmail.com"
                className="contact-link"
              >
                farzanekazemi8517@gmail.com
              </a>
            </dd>
          </div>

          <div className="contact-row">
            <dt className="contact-label">{t("sidebar.phone")}</dt>
            <dd className="contact-value">
              <a
                href="tel:+4915755991926"
                className="contact-link"
                dir="ltr"
              >
                +49 157 5599 1926
              </a>
            </dd>
          </div>
        </dl>

        <ul className="social-list" aria-label="External profiles">
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://github.com/Farzane2630"
              className="social-link"
            >
              <span>GitHub</span>
              <TbArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://www.linkedin.com/in/farzaneh-kazemi-eng"
              className="social-link"
            >
              <span>LinkedIn</span>
              <TbArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://medium.com/@farzanekazemi8517"
              className="social-link"
            >
              <span>Medium</span>
              <TbArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
          </li>
          <li>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://stackoverflow.com/users/19888516/farzane-kazemi"
              className="social-link"
            >
              <span>Stack Overflow</span>
              <TbArrowUpRight className="social-arrow" aria-hidden="true" />
            </a>
          </li>
        </ul>
      </div>
    </aside>
  )
}
