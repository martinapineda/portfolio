import fs from 'node:fs';
import path from 'node:path';
import data from '../src/data.js';
const root = path.resolve(import.meta.dirname, '..');
const profile = data.profile;
const operations = [];
let y = 790;
const normalize = (text) => String(text).replace(/[—–]/g, '-').replace(/[“”]/g, '"').replace(/[‘’]/g, "'").replace(/…/g, '...').replace(/[^\x20-\xFF]/g, '');
const literal = (text) => normalize(text).replace(/([\\()])/g, '\\$1');
function write(text, size = 10, color = '0.22 0.27 0.23', lineHeight = 14) {
  const limit = Math.floor(490 / (size * 0.51));
  const words = normalize(text).split(/\s+/);
  let line = '';
  for (const word of words) {
    if (line && `${line} ${word}`.length > limit) { draw(line); line = word; }
    else line += `${line ? ' ' : ''}${word}`;
  }
  if (line) draw(line);
  function draw(value) {
    if (y < 45) throw new Error('El contenido supera una página. Reducí el texto o reemplazá public/assets/cv.pdf por tu CV real.');
    operations.push(`BT /F1 ${size} Tf ${color} rg 1 0 0 1 52 ${y} Tm (${literal(value)}) Tj ET`);
    y -= lineHeight;
  }
}
function heading(text) { y -= 14; write(text.toUpperCase(), 10, '0.20 0.38 0.20', 19); }
write(profile.name, 26, '0.08 0.14 0.09', 35);
write('Estudiante de Ingeniería en Sistemas | Analista de Sistemas', 11, '0.20 0.38 0.20', 20);
if (profile.cvIsTemplate) write('PLANTILLA: completar los campos entre corchetes antes de compartir.', 8, '0.45 0.45 0.40', 15);
heading('Perfil');
write('Estudiante avanzada de Ingeniería en Sistemas. Interés en el análisis funcional, el análisis y diseño de sistemas, la gestión de proyectos y la calidad de software. Busco mi primera oportunidad profesional en IT.');
heading('Formación');
write(`Ingeniería en Sistemas - ${profile.institution}`);
write(`${profile.educationStart} - Actualidad | Estudiante avanzada`);
heading('Conocimientos');
for (const skill of data.skills) write(`${skill.title}: ${skill.items.join('; ')}.`, 9, '0.22 0.27 0.23', 13);
heading('Proyectos académicos');
write('Sistema de gestión empresarial: productos, clientes, proveedores, stock y movimientos. [Completar participación, herramientas y resultados reales].', 9, '0.22 0.27 0.23', 13);
heading('Roles de interés');
write(data.roles.join(' / '), 9, '0.22 0.27 0.23', 13);
heading('Contacto');
write(`Email: ${profile.email || '[Tu email]'}`, 9, undefined, 13);
write(`LinkedIn: ${profile.linkedin || '[Tu perfil de LinkedIn]'}`, 9, undefined, 13);
write(`GitHub: ${profile.github || '[Tu perfil de GitHub]'}`, 9, undefined, 13);

const stream = operations.join('\n');
const objects = [
  '<< /Type /Catalog /Pages 2 0 R >>',
  '<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
  '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>',
  '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
  `<< /Length ${Buffer.byteLength(stream, 'latin1')} >>\nstream\n${stream}\nendstream`,
];
let pdf = '%PDF-1.4\n';
const offsets = [0];
objects.forEach((object, index) => { offsets.push(Buffer.byteLength(pdf, 'latin1')); pdf += `${index + 1} 0 obj\n${object}\nendobj\n`; });
const startxref = Buffer.byteLength(pdf, 'latin1');
pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n${offsets.slice(1).map((offset) => `${String(offset).padStart(10, '0')} 00000 n \n`).join('')}trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${startxref}\n%%EOF\n`;
fs.writeFileSync(path.join(root, 'public/assets/cv.pdf'), Buffer.from(pdf, 'latin1'));
console.log('PDF generado en public/assets/cv.pdf. Revisá los datos antes de compartirlo.');
