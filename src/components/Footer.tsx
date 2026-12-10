import React from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { GithubIcon, LinkedinIcon } from './icons/BrandIcons';
import { Mail } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          © {new Date().getFullYear()} Diego Herrera Rodríguez · Lima, Perú
        </p>

        <p className="footer-meta">
          <span className="footer-terminal-hint">Ctrl + K para abrir terminal</span>
          <span className="footer-meta-sep" aria-hidden="true">·</span>
          <span className="footer-tech">React 19 · TypeScript · Vite</span>
        </p>

        <div className="footer-social">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-toggle-btn"
            title="GitHub"
            aria-label="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-toggle-btn"
            title="LinkedIn"
            aria-label="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="theme-toggle-btn"
            title="Email"
            aria-label="Correo electrónico"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
