import { useEffect, useRef, useState } from 'react';
import data from './data.js';
import Icon from './Icon.jsx';
import { countProjects, localOrWebURL, pad, safeURL } from './utils.js';

const art = {
  enterprise: (
    <>
      <div className="mini-app">
        <div className="mini-app-bar"><i></i><i></i><i></i><span>GESTIÓN / VISTA CONCEPTUAL</span></div>
        <div className="mini-app-layout">
          <div className="mini-sidebar"><b>g / sistema</b><span>↳ General</span><span>Productos</span><span>Clientes</span><span>Proveedores</span><span>Movimientos</span></div>
          <div className="mini-dashboard">
            <div className="mini-dashboard-title">Una visión del negocio <span>↗</span></div>
            <div className="mini-stat-row"><div className="mini-stat">CATÁLOGO<b>Productos</b></div><div className="mini-stat">INVENTARIO<b>Stock</b></div><div className="mini-stat">OPERACIONES<b>Movimientos</b></div></div>
            <div className="mini-table"><div><span>PRODUCTO</span><span>STOCK</span><span>ESTADO</span></div>{[1, 2, 3, 4].map((row) => <div key={row}><i></i><i></i><i></i></div>)}</div>
          </div>
        </div>
      </div>
      <div className="mini-float"><Icon name="layers" /> Información conectada</div>
    </>
  ),
  analysis: (
    <div className="analysis-diagram">
      <span className="diagram-caption">NECESIDAD → DISEÑO</span>
      <svg viewBox="0 0 190 180"><path d="M94 48v26H42v18M94 74h55v18M42 119v23h52v15M149 119v23H94" /></svg>
      <span className="diagram-box db-one">Requerimiento</span><span className="diagram-box db-two">Caso de uso</span><span className="diagram-box db-three">Proceso</span><span className="diagram-box db-four">Solución</span>
    </div>
  ),
  simulation: (
    <div className="simulation-graph">
      <p>EXPLORACIÓN DE ESCENARIOS</p>
      <svg viewBox="0 0 165 95" fill="none"><path d="M10 5v75h150M10 25h150M10 50h150" stroke="#446067" strokeWidth=".5" /><path d="m10 70 25-5 23-17 23 7 25-18 24-4 25-19" stroke="#90cddc" strokeWidth="1.6" /><path d="m10 69 25-15 23 5 23-20 25 8 24-20 25 5" stroke="#54769f" strokeWidth="1.3" strokeDasharray="3 3" /><circle cx="106" cy="37" r="3" fill="#90cddc" /></svg>
      <div className="graph-legend"><span>Escenario A</span><span>Escenario B</span></div>
      <span className="simulation-badge">¿Qué pasaría si…?</span>
    </div>
  ),
};

const Tags = ({ tags }) => <div className="project-tags">{tags.map((tag) => <span key={tag}>{tag}</span>)}</div>;
const List = ({ items }) => <ul>{items.map((item) => <li key={item}>{item}</li>)}</ul>;
const Section = ({ title, full, children }) => <section className={`dialog-section ${full ? 'full' : ''}`}><h3>{title}</h3>{children}</section>;
const ExternalLink = ({ href, label, icon }) => <a className="button button-outline" href={href} target="_blank" rel="noopener noreferrer">{label} <Icon name={icon} /></a>;

