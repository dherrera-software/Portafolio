import React, { useState, useEffect, useRef } from 'react';
import { Terminal, CornerDownLeft, ExternalLink, Download } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, TECH_CATEGORIES } from '../../data/portfolioData';

const DESKTOP_PROJECT = PROJECTS.find((p) => p.id === 'fileflow-desktop');

/** Terminal commands that switch the active content panel (Cobalt Bento) */
const panelCommands: Record<string, string> = {
  projects: 'proyectos',
  privados: 'privados',
  experience: 'experiencia',
  skills: 'stack',
  contact: 'contacto',
};

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
  toggleTheme: () => void;
  onNavigatePanel?: (panel: string) => void;
}

interface OutputEntry {
  id: string;
  command: string;
  response: React.ReactNode;
}

/** Shorter prompt for small screens */
const useShortPrompt = () => {
  const [isSmall, setIsSmall] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 480px)').matches,
  );
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 480px)');
    const handler = (e: MediaQueryListEvent) => setIsSmall(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);
  return isSmall ? 'diego:~$' : 'diego@portafolio:~$';
};

export const InteractiveTerminal: React.FC<TerminalProps> = ({ isOpen, onClose, toggleTheme, onNavigatePanel }) => {
  const [inputVal, setInputVal] = useState('');
  const prompt = useShortPrompt();
  const [history, setHistory] = useState<OutputEntry[]>([
    {
      id: 'init-1',
      command: 'welcome',
      response: (
        <div>
          <p style={{ color: 'var(--terminal-accent)', fontWeight: 600, wordBreak: 'break-word' as const }}>
            Diego Herrera Terminal v1.0.0
          </p>
          <p style={{ color: 'var(--terminal-muted)', marginTop: '0.2rem' }}>
            Escribe <span style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>help</span> para ver los comandos disponibles o presiona los botones rápidos.
          </p>
        </div>
      ),
    },
  ]);

  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const commandHistory = useRef<string[]>([]);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (rawCmd: string) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    if (panelCommands[cmd]) {
      onNavigatePanel?.(panelCommands[cmd]);
    }

    commandHistory.current.push(rawCmd);
    setHistoryIndex(-1);

    let output: React.ReactNode;

    switch (cmd) {
      case 'help':
        output = (
          <div className="terminal-help-grid">
            <span style={{ color: 'var(--terminal-accent)' }}>projects</span> <span>Lista los proyectos con enlaces directos</span>
            <span style={{ color: 'var(--terminal-accent)' }}>privados</span> <span>Muestra los sistemas privados y corporativos</span>
            <span style={{ color: 'var(--terminal-accent)' }}>fileflow</span> <span>Abre FileFlow (conversor web) en nueva pestaña</span>
            <span style={{ color: 'var(--terminal-accent)' }}>desktop</span> <span>Descarga el instalador de FileFlow Desktop (Beta, Windows)</span>
            <span style={{ color: 'var(--terminal-accent)' }}>pong</span> <span>Abre Pong Retro Arcade en nueva pestaña</span>
            <span style={{ color: 'var(--terminal-accent)' }}>skills</span> <span>Muestra el stack tecnológico categorizado</span>
            <span style={{ color: 'var(--terminal-accent)' }}>experience</span> <span>Muestra la experiencia laboral</span>
            <span style={{ color: 'var(--terminal-accent)' }}>about</span> <span>Resumen del perfil profesional</span>
            <span style={{ color: 'var(--terminal-accent)' }}>contact</span> <span>Información de contacto directa</span>
            <span style={{ color: 'var(--terminal-accent)' }}>cv</span> <span>Descarga el CV de Diego en PDF</span>
            <span style={{ color: 'var(--terminal-accent)' }}>theme</span> <span>Alterna entre Modo Oscuro y Claro</span>
            <span style={{ color: 'var(--terminal-accent)' }}>clear</span> <span>Limpia la pantalla de la terminal</span>
            <span style={{ color: 'var(--terminal-accent)' }}>exit</span> <span>Cierra la ventana de la terminal</span>
          </div>
        );
        break;

      case 'projects':
        output = (
          <div>
            <p style={{ marginBottom: '0.5rem', color: 'var(--terminal-text)', fontWeight: 600 }}>
              Proyectos destacados disponibles:
            </p>
            {PROJECTS.map((p) => (
              <div key={p.id} style={{ marginBottom: '0.6rem' }}>
                <span style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>• {p.title}</span> - {p.subtitle}
                <div style={{ marginTop: '0.2rem' }}>
                  {p.liveUrl && (
                    <a
                      href={p.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="terminal-project-chip"
                    >
                      <span>Abrir Demo en Vivo</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                  {p.downloadUrl && (
                    <a
                      href={p.downloadUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="terminal-project-chip"
                    >
                      <Download size={12} />
                      <span>{p.ctaLabel ?? 'Descargar instalador'}</span>
                    </a>
                  )}
                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="terminal-project-chip"
                    >
                      <span>GitHub</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'privados':
        output = (
          <div>
            <p style={{ color: 'var(--terminal-accent)', fontWeight: 600, marginBottom: '0.35rem' }}>Sistemas privados</p>
            <p style={{ color: 'var(--terminal-muted)' }}>
              Sistema POS Aurora (Canvas API) · ERP Interno (Next.js + PostgreSQL + MySQL)
            </p>
          </div>
        );
        break;

      case 'fileflow':
        window.open('https://dherrera-software.github.io/FileFlow/', '_blank');
        output = <p style={{ color: 'var(--terminal-accent)' }}>Redirigiendo a FileFlow en nueva pestaña...</p>;
        break;

      case 'desktop':
      case 'fileflow-desktop':
        if (DESKTOP_PROJECT?.downloadUrl) {
          const link = document.createElement('a');
          link.href = DESKTOP_PROJECT.downloadUrl;
          link.download = 'FileFlow-Setup.exe';
          link.click();
          output = (
            <div>
              <p style={{ color: 'var(--terminal-accent)', marginBottom: '0.4rem' }}>
                Descargando FileFlow Desktop Beta (Windows, 3,5 MB)...
              </p>
              <a
                href={DESKTOP_PROJECT.downloadUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="terminal-project-chip"
              >
                <Download size={12} />
                <span>Clic aquí si no inició la descarga</span>
              </a>
            </div>
          );
        } else {
          output = <p style={{ color: '#ef4444' }}>No se encontró el instalador de FileFlow Desktop.</p>;
        }
        break;

      case 'pong':
        window.open('https://dherrera-software.github.io/Pong/', '_blank');
        output = <p style={{ color: 'var(--terminal-accent)' }}>Lanzando Pong – Retro Arcade Edition en nueva pestaña...</p>;
        break;

      case 'skills':
        output = (
          <div>
            {TECH_CATEGORIES.map((cat) => (
              <p key={cat.category} style={{ marginBottom: '0.35rem' }}>
                <span style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>{cat.category}:</span>{' '}
                <span style={{ color: 'var(--terminal-muted)' }}>
                  {cat.items.map((i) => i.name).join(', ')}
                </span>
              </p>
            ))}
          </div>
        );
        break;

      case 'about':
      case 'bio':
        output = <p style={{ color: 'var(--terminal-muted)', lineHeight: 1.6 }}>{PERSONAL_INFO.about}</p>;
        break;

      case 'experience':
        output = (
          <div>
            <p style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>Empresoft Peru S.A.C. (2025 – Presente)</p>
            <p style={{ color: 'var(--terminal-muted)', fontSize: '0.8rem', marginBottom: '0.5rem' }}>
              Practicante Full Stack · Migración a Next.js (+20% mantenibilidad) y maquetación Figma con 100% de precisión.
            </p>
            <p style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>VAFTEC PERU S.A.C. (2024 – 2025)</p>
            <p style={{ color: 'var(--terminal-muted)', fontSize: '0.8rem' }}>
              Practicante Frontend · Plataforma Bigsei y librería de componentes modulares en React (-15% tiempo de desarrollo).
            </p>
          </div>
        );
        break;

      case 'contact':
        output = (
          <div>
            <p>📧 Email: <a href={`mailto:${PERSONAL_INFO.email}`} style={{ color: 'var(--terminal-accent)' }}>{PERSONAL_INFO.email}</a></p>
            <p>💼 LinkedIn: <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--terminal-accent)' }}>diego-herrera</a></p>
            <p>🐙 GitHub: <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" style={{ color: 'var(--terminal-accent)' }}>github.com/{PERSONAL_INFO.githubUsername}</a></p>
          </div>
        );
        break;

      case 'cv':
        output = (
          <div>
            <p style={{ color: 'var(--terminal-accent)', marginBottom: '0.4rem' }}>Descargando Curriculum Vitae...</p>
            <a
              href={PERSONAL_INFO.cvUrl}
              download="CV_Diego_Herrera.pdf"
              className="terminal-project-chip"
            >
              <Download size={12} />
              <span>Clic aquí si no inició la descarga</span>
            </a>
          </div>
        );
        // Trigger auto download
        {
          const link = document.createElement('a');
          link.href = PERSONAL_INFO.cvUrl;
          link.download = 'CV_Diego_Herrera.pdf';
          link.click();
        }
        break;

      case 'theme':
        toggleTheme();
        output = <p style={{ color: 'var(--terminal-accent)' }}>Tema alternado correctamente (Claro ↔ Oscuro).</p>;
        break;

      case 'clear':
        setHistory([]);
        setInputVal('');
        return;

      case 'exit':
      case 'close':
      case 'quit':
        onClose();
        setInputVal('');
        return;

      default:
        output = (
          <p style={{ color: '#ef4444' }}>
            Comando no reconocido: '{rawCmd}'. Escribe <span style={{ color: 'var(--terminal-accent)', fontWeight: 600 }}>help</span> para ver la lista de comandos.
          </p>
        );
    }

    setHistory((prev) => [
      ...prev,
      {
        id: `entry-${Date.now()}`,
        command: rawCmd,
        response: output,
      },
    ]);
    setInputVal('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(inputVal);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (commandHistory.current.length > 0) {
        const nextIdx =
          historyIndex === -1
            ? commandHistory.current.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIdx);
        setInputVal(commandHistory.current[nextIdx]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (commandHistory.current.length > 0 && historyIndex !== -1) {
        const nextIdx = historyIndex + 1;
        if (nextIdx < commandHistory.current.length) {
          setHistoryIndex(nextIdx);
          setInputVal(commandHistory.current[nextIdx]);
        } else {
          setHistoryIndex(-1);
          setInputVal('');
        }
      }
    } else if (e.key === 'Escape') {
      onClose();
    }
  };

  if (!isOpen) return null;

  const quickCommands = ['help', 'projects', 'privados', 'fileflow', 'desktop', 'pong', 'skills', 'contact', 'cv', 'theme', 'clear'];

  return (
    <div className="terminal-backdrop" onClick={onClose}>
      <div className="terminal-modal" onClick={(e) => e.stopPropagation()}>
        {/* Window Bar */}
        <div className="terminal-header">
          <div className="terminal-dots">
            <button className="dot-control dot-close" onClick={onClose} title="Cerrar" />
            <button className="dot-control dot-minimize" onClick={onClose} title="Minimizar" />
            <button className="dot-control dot-maximize" title="Maximizar" />
          </div>

          <div className="terminal-title">
            <Terminal size={14} color="var(--terminal-accent)" />
            <span>diego@terminal:~$</span>
          </div>

          <div className="terminal-shortcut-hint">Esc para salir</div>
        </div>

        {/* Output Area */}
        <div className="terminal-body">
          {history.map((entry) => (
            <div key={entry.id} className="terminal-line">
              <div className="terminal-prompt-line">
                <span className="terminal-prompt-user">{prompt}</span>
                <span className="terminal-command-echo">{entry.command}</span>
              </div>
              <div className="terminal-output-text">{entry.response}</div>
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions Bar */}
        <div className="terminal-suggestions-bar">
          <span style={{ fontSize: '0.72rem', color: 'var(--terminal-muted)' }}>Sugerencias:</span>
          {quickCommands.map((cmd) => (
            <button
              key={cmd}
              type="button"
              className="terminal-suggestion-chip"
              onClick={() => handleCommand(cmd)}
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="terminal-input-row">
          <span className="terminal-prompt-user">{prompt}</span>
          <input
            ref={inputRef}
            type="text"
            className="terminal-input"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Escribe un comando..."
            autoFocus
          />
          <CornerDownLeft size={16} color="var(--terminal-muted)" />
        </div>
      </div>
    </div>
  );
};
