import { useEffect, useState } from "react"
import { createPortal } from "react-dom"
import { useTranslation } from "react-i18next"
import { TbArrowUpRight, TbArrowRight, TbX } from "react-icons/tb"

export default function Portfolio() {
  const { t, i18n } = useTranslation()
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = t("pages.portfolio.projects", {
    returnObjects: true,
  })

  // StockPro temporarily hidden (cancelled for now) — remove the .filter(...) line to restore
  const projectList =
    projects && typeof projects === "object" && !Array.isArray(projects)
      ? Object.entries(projects)
          .filter(([key]) => key !== "stockpro")
          .map(([, project]) => project)
      : []

  useEffect(() => {
    if (!selectedProject) return

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null)
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [selectedProject])

  const hasDetailEntry = (project) =>
    Boolean(
      project.clientType ||
        project.projectScope ||
        project.overview ||
        project.role ||
        (Array.isArray(project.decisions) && project.decisions.length > 0) ||
        (Array.isArray(project.challenges) && project.challenges.length > 0) ||
        project.status
    )

  return (
    <article className="page-section portfolio" data-page="portfolio">
      <header className="section-header">
        <span className="section-index" aria-hidden="true">03</span>
        <h2 className="section-title">{t("pages.header.portfolio")}</h2>
      </header>

      {/* Featured Case Study Monograph */}
      <section className="featured-monograph" aria-labelledby="featured-case-study-title">
        <div className="monograph-top">
          <span className="monograph-eyebrow">{t("pages.portfolio.caseStudy.eyebrow")}</span>
          <a
            className="inline-action-link"
            href="https://mypanelapp.ir"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t("pages.portfolio.caseStudy.cta")}</span>
            <TbArrowUpRight className="btn-icon" aria-hidden="true" />
          </a>
        </div>

        <h3 id="featured-case-study-title" className="monograph-title">
          {t("pages.portfolio.caseStudy.title")}
        </h3>
        <p className="monograph-desc">{t("pages.portfolio.caseStudy.description")}</p>

        <div className="spec-strip monograph-specs">
          <div className="spec-cell">
            <span className="spec-num" aria-hidden="true">01</span>
            <strong className="spec-label">
              {t("pages.portfolio.caseStudy.grid.ownership.label")}
            </strong>
            <span className="spec-value">
              {t("pages.portfolio.caseStudy.grid.ownership.value")}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-num" aria-hidden="true">02</span>
            <strong className="spec-label">
              {t("pages.portfolio.caseStudy.grid.reliability.label")}
            </strong>
            <span className="spec-value">
              {t("pages.portfolio.caseStudy.grid.reliability.value")}
            </span>
          </div>
          <div className="spec-cell">
            <span className="spec-num" aria-hidden="true">03</span>
            <strong className="spec-label">
              {t("pages.portfolio.caseStudy.grid.reach.label")}
            </strong>
            <span className="spec-value">
              {t("pages.portfolio.caseStudy.grid.reach.value")}
            </span>
          </div>
        </div>
      </section>

      {/* Selected Work Grid */}
      <section className="projects-section">
        <div className="sub-section-header">
          <span className="section-index" aria-hidden="true">02</span>
          <h3 className="editorial-subheading">{t("pages.portfolio.selectedProjects")}</h3>
        </div>

        <div className="project-grid">
          {projectList.map((project, projectIdx) => {
            const showDetailBtn = hasDetailEntry(project)
            const hasPlanned =
              Array.isArray(project.plannedFeatures) && project.plannedFeatures.length > 0
            const indexLabel = String(projectIdx + 1).padStart(2, "0")

            return (
              <section key={project.title} className="project-entry">
                <div className="project-entry-top">
                  <span className="project-num" aria-hidden="true">{indexLabel}</span>
                  <span className="project-status-meta">
                    {project.link
                      ? t("pages.portfolio.labels.visit_project")
                      : project.statusNote || t("pages.portfolio.labels.not_deployed")}
                  </span>
                </div>

                <h4 className="project-entry-title">{project.title}</h4>

                {(project.image || Array.isArray(project.pipelineSteps)) && (
                  <figure className="project-figure">
                    <div
                      className={`project-media-frame ${
                        project.isMockup || project.preserveAspect ? "project-media-frame--contain" : ""
                      } ${showDetailBtn ? "project-media-frame--interactive" : ""}`}
                      onClick={showDetailBtn ? () => setSelectedProject(project) : undefined}
                      role={showDetailBtn ? "button" : undefined}
                      tabIndex={showDetailBtn ? 0 : undefined}
                      onKeyDown={
                        showDetailBtn
                          ? (e) => {
                              if (e.key === "Enter" || e.key === " ") {
                                e.preventDefault()
                                setSelectedProject(project)
                              }
                            }
                          : undefined
                      }
                      aria-label={
                        showDetailBtn
                          ? `${project.title} — ${t("pages.portfolio.labels.view_details")}`
                          : undefined
                      }
                    >
                      {project.image ? (
                        <img
                          src={project.image}
                          alt={project.alt || project.title}
                          className={`project-img ${
                            project.isMockup || project.preserveAspect ? "project-img--contain" : ""
                          }`}
                          loading="lazy"
                        />
                      ) : (
                        <div
                          className="project-pipeline-preview"
                          aria-label={project.alt || project.title}
                        >
                          <div className="project-pipeline-badge">
                            <span>{t("pages.portfolio.labels.pipeline_badge")}</span>
                          </div>
                          <div className="project-pipeline-steps">
                            {project.pipelineSteps.map((item) => (
                              <div key={item.step} className="project-pipeline-step">
                                <span className="pipeline-step-num">{item.step}</span>
                                <strong className="pipeline-step-title">{item.label}</strong>
                                <span className="pipeline-step-detail">{item.detail}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    {project.imageCaption && (
                      <figcaption className="project-img-caption">
                        {project.imageCaption}
                      </figcaption>
                    )}
                  </figure>
                )}

                <p className="project-description">{project.description}</p>

                {Array.isArray(project.features) && project.features.length > 0 && (
                  <div className="project-info-block">
                    <h5 className="project-subtitle">
                      {hasPlanned
                        ? t("pages.portfolio.labels.built_features_title")
                        : t("pages.portfolio.labels.features_title")}
                    </h5>
                    <ul className="project-features-list">
                      {project.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {hasPlanned && (
                  <div className="project-info-block">
                    <h5 className="project-subtitle">
                      {t("pages.portfolio.labels.planned_features_title")}
                    </h5>
                    <ul className="project-features-list project-planned-list">
                      {project.plannedFeatures.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(project.tech) && project.tech.length > 0 && (
                  <div className="project-info-block">
                    <h5 className="project-subtitle">
                      {t("pages.portfolio.labels.tech_title")}
                    </h5>
                    <p className="tech-spec-line">{project.tech.join(" · ")}</p>
                  </div>
                )}

                <div className="project-footer">
                  {project.link ? (
                    <a
                      className="inline-action-link"
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{t("pages.portfolio.labels.visit_project")}</span>
                      <TbArrowUpRight className="btn-icon" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="project-status-note">
                      {project.statusNote || t("pages.portfolio.labels.not_deployed")}
                    </span>
                  )}

                  {showDetailBtn && (
                    <button
                      type="button"
                      className="inline-action-link inline-action-btn"
                      onClick={() => setSelectedProject(project)}
                    >
                      <span>{t("pages.portfolio.labels.view_details")}</span>
                      <TbArrowRight className="btn-icon rtl-flip" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      </section>

      {/* Project Detail Modal (Portaled to document.body above layout stacking context) */}
      {selectedProject &&
        createPortal(
          <div
            className={`project-modal-backdrop ${i18n.dir() === "rtl" ? "is-rtl" : "is-ltr"}`}
            dir={i18n.dir()}
            onClick={() => setSelectedProject(null)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <div className="project-modal" onClick={(e) => e.stopPropagation()}>
              <div className="project-modal-header">
                <div>
                  <h3 id="project-modal-title" className="project-modal-title">
                    {selectedProject.title}
                  </h3>
                  {selectedProject.clientType && (
                    <p className="project-modal-client">
                      <strong>{t("pages.portfolio.labels.client_type_label")}:</strong>{" "}
                      {selectedProject.clientType}
                    </p>
                  )}
                  {!selectedProject.clientType && selectedProject.projectScope && (
                    <p className="project-modal-client">
                      <strong>{t("pages.portfolio.labels.scope_label")}:</strong>{" "}
                      {selectedProject.projectScope}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  className="project-modal-close"
                  onClick={() => setSelectedProject(null)}
                  aria-label={t("pages.portfolio.labels.close_details")}
                >
                  <TbX />
                </button>
              </div>

              {(selectedProject.image || Array.isArray(selectedProject.pipelineSteps)) && (
                <figure className="project-modal-figure">
                  <div
                    className={`project-media-frame ${
                      selectedProject.image ? "project-media-frame--contain" : ""
                    }`}
                  >
                    {selectedProject.image ? (
                      <img
                        src={selectedProject.image}
                        alt={selectedProject.alt || selectedProject.title}
                        className="project-img project-img--contain"
                      />
                    ) : (
                      <div
                        className="project-pipeline-preview"
                        aria-label={selectedProject.alt || selectedProject.title}
                      >
                        <div className="project-pipeline-badge">
                          <span>{t("pages.portfolio.labels.pipeline_badge")}</span>
                        </div>
                        <div className="project-pipeline-steps">
                          {selectedProject.pipelineSteps.map((item) => (
                            <div key={item.step} className="project-pipeline-step">
                              <span className="pipeline-step-num">{item.step}</span>
                              <strong className="pipeline-step-title">{item.label}</strong>
                              <span className="pipeline-step-detail">{item.detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                  {selectedProject.imageCaption && (
                    <figcaption className="project-img-caption">
                      {selectedProject.imageCaption}
                    </figcaption>
                  )}
                </figure>
              )}

              <div className="project-modal-body">
                {selectedProject.overview && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">
                      {t("pages.portfolio.labels.overview_label")}
                    </h4>
                    <p className="project-modal-text">{selectedProject.overview}</p>
                  </div>
                )}

                {selectedProject.role && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">{t("pages.portfolio.labels.role_label")}</h4>
                    <p className="project-modal-text">{selectedProject.role}</p>
                  </div>
                )}

                {Array.isArray(selectedProject.features) && selectedProject.features.length > 0 && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">
                      {Array.isArray(selectedProject.plannedFeatures) &&
                      selectedProject.plannedFeatures.length > 0
                        ? t("pages.portfolio.labels.built_features_title")
                        : t("pages.portfolio.labels.features_title")}
                    </h4>
                    <ul className="project-features-list">
                      {selectedProject.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(selectedProject.plannedFeatures) &&
                  selectedProject.plannedFeatures.length > 0 && (
                    <div className="project-modal-section">
                      <h4 className="project-subtitle">
                        {t("pages.portfolio.labels.planned_features_title")}
                      </h4>
                      <ul className="project-features-list project-planned-list">
                        {selectedProject.plannedFeatures.map((feature, index) => (
                          <li key={index}>{feature}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                {Array.isArray(selectedProject.decisions) && selectedProject.decisions.length > 0 && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">
                      {t("pages.portfolio.labels.decisions_label")}
                    </h4>
                    <ul className="project-structured-list">
                      {selectedProject.decisions.map((item, index) => (
                        <li key={index}>
                          <strong>{item.title}:</strong> {item.detail}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {Array.isArray(selectedProject.challenges) &&
                  selectedProject.challenges.length > 0 && (
                    <div className="project-modal-section">
                      <h4 className="project-subtitle">
                        {t("pages.portfolio.labels.challenges_label")}
                      </h4>
                      <ul className="project-structured-list">
                        {selectedProject.challenges.map((item, index) => (
                          <li key={index}>
                            <strong>{item.title}:</strong> {item.detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                {selectedProject.status && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">
                      {t("pages.portfolio.labels.status_label")}
                    </h4>
                    <p className="project-modal-text">{selectedProject.status}</p>
                  </div>
                )}

                {Array.isArray(selectedProject.tech) && selectedProject.tech.length > 0 && (
                  <div className="project-modal-section">
                    <h4 className="project-subtitle">
                      {t("pages.portfolio.labels.tech_title")}
                    </h4>
                    <p className="tech-spec-line">{selectedProject.tech.join(" · ")}</p>
                  </div>
                )}
              </div>
            </div>
          </div>,
          document.body
        )}
    </article>
  )
}
