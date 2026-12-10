import React, { useState } from 'react';
import { PERSONAL_INFO, PROJECTS } from '../data/portfolioData';
import {
  ArrowDown,
  Check,
  Copy,
  Cpu,
  FileDown,
  Gauge,
  TrendingUp,
} from 'lucide-react';

interface HeroProps {
  onNavigate: (panel: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const [copied, setCopied] = useState(false);

  const featuredImage = PROJECTS.find((p) => p.id === 'fileflow')?.image ?? '';
  const base = import.meta.env.BASE_URL || './';
  const cleanBase = base.endsWith('/') ? base : `${base}/`;
  const featuredImageMobile = `${cleanBase}images/fileflow-mobile-390.png`;

  const metrics = [
    { value: '+20%', label: 'Mantenibilidad en Next.js', sub: 'Empresoft Peru S.A.C.', icon: TrendingUp },
    { value: '-15%', label: 'Tiempo de desarrollo de UI', sub: 'VAFTEC Peru S.A.C. · React', icon: Gauge },
    { value: '50 formatos · 476 rutas', label: 'Conversión offline', sub: 'FileFlow Desktop · Beta · Rust', icon: Cpu },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section className="hero-section" id="inicio">
      <div className="container">
        <div className="hero-bento">
          {/* Main executive intro tile */}
          <div className="hero-tile hero-tile-main">
            <div className="hero-status-pill">
              <span className="status-indicator"></span>
              <span className="hero-status-desktop">{PERSONAL_INFO.availability}</span>
              <span className="hero-status-location hero-status-desktop" aria-hidden="true">·</span>
              <span className="hero-status-location hero-status-desktop">{PERSONAL_INFO.location}</span>
              <span className="hero-status-mobile">Disponible para prácticas · Lima, Perú</span>
            </div>

            <div className="hero-title-group">
              <h1 className="hero-title">{PERSONAL_INFO.name}</h1>
              <p className="hero-role-line">{PERSONAL_INFO.role}</p>
            </div>

            <p className="hero-spec code-font">{PERSONAL_INFO.specialization}</p>

            <p className="hero-bio hero-bio-desktop">{PERSONAL_INFO.about}</p>
            <p className="hero-bio hero-bio-mobile">
              Egreso de SENATI previsto para julio de 2027. En mis prácticas desarrollé interfaces con React y Next.js, consumí APIs REST y migré sistemas legacy. También trabajo con SQL, Docker y GitHub Actions.
            </p>

            <div className="hero-actions">
              <a
                href="#proyectos"
                className="btn-primary"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('proyectos');
                }}
              >
                <span>Ver proyectos</span>
                <ArrowDown size={18} />
              </a>

              <a
                href={PERSONAL_INFO.cvUrl}
                download="CV_Diego_Herrera.pdf"
                className="btn-secondary download-cv"
                title="Descargar Curriculum Vitae en PDF"
              >
                <FileDown size={18} />
                <span>Descargar CV</span>
              </a>

              <button type="button" className="btn-secondary hero-copy-email" onClick={handleCopyEmail}>
                {copied ? <Check size={18} /> : <Copy size={18} />}
                <span>{copied ? 'Correo copiado' : 'Copiar correo'}</span>
              </button>
            </div>
          </div>

          {/* Real project screenshot tile */}
          <div className="hero-tile hero-tile-media">
            <div className="hero-media-frame">
              {featuredImage && (
                <picture>
                  <source media="(max-width: 480px)" srcSet={featuredImageMobile} />
                  <img
                    src={featuredImage}
                    alt="Captura de FileFlow: conversor de archivos en línea"
                    loading="lazy"
                  />
                </picture>
              )}
            </div>
            <span className="hero-media-label">FileFlow · Proyecto destacado</span>
            <div className="hero-media-footer">
              <div>
                <p className="hero-media-title">FileFlow</p>
                <p className="hero-media-sub">Conversor universal · Cloudflare Workers + React 19</p>
              </div>
              <span className="hero-media-chip">En vivo</span>
            </div>
          </div>

          {/* Metric bento tiles */}
          {metrics.map((m) => {
            const Icon = m.icon;
            return (
              <div key={m.label} className="hero-metric-card">
                <div className="metric-header">
                  <span className="metric-label">{m.label}</span>
                  <Icon size={18} className="metric-icon" />
                </div>
                <div className="metric-value">{m.value}</div>
                <div className="metric-sub">{m.sub}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
