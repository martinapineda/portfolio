import { useState } from 'react';
import data from './data.js';
import Icon from './Icon.jsx';
import { countProjects, pad, safeURL } from './utils.js';

// Cada link abre su página en otra pestaña; sin links la tarjeta queda «Próximamente».
function ProjectLinks({ project }) {
  const links = project.links.map((link) => ({ ...link, href: safeURL(link.url) })).filter((link) => link.href);
  if (!links.length) return <span className="project-open is-pending"><span className="pending-pill">Próximamente</span></span>;
  return links.map((link) => <a key={link.href} className="project-open" href={link.href} target="_blank" rel="noopener noreferrer" aria-label={`${link.label}: ${project.title} (se abre en otra pestaña)`}>{link.label} <Icon name="arrowUpRight" /></a>);
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const visible = data.projects.filter((project) => filter === 'all' || project.category === filter);
  const filters = [{ id: 'all', label: 'Todos' }, ...data.categories];

  return (
    <section className="projects section-space section-anchor" id="proyectos" aria-labelledby="projects-title">
      <div className="container">
        <div className="section-kicker"><span>01 / PROYECTOS</span><span>DE LA IDEA AL SISTEMA</span></div>
        <div className="section-heading"><h2 id="projects-title">El análisis cobra <em>forma.</em></h2><p>Un espacio para explorar mis proyectos académicos y personales: el problema, el proceso y lo aprendido.</p></div>
        <div className="projects-toolbar">
          <div className="filters" role="group" aria-label="Filtrar proyectos por área">
            {filters.map(({ id, label }) => (
              <button key={id} className={`filter${filter === id ? ' active' : ''}`} aria-pressed={filter === id} type="button" onClick={() => setFilter(id)}>
                {label}{id === 'all' && <> <span>{pad(data.projects.length)}</span></>}
              </button>
            ))}
          </div>
          <span className="project-counter" aria-live="polite">{countProjects(visible.length)}</span>
        </div>
        <div className="projects-grid">
          {visible.map((project) => (
            <article key={project.id} className={`project-card cat-${project.category}`}>
              <div className="project-body">
                <div className="project-meta"><span className="project-category">{project.categoryLabel}</span></div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="project-tags">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                <ProjectLinks project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
