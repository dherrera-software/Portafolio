import React from 'react';
import { TECH_CATEGORIES } from '../data/portfolioData';
import type { TechItem } from '../types/portfolio';
import type { LucideIcon } from 'lucide-react';
import {
  BookOpen,
  Box,
  Braces,
  Coffee,
  Cloud,
  CloudCog,
  Code,
  Code2,
  Component,
  Container,
  Cpu,
  Database,
  FileCode,
  Gamepad2,
  GitBranch,
  Kanban,
  Layers,
  Leaf,
  Monitor,
  Network,
  Palette,
  PencilRuler,
  Route,
  Server,
  Terminal,
  Workflow,
  Wind,
  Wrench,
  Zap,
} from 'lucide-react';

type Subcategory =
  | 'Frontend'
  | 'Backend'
  | 'Datos'
  | 'Herramientas'
  | 'Escritorio y juegos';

const SUBCATEGORY_ORDER: Subcategory[] = [
  'Frontend',
  'Backend',
  'Datos',
  'Herramientas',
  'Escritorio y juegos',
];

/** Presentation-only grouping; levels and technology names remain in portfolioData. */
const technologySubcategories: Record<string, Subcategory> = {
  // Uso diario
  HTML5: 'Frontend',
  CSS3: 'Frontend',
  TypeScript: 'Frontend',
  JavaScript: 'Frontend',
  'React 19': 'Frontend',
  'Next.js': 'Frontend',
  'Node.js': 'Backend',
  'Tailwind CSS': 'Frontend',
  PostgreSQL: 'Datos',
  SQL: 'Datos',
  Git: 'Herramientas',
  'REST APIs': 'Backend',

  // Con experiencia
  MySQL: 'Datos',
  Docker: 'Herramientas',
  'GitHub Actions': 'Herramientas',
  Figma: 'Herramientas',
  PrimeReact: 'Frontend',
  Vite: 'Herramientas',
  Hono: 'Backend',
  'Cloudflare Workers': 'Backend',
  'Tauri 2': 'Escritorio y juegos',
  Rust: 'Backend',
  'Phaser 4': 'Escritorio y juegos',
  'Scrum / Kanban': 'Herramientas',

  // Conocimientos base
  Python: 'Backend',
  PHP: 'Backend',
  'C#': 'Backend',
  '.NET 8': 'Backend',
  Java: 'Backend',
  'Spring Boot': 'Backend',
  Express: 'Backend',
  Linux: 'Herramientas',
  Render: 'Herramientas',
};

/** Uniform Lucide icons. Technologies absent here intentionally render name-only. */
const technologyIcons: Partial<Record<string, LucideIcon>> = {
  HTML5: FileCode,
  CSS3: Palette,
  TypeScript: Braces,
  JavaScript: Code2,
  'React 19': Component,
  'Next.js': Layers,
  'Node.js': Server,
  'Tailwind CSS': Wind,
  PostgreSQL: Database,
  SQL: Database,
  Git: GitBranch,
  'REST APIs': Network,

  MySQL: Database,
  Docker: Container,
  'GitHub Actions': Workflow,
  Figma: PencilRuler,
  PrimeReact: Component,
  Vite: Zap,
  Hono: Route,
  'Cloudflare Workers': CloudCog,
  'Tauri 2': Monitor,
  Rust: Cpu,
  'Phaser 4': Gamepad2,
  'Scrum / Kanban': Kanban,

  Python: Terminal,
  PHP: FileCode,
  'C#': Code,
  '.NET 8': Box,
  Java: Coffee,
  'Spring Boot': Leaf,
  Express: Route,
  Linux: Terminal,
  Render: Cloud,
};

const getCategoryIcon = (category: string): LucideIcon => {
  switch (category) {
    case 'Uso diario':
      return Code2;
    case 'Con experiencia':
      return Wrench;
    case 'Conocimientos base':
      return BookOpen;
    default:
      return Cpu;
  }
};

function TechName({ item }: { item: TechItem }) {
  const Icon = technologyIcons[item.name];

  return Icon ? (
    <>
      <Icon size={18} strokeWidth={1.75} className="stack-tech-icon" aria-hidden="true" />
      <span className="stack-tech-name">{item.name}</span>
    </>
  ) : (
    <span className="stack-tech-name">{item.name}</span>
  );
}

export const TechStackSection: React.FC = () => {
  const renderSubgroups = (items: TechItem[], primary: boolean, categoryName: string) =>
    SUBCATEGORY_ORDER.map((subcategory) => {
      const groupedItems = items.filter(
        (item) => (technologySubcategories[item.name] ?? 'Herramientas') === subcategory,
      );

      if (groupedItems.length === 0) return null;

      const subgroupSlug = subcategory.toLowerCase().replace(/\s+/g, '-');
      const subtitle =
        !primary && categoryName === 'Conocimientos base' && subcategory === 'Backend'
          ? 'Lenguajes y backend'
          : subcategory;

      return (
        <div
          key={subcategory}
          className={`stack-subgroup${primary ? ` stack-subgroup-${subgroupSlug}` : ''}`}
        >
          <h4 className="stack-subtitle">{subtitle}</h4>
          <div className={primary ? 'stack-primary-grid' : 'stack-chip-list'}>
            {groupedItems.map((item) =>
              primary ? (
                <div key={item.name} className="stack-tech-card" title={item.name}>
                  <TechName item={item} />
                </div>
              ) : (
                <span key={item.name} className="stack-chip" title={item.name}>
                  <TechName item={item} />
                </span>
              ),
            )}
          </div>
        </div>
      );
    });

  const primaryCategory = TECH_CATEGORIES.find((cat) => cat.category === 'Uso diario');
  const secondaryCategories = TECH_CATEGORIES.filter((cat) => cat.category !== 'Uso diario');

  const renderBlock = (
    category: string,
    items: TechItem[],
    primary = false,
    description?: string,
  ) => {
    const CategoryIcon = getCategoryIcon(category);
    const blockSlug = category.toLowerCase().replace(/\s+/g, '-');

    return (
      <article
        key={category}
        className={`stack-block ${
          primary ? 'stack-block-primary' : `stack-block-secondary stack-block-${blockSlug}`
        }`}
      >
        <header className="stack-block-header">
          <span className="stack-block-icon" aria-hidden="true">
            <CategoryIcon size={18} strokeWidth={1.75} />
          </span>
          <div>
            <h3 className="stack-block-title">{category}</h3>
            {description && <p className="stack-block-description">{description}</p>}
          </div>
        </header>

        <div className={`stack-subgroups${primary ? ' stack-subgroups-primary' : ''}`}>
          {renderSubgroups(items, primary, category)}
        </div>
      </article>
    );
  };

  return (
    <section id="stack" data-panel="stack" className="content-panel">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Stack técnico</h2>
          <p className="section-desc">
            Tecnologías organizadas según mi nivel de experiencia con cada una.
          </p>
        </div>

        <div className="stack-hierarchy">
          {primaryCategory &&
            renderBlock(
              primaryCategory.category,
              primaryCategory.items,
              true,
              'Tecnologías que utilizo con frecuencia en desarrollo frontend y backend.',
            )}

          <div className="stack-secondary-row">
            {secondaryCategories.map((cat) => renderBlock(cat.category, cat.items))}
          </div>
        </div>
      </div>
    </section>
  );
};
