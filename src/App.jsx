import { useEffect, useState } from 'react';
import data from './data.js';
import Icon from './Icon.jsx';
import Projects from './Projects.jsx';
import Contact from './Contact.jsx';
import Starfield, { starPath } from './Starfield.jsx';
import { safeURL } from './utils.js';

const { profile } = data;
const STAR = starPath(() => 0.5);
const Star = ({ className }) => <svg className={className} viewBox="0 0 100 100" aria-hidden="true"><path d={STAR} fill="currentColor" /></svg>;
const navLinks = [['inicio', 'Inicio'], ['proyectos', 'Proyectos'], ['sobre-mi', 'Sobre mí'], ['habilidades', 'Habilidades'], ['formacion', 'Formación']];
// Solo se permiten PDFs locales o enlaces web; no URLs ejecutables desde los datos.
const cvUrl = profile.cvUrl && (/^\.?\.?\//.test(profile.cvUrl) || safeURL(profile.cvUrl)) ? profile.cvUrl : './assets/cv.pdf';

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Ir al inicio"><Star className="brand-symbol" /><span>{profile.name}</span><span className="brand-dot">.</span></a>;
}

function Header() {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState('inicio');

  useEffect(() => {
    let pending = false;
    const update = () => {
      const sections = [...document.querySelectorAll('main > section[id]')];
      let active = sections[0];
      for (const section of sections) if (section.getBoundingClientRect().top <= 160) active = section;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 5) active = sections.at(-1);
      setCurrent(active.id);
      pending = false;
    };
    const onScroll = () => { if (!pending) { pending = true; requestAnimationFrame(update); } };
    const onKey = (event) => { if (event.key === 'Escape') setOpen(false); };
    const onClick = (event) => { if (!event.target.closest('.site-header')) setOpen(false); };
    const wide = window.matchMedia('(min-width: 641px)');
    const onWide = (event) => { if (event.matches) setOpen(false); };
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', update, { passive: true });
    document.addEventListener('keydown', onKey);
    document.addEventListener('click', onClick);
    wide.addEventListener('change', onWide);
    update();
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', update);
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('click', onClick);
      wide.removeEventListener('change', onWide);
    };
  }, []);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Brand />
        <button className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" aria-label={open ? 'Cerrar navegación' : 'Abrir navegación'} onClick={() => setOpen(!open)}><span></span><span></span></button>
        <nav className={`main-nav${open ? ' is-open' : ''}`} id="main-nav" aria-label="Navegación principal" onClick={(event) => event.target.closest('a') && setOpen(false)}>
          {navLinks.map(([id, label]) => <a key={id} className={`nav-link${current === id ? ' active' : ''}`} href={`#${id}`} aria-current={current === id ? 'location' : undefined}>{label}</a>)}
          <a className="nav-contact" href="#contacto">Hablemos <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
    </header>
  );
}

const FLOW_SECONDS = 6;