function ProjectDialog({ project, onClose }) {
  const dialog = useRef(null);

  useEffect(() => {
    if (!project) return;
    dialog.current.showModal();
    dialog.current.scrollTop = 0;
    document.body.classList.add('modal-open');
    return () => document.body.classList.remove('modal-open');
  }, [project]);

  const closeOnBackdrop = (event) => {
    if (event.target !== dialog.current) return;
    const bounds = dialog.current.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.current.close();
  };
  const github = project && safeURL(project.github);
  const documentation = project && safeURL(project.documentation);
  const demo = project && localOrWebURL(project.demo);

  return (
    <dialog className="project-dialog" ref={dialog} aria-labelledby="dialog-title" onClose={onClose} onClick={closeOnBackdrop}>
      <div className="dialog-topbar"><span className="small-label">FICHA DE PROYECTO</span><button className="icon-button" type="button" aria-label="Cerrar detalle del proyecto" onClick={() => dialog.current.close()}><Icon name="close" /></button></div>
      {project && (
        <div>
          <div className="dialog-hero">
            <div className="dialog-meta"><span className="small-label">{project.number} / {project.type}</span>{project.pending && <span className="pending-pill">Ficha por completar</span>}</div>
            <h2 id="dialog-title">{project.title}</h2>
            <p>{project.description}</p>
            {project.pending && <div className="dialog-notice">Esta ficha contiene campos editables. Los textos entre corchetes deben reemplazarse por información real; no representan experiencia ni resultados acreditados.</div>}
            <Tags tags={project.tags} />
          </div>
          <div className="dialog-sections">
            <Section title="Contexto y alcance" full><p>{project.context}</p></Section>
            <Section title="El problema"><p>{project.problem}</p></Section>
            <Section title="Mi participación"><List items={project.responsibilities} /></Section>
            <Section title="Herramientas y tecnologías"><List items={project.tools} /></Section>
            <Section title="Funcionalidades y entregables"><List items={project.features} /></Section>
            <Section title="El proceso" full><p>{project.process}</p></Section>
            <Section title="Aprendizajes y resultados" full><p>{project.learnings}</p></Section>
            <div className="dialog-links">
              {demo && <ExternalLink href={demo} label="Ver prototipo" icon="arrowUpRight" />}
              {github && <ExternalLink href={github} label="Ver repositorio" icon="github" />}
              {documentation && <ExternalLink href={documentation} label="Ver documentación" icon="file" />}
              {!demo && !github && !documentation && <p className="small-label">REPOSITORIO Y DOCUMENTACIÓN: ENLACES POR COMPLETAR</p>}
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [selected, setSelected] = useState(null);
  const lastTrigger = useRef(null);
  const visible = data.projects.filter((project) => filter === 'all' || project.category === filter);
  const filters = [{ id: 'all', label: 'Todos' }, ...data.categories];

  const open = (project, event) => { lastTrigger.current = event.currentTarget; setSelected(project); };
  const close = () => { setSelected(null); lastTrigger.current?.focus({ preventScroll: true }); };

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
        <div className={`projects-grid${filter !== 'all' ? ' filtered' : ''}`}>
          {visible.map((project) => (
            <article key={project.id} className={`project-card ${project.featured ? 'featured' : 'compact'}`}>
              {project.image
                ? <div className="project-art has-image"><img className="project-shot" src={project.image} alt={project.imageAlt || ''} loading="lazy" /><span className="art-label">CAPTURA REAL / {project.number}</span></div>
                : <div className={`project-art ${project.visual}-art`} aria-hidden="true">{art[project.visual]}<span className="art-label">ESQUEMA ILUSTRATIVO / {project.number}</span></div>}
              <div className="project-body">
                <div className="project-meta"><span className="project-category">{project.categoryLabel}</span>{project.pending && <span className="pending-pill">Por completar</span>}</div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <Tags tags={project.tags} />
                <button className="project-open" type="button" aria-haspopup="dialog" aria-label={`Ver detalle: ${project.title}`} onClick={(event) => open(project, event)}>Explorar proyecto <Icon name="arrowUpRight" /></button>
              </div>
            </article>
          ))}
        </div>
        <p className="projects-footnote"><span aria-hidden="true">↳</span> Las fichas señaladas como «Por completar» reservan espacio para información real del proyecto. Los diagramas son ilustrativos.</p>
      </div>
      <ProjectDialog project={selected} onClose={close} />
    </section>
  );
}
