import React from 'react';
import { PROJECTS } from '../data/portfolioData';
import type { Project } from '../types/portfolio';
import { Download, ExternalLink, CheckCircle2, Lock } from 'lucide-react';
import { GithubIcon } from './icons/BrandIcons';

export const ProjectsSection: React.FC = () => {
  const featuredProjects: Project[] = PROJECTS.filter((p) => p.featured);

  return (
    <section id="proyectos" data-panel="proyectos" className="content-panel">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Proyectos</h2>
          <p className="section-desc">Aplicaciones desplegadas y código abierto</p>
        </div>

        <div className="projects-grid">
          {featuredProjects.map((project: Project) => {
            const primaryUrl = project.liveUrl ?? project.downloadUrl;
            const isDownload = !project.liveUrl && Boolean(project.downloadUrl);

            return (
              <a
                key={project.id}
                href={primaryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-card-link"
                title={`${isDownload ? 'Descargar' : 'Abrir'} ${project.title} (${primaryUrl})`}
              >
                {project.image && (
                  <div className="project-media">
                    <div className="project-image-box">
                      <img
                        src={project.image}
                        srcSet={project.imageSrcSet}
                        sizes="(max-width: 560px) 100vw, (max-width: 1024px) 50vw, 33vw"
                        alt={`Captura de pantalla de ${project.title}`}
                        loading="lazy"
                        decoding="async"
                      />
                    </div>
                    <div className="project-badge-overlay">
                      {isDownload ? <Download size={13} /> : <ExternalLink size={13} />}
                      <span>{isDownload ? 'Instalador Beta' : 'Demo en vivo'}</span>
                    </div>
                  </div>
                )}

                <div className="project-content">
                  <div className="project-title-row">
                    <div>
                      <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap', gap: '0.45rem' }}>
                        <h3 className="project-title">{project.title}</h3>
                        {project.id === 'fileflow-desktop' && (
                          <span className="project-beta-badge">Beta</span>
                        )}
                      </div>
                      <p className="project-kicker">{project.tags.slice(0, 3).join(' · ')}</p>
                      <p className="project-subtitle">{project.subtitle}</p>
                    </div>
                    <div className="project-direct-indicator" title={isDownload ? 'Descargar instalador' : 'Abrir proyecto'}>
                      {isDownload ? <Download size={16} /> : <ExternalLink size={16} />}
                    </div>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  {project.highlights && project.highlights.length > 0 && (
                    <div className="project-highlights">
                      {project.highlights.map((h: string, i: number) => (
                        <div key={i} className="project-highlight-item">
                          <CheckCircle2 size={16} />
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="project-tags">
                    {project.tags.map((tag: string) => (
                      <span key={tag} className="project-tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-footer-actions">
                    <span className="project-live-cue">
                      <span>
                        {project.ctaLabel ?? (project.id === 'pong' ? 'Jugar en vivo' : 'Abrir aplicación')}
                      </span>
                      {isDownload ? <Download size={15} /> : <ExternalLink size={15} />}
                    </span>

                    {project.githubUrl && (
                      <button
                        type="button"
                        className="project-github-btn"
                        onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
                          e.preventDefault();
                          e.stopPropagation();
                          window.open(project.githubUrl, '_blank', 'noopener,noreferrer');
                        }}
                        title="Ver repositorio en GitHub"
                      >
                        <GithubIcon size={15} />
                        <span>Código</span>
                      </button>
                    )}
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export const PrivateSystemsSection: React.FC = () => {
  const otherProjects: Project[] = PROJECTS.filter((p) => !p.featured);

  if (otherProjects.length === 0) return null;

  return (
    <section id="privados" data-panel="privados" className="content-panel private-systems-section">
      <div className="container">
        <div className="section-header private-systems-header">
          <h2 className="section-title">Sistemas privados</h2>
          <p className="section-desc">Desarrollados en entorno corporativo</p>
        </div>

        <div className="secondary-projects-grid">
          {otherProjects.map((project: Project) => (
            <article key={project.id} className="secondary-project-card">
              <div className="secondary-card-header">
                <h3 className="secondary-card-title">{project.title}</h3>
                <span className="secondary-card-badge">
                  <Lock size={12} />
                  <span>Código privado</span>
                </span>
              </div>

              <p className="secondary-card-subtitle">{project.subtitle}</p>
              <p className="private-tech">{project.tags.join(' · ')}</p>
              <p className="secondary-card-desc">{project.description}</p>

              {project.highlights && project.highlights.length > 0 && (
                <ul className="private-highlights">
                  {project.highlights.map((h: string, i: number) => (
                    <li key={i}>{h}</li>
                  ))}
                </ul>
              )}

              {project.images && project.images.length > 0 && (
                <div className="project-gallery">
                  {project.images.map((src: string, i: number) => (
                    <img
                      key={`${src}-${i}`}
                      src={src}
                      alt={`Captura ${i + 1} de ${project.title}`}
                      loading="lazy"
                    />
                  ))}
                </div>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
