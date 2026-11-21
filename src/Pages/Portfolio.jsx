import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { TbExternalLink, TbSparkles, TbFileDescription, TbX } from "react-icons/tb";

export default function Portfolio() {
  const { t } = useTranslation();
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = t("pages.portfolio.projects", {
    returnObjects: true,
  });

  const projectList = (projects && typeof projects === "object" && !Array.isArray(projects))
    ? Object.values(projects)
    : [];

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const hasDetailEntry = (project) =>
    Boolean(
      project.clientType ||
      project.overview ||
      project.role ||
      (Array.isArray(project.decisions) && project.decisions.length > 0) ||
      (Array.isArray(project.challenges) && project.challenges.length > 0) ||
      project.status
    );

  return (
    <article className="portfolio active" data-page="portfolio">
      <header>
        <h2 className="h2 article-title">
          {t("pages.header.portfolio")}
        </h2>
        <div className="article-title-after"></div>
      </header>

      <div className="portfolio-content">
        {/* Case Study Section */}
        <section className="case-study content-card">
          <div className="case-study-badge">
            <TbSparkles className="badge-icon" />
            <span>{t("pages.portfolio.caseStudy.eyebrow")}</span>
          </div>

          <h3 className="h3 case-study-title">{t("pages.portfolio.caseStudy.title")}</h3>
          <p className="case-study-desc">{t("pages.portfolio.caseStudy.description")}</p>

          <div className="case-study-grid">
            <div className="case-grid-item">
              <strong>{t("pages.portfolio.caseStudy.grid.ownership.label")}</strong>
              <span>{t("pages.portfolio.caseStudy.grid.ownership.value")}</span>
            </div>
            <div className="case-grid-item">
              <strong>{t("pages.portfolio.caseStudy.grid.reliability.label")}</strong>
              <span>{t("pages.portfolio.caseStudy.grid.reliability.value")}</span>
            </div>
            <div className="case-grid-item">
              <strong>{t("pages.portfolio.caseStudy.grid.reach.label")}</strong>
              <span>{t("pages.portfolio.caseStudy.grid.reach.value")}</span>
            </div>
          </div>

          <a
            className="button button-primary"
            href="https://mypanelapp.ir"
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{t("pages.portfolio.caseStudy.cta")}</span>
            <TbExternalLink className="btn-icon" />
          </a>
        </section>

        {/* Selected Projects */}
        <section className="projects-section">
          <h3 className="h3 projects-heading">{t("pages.portfolio.selectedProjects")}</h3>

          <div className="project-grid">
            {projectList.map((project) => {
              const showDetailBtn = hasDetailEntry(project);
              const hasPlanned = Array.isArray(project.plannedFeatures) && project.plannedFeatures.length > 0;

              return (
                <div key={project.title} className="project-card content-card">
                  <div className="project-header">
                    <h4 className="h4 project-card-title">{project.title}</h4>
                  </div>

                  <figure className="project-figure">
                    <div
                      className={`project-img-wrapper ${project.isMockup ? "project-img-wrapper--mockup" : ""} ${showDetailBtn ? "project-img-wrapper--interactive" : ""}`}
                      onClick={showDetailBtn ? () => setSelectedProject(project) : undefined}
                      role={showDetailBtn ? "button" : undefined}
                      tabIndex={showDetailBtn ? 0 : undefined}
                      onKeyDown={showDetailBtn ? (e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          e.preventDefault();
                          setSelectedProject(project);
                        }
                      } : undefined}
                      aria-label={showDetailBtn ? `${project.title} — ${t("pages.portfolio.labels.view_details")}` : undefined}
                    >
                      <img
                        src={project.image}
                        alt={project.alt || project.title}
                        className={`project-img ${project.isMockup ? "project-img--mockup" : ""}`}
                        loading="lazy"
                      />
                    </div>
                    {project.imageCaption && (
                      <figcaption className="project-img-caption">
                        {project.imageCaption}
                      </figcaption>
                    )}
                  </figure>

                  <div className="project-details">
                    <p className="project-description">
                      {project.description}
                    </p>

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
                        <div className="project-tech-tags">
                          {project.tech.map((item, index) => (
                            <span key={index} className="tech-tag">{item}</span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="project-footer">
                    {project.link ? (
                      <a
                        className="project-link"
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{t("pages.portfolio.labels.visit_project")}</span>
                        <TbExternalLink className="project-link-icon" />
                      </a>
                    ) : (
                      <span className="project-status-note">
                        {t("pages.portfolio.labels.not_deployed")}
                      </span>
                    )}

                    {showDetailBtn && (
                      <button
                        type="button"
                        className="project-detail-btn"
                        onClick={() => setSelectedProject(project)}
                      >
                        <TbFileDescription className="project-link-icon" />
                        <span>{t("pages.portfolio.labels.view_details")}</span>
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="project-modal-backdrop"
          onClick={() => setSelectedProject(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <div
            className="project-modal content-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="project-modal-header">
              <div>
                <h3 id="project-modal-title" className="h3 project-modal-title">
                  {selectedProject.title}
                </h3>
                {selectedProject.clientType && (
                  <p className="project-modal-client">
                    <strong>{t("pages.portfolio.labels.client_type_label")}:</strong>{" "}
                    {selectedProject.clientType}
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

            <figure className="project-modal-figure">
              <div className="project-img-wrapper project-img-wrapper--mockup">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.alt || selectedProject.title}
                  className="project-img project-img--mockup"
                />
              </div>
              {selectedProject.imageCaption && (
                <figcaption className="project-img-caption">
                  {selectedProject.imageCaption}
                </figcaption>
              )}
            </figure>

            <div className="project-modal-body">
              {selectedProject.overview && (
                <div className="project-modal-section">
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.overview_label")}</h4>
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
                    {Array.isArray(selectedProject.plannedFeatures) && selectedProject.plannedFeatures.length > 0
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

              {Array.isArray(selectedProject.plannedFeatures) && selectedProject.plannedFeatures.length > 0 && (
                <div className="project-modal-section">
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.planned_features_title")}</h4>
                  <ul className="project-features-list project-planned-list">
                    {selectedProject.plannedFeatures.map((feature, index) => (
                      <li key={index}>{feature}</li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(selectedProject.decisions) && selectedProject.decisions.length > 0 && (
                <div className="project-modal-section">
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.decisions_label")}</h4>
                  <ul className="project-structured-list">
                    {selectedProject.decisions.map((item, index) => (
                      <li key={index}>
                        <strong>{item.title}:</strong> {item.detail}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {Array.isArray(selectedProject.challenges) && selectedProject.challenges.length > 0 && (
                <div className="project-modal-section">
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.challenges_label")}</h4>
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
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.status_label")}</h4>
                  <p className="project-modal-text">{selectedProject.status}</p>
                </div>
              )}

              {Array.isArray(selectedProject.tech) && selectedProject.tech.length > 0 && (
                <div className="project-modal-section">
                  <h4 className="project-subtitle">{t("pages.portfolio.labels.tech_title")}</h4>
                  <div className="project-tech-tags">
                    {selectedProject.tech.map((item, index) => (
                      <span key={index} className="tech-tag">{item}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </article>
  );
}
