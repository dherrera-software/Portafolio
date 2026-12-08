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
          <span>Ctrl + K para abrir terminal</span>
          <span aria-hidden="true">·</span>
          <span>React 19 · TypeScript · Vite</span>
        </p>

        <div className="footer-social">
          <a
            href={PERSONAL_INFO.github}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-toggle-btn"
            title="GitHub"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href={PERSONAL_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="theme-toggle-btn"
            title="LinkedIn"
          >
            <LinkedinIcon size={18} />
          </a>
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="theme-toggle-btn"
            title="Email"
          >
            <Mail size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
};