function Hero() {
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  return (
    <section className="hero section-anchor" id="inicio" aria-labelledby="hero-title">
      <div className="hero-stars" aria-hidden="true"><Star className="hero-star" /><span className="hero-orbit"><Star className="hero-moon" /></span><Star className="hero-spark spark-one" /><Star className="hero-spark spark-two" /></div>
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot"></span> PERSONAS. PROCESOS. TECNOLOGÍA.</p>
          <p className="hero-greeting">Hola, soy <span>{profile.name}</span> <span className="greeting-mark" aria-hidden="true">↗</span></p>
          <h1 id="hero-title">Entender el problema.<br />Diseñar la <span className="accent-word">solución<svg viewBox="0 0 360 18" preserveAspectRatio="none" aria-hidden="true"><path d="M3 12 Q172 -3 355 8 M30 17 Q180 7 330 13" /></svg></span>.</h1>
          <p className="hero-role">Estudiante de Ingeniería en Sistemas <span>|</span> Analista de Sistemas</p>
          <p className="hero-description">Transformo necesidades en soluciones. Me interesa conectar personas, procesos y tecnología para crear sistemas que realmente aporten valor.</p>
          <div className="hero-actions">
            <a className="button button-primary" href="#proyectos">Ver mis proyectos <span aria-hidden="true">↗</span></a>
            <a className="button button-outline" href="#contacto">Contactarme <span aria-hidden="true">↗</span></a>
          </div>
          <p className="opportunity"><span className="status-dot"></span> Buscando mi primera oportunidad en IT</p>
        </div>
        <div className="system-visual" role="img" aria-label="Diagrama conceptual: una necesidad se comprende, se analiza y se transforma en una solución, con personas en el centro.">
          <div className="visual-topline"><span><i></i> UNA FORMA DE PENSAR</span></div>
          <div className="visual-canvas">
            <svg className="flow-lines" viewBox="0 0 440 420" aria-hidden="true"><path d="M220 82 V150 M220 260 V328 M125 205 H56 V328 H172 M315 205 H384 V82 H268" /><path className="flow-path" d="M220 82 V150 M220 260 V328" />{!still && (
              // Una estrella sale de la necesidad, pasa por las personas (queda oculta detrás del círculo) y llega a la solución.
              <g className="flow-traveler">
                <path d={STAR} transform="translate(-9 -9) scale(.18)" />
                <animateMotion dur={`${FLOW_SECONDS}s`} repeatCount="indefinite" path="M220 82 V328" calcMode="linear" keyTimes="0;0.08;0.3;0.55;0.75;1" keyPoints="0;0;0.276;0.724;1;1" />
                <animate attributeName="opacity" dur={`${FLOW_SECONDS}s`} repeatCount="indefinite" keyTimes="0;0.06;0.1;0.78;0.9;1" values="0;0;1;1;0;0" />
              </g>
            )}</svg>
            <div className="flow-node flow-need"><span className="node-number">01</span><span>Una necesidad</span><span className="node-dots">···</span></div>
            <div className="flow-center"><span className="center-orbit" aria-hidden="true"></span><svg viewBox="0 0 40 40" fill="none" aria-hidden="true"><circle cx="20" cy="13" r="6" /><path d="M9 33v-4a11 11 0 0 1 22 0v4M5 13a5 5 0 0 0 0 10M35 13a5 5 0 0 1 0 10" /></svg><strong>Las personas,<br />en el centro.</strong></div>
            <div className="flow-note note-left"><span>↳</span> comprender</div>
            <div className="flow-note note-right">analizar <span>↲</span></div>
            <div className="flow-node flow-solution"><span className="node-number">02</span><span>Una solución con valor</span><span className="node-check">✓</span></div>
            <span className="canvas-cross cross-one" aria-hidden="true">+</span><span className="canvas-cross cross-two" aria-hidden="true">+</span>
          </div>
          <div className="visual-footer"><span className="tiny-square"></span> Del porqué al cómo.<span className="visual-footer-arrow" aria-hidden="true">↗</span></div>
        </div>
      </div>
      <div className="container hero-bottom"><span>ANÁLISIS CON PROPÓSITO</span><div><span>Análisis funcional</span><i></i><span>Gestión de proyectos</span><i></i><span>Calidad de software</span></div><a href="#proyectos" aria-label="Explorar proyectos">SCROLL <span aria-hidden="true">↓</span></a></div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-space section-anchor" id="sobre-mi" aria-labelledby="about-title">
      <div className="container">
        <div className="section-kicker"><span>02 / SOBRE MÍ</span><span>CURIOSIDAD + ESTRUCTURA</span></div>
        <div className="about-grid">
          <div className="about-statement"><h2 id="about-title">Antes de buscar<br />una solución,<br /><em>hago preguntas.</em></h2><div className="about-signature"><Star className="brand-symbol" /><span>Una mirada analítica.<br />Una forma humana de trabajar.</span></div></div>
          <div className="about-copy">
            <p className="lead">Soy estudiante avanzada de Ingeniería en Sistemas y me interesa entender cómo la tecnología puede responder a necesidades reales.</p>
            <p>Disfruto analizar problemas, ordenar ideas y convertirlas en requerimientos claros. Me interesan el análisis y diseño de sistemas, la documentación funcional y la organización de proyectos con metodologías ágiles.</p>
            <p>Quiero dar mis primeros pasos en IT en un equipo donde pueda aportar mi mirada, seguir aprendiendo y colaborar en la construcción de soluciones útiles.</p>
            <div className="traits">{data.traits.map((trait) => <span key={trait} className="trait">{trait}</span>)}</div>
            <div className="roles"><span className="small-label">ME INTERESA DESARROLLARME COMO</span><p>{data.roles.map((role, index) => <span key={role}>{index > 0 && <span className="role-separator" aria-hidden="true">/</span>}{role}</span>)}</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="skills section-space section-anchor" id="habilidades" aria-labelledby="skills-title">
      <div className="container">
        <div className="section-kicker"><span>03 / HABILIDADES</span><span>MI CAJA DE HERRAMIENTAS</span></div>
        <div className="section-heading"><h2 id="skills-title">Pensar. Organizar.<br /><em>Validar.</em></h2><p>Conocimientos que conectan el análisis de una necesidad con la calidad de una solución.</p></div>
        <div className="skills-grid">
          {data.skills.map((skill) => (
            <article key={skill.number} className="skill-card">
              <div className="skill-card-top"><span className="skill-icon"><Icon name={skill.icon} /></span><span className="skill-number">{skill.number}</span></div>
              <h3>{skill.title}</h3><p>{skill.description}</p>
              <ul>{skill.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </article>
          ))}
        </div>
        <div className="skills-bottom"><span aria-hidden="true">↗</span><p>En aprendizaje continuo. Con ganas de aplicar lo que sé y de seguir sumando herramientas.</p><span className="small-label">SIEMPRE EN CONSTRUCCIÓN</span></div>
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="education section-space section-anchor" id="formacion" aria-labelledby="education-title">
      <div className="container">
        <div className="section-kicker"><span>04 / FORMACIÓN Y EXPERIENCIA</span><span>EL PUNTO DE PARTIDA</span></div>
        <div className="education-grid">
          <div>
            <h2 id="education-title">Aprender haciendo.<br /><em>Crecer en equipo.</em></h2>
            <p className="education-intro">Mi formación académica es la base desde la que quiero empezar a construir mi camino profesional.</p>
            <a className="text-link cv-link" href={cvUrl} download={profile.cvIsTemplate ? 'CV-por-completar.pdf' : 'CV.pdf'}>Descargar mi CV <Icon name="download" /></a>
            <span className="cv-caption">{profile.cvIsTemplate ? 'PDF · plantilla con datos por completar' : 'PDF · currículum'}</span>
          </div>
          <div className="timeline">
            <article className="timeline-item"><div className="timeline-dot"></div><p className="small-label">TÍTULO OBTENIDO <span>·</span> 2026</p><h3>Analista de Sistemas</h3><p className="institution">{profile.institution}</p><p>Me recibí a principios de 2026 con un proyecto final de gestión.</p></article>
            <article className="timeline-item"><div className="timeline-dot"></div><p className="small-label">EN CURSO <span>·</span> <span>{profile.educationStart}</span> — Actualidad</p><h3>Ingeniería en Sistemas</h3><p className="institution">{profile.institution}</p><p>Estudiante avanzada. Interés en el análisis y diseño de sistemas, la gestión de proyectos y la calidad de software.</p></article>
            <article className="timeline-item"><div className="timeline-dot hollow"></div><p className="small-label">EXPERIENCIA ACADÉMICA</p><h3>Proyectos y trabajo colaborativo</h3><p>Un espacio para documentar proyectos grupales, materias y actividades relevantes de mi formación.</p><p className="editable-note">[Completar con materia, fecha, rol y contribución real]</p></article>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner"><Brand /><p>Conectar personas, procesos y tecnología.</p><a className="back-top" href="#inicio">Volver arriba <span aria-hidden="true">↑</span></a></div>
      <div className="container footer-bottom"><span>© {new Date().getFullYear()} {profile.name}</span><span>Hecho con intención. En constante evolución.</span></div>
    </footer>
  );
}

export default function App() {
  useEffect(() => {
    if (!profile.name.includes('[')) {
      document.title = `${profile.name} · Análisis de Sistemas`;
      document.querySelector('meta[property="og:title"]').content = document.title;
    }
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { const { target } = entry; target.classList.add('visible'); observer.unobserve(target); setTimeout(() => { target.style.transitionDelay = ''; }, 1500); } }), { threshold: 0.12 });
    // Los elementos hermanos entran escalonados.
    document.querySelectorAll('.section-kicker,.section-heading,.project-card,.about-statement,.about-copy,.skill-card,.skills-bottom,.education-grid > div,.timeline-item,.contact-copy,.contact-form').forEach((element) => {
      element.classList.add('reveal-ready');
      element.style.transitionDelay = `${[...element.parentElement.children].indexOf(element) * 110}ms`;
      observer.observe(element);
    });
    const parallax = () => document.documentElement.style.setProperty('--scroll', window.scrollY);
    window.addEventListener('scroll', parallax, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener('scroll', parallax); };
  }, []);

  return (
    <>
      <Starfield />
      <a className="skip-link" href="#contenido">Ir al contenido</a>
      <Header />
      <main id="contenido">
        <Hero />
        <Projects />
        <About />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
