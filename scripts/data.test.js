import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import data from '../src/data.js';

const root = path.resolve(import.meta.dirname, '..');

test('Los recursos locales existen y el CV es un PDF válido', () => {
  assert.ok(fs.readFileSync(path.join(root, 'public', data.profile.cvUrl)).subarray(0, 5).toString() === '%PDF-');
  assert.equal(fs.readFileSync(path.join(root, 'src/assets/manrope-latin.woff2')).subarray(0, 4).toString(), 'wOF2');
});

test('Los proyectos tienen IDs únicos, categorías existentes y fichas completas', () => {
  assert.equal(new Set(data.projects.map((project) => project.id)).size, data.projects.length);
  const categories = data.categories.map((category) => category.id);
  for (const project of data.projects) {
    assert.ok(categories.includes(project.category), `Categoría inexistente: ${project.category}`);
    for (const key of ['id', 'title', 'description', 'problem', 'context', 'process', 'learnings']) assert.ok(project[key]?.trim(), `Falta ${key}`);
    for (const key of ['tags', 'tools', 'responsibilities', 'features']) assert.ok(project[key].length > 0, `Falta ${key}`);
    for (const key of ['github', 'documentation']) if (project[key]) assert.match(project[key], /^https?:\/\//);
  }
});

test('Las capturas y prototipos locales de los proyectos existen', () => {
  for (const project of data.projects) {
    for (const key of ['image', 'demo']) {
      const value = project[key];
      if (value?.startsWith('./')) assert.ok(fs.existsSync(path.join(root, 'public', value, value.endsWith('/') ? 'index.html' : '')), `Falta ${value}`);
    }
  }
});
