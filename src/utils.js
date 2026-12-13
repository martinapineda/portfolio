export const safeURL = (value) => {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : null; } catch { return null; }
};
export const validEmail = (value) => typeof value === 'string' && /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(value);
export const pad = (number) => String(number).padStart(2, '0');
export const countProjects = (number) => `${pad(number)} ${number === 1 ? 'proyecto' : 'proyectos'}`;
// Rutas del propio sitio (./...) o enlaces web; nunca javascript: ni otros esquemas.
export const localOrWebURL = (value) => (typeof value === 'string' && /^\.\//.test(value) ? value : safeURL(value));
