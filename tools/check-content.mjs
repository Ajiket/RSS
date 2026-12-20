// Validates sharirik-app content files. Run: node tools/check-content.mjs
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const dir = new URL('../sharirik-app/content/', import.meta.url).pathname;
const errors = [];
const isStrList = v => v === undefined || (Array.isArray(v) && v.every(s => typeof s === 'string' && s.trim()));

for (const file of readdirSync(dir).filter(f => f.endsWith('.json'))) {
  let data;
  try { data = JSON.parse(readFileSync(join(dir, file), 'utf8')); }
  catch (e) { errors.push(`${file}: invalid JSON (${e.message})`); continue; }
  if (!data.title) errors.push(`${file}: missing title`);
  if (!Array.isArray(data.parts) || !data.parts.length) { errors.push(`${file}: no parts`); continue; }
  const ids = new Set();
  data.parts.forEach((part, i) => {
    if (!part.title) errors.push(`${file}: part ${i + 1} has no title`);
    (part.prayog || []).forEach(p => {
      const where = `${file}: ${p.id || '(no id)'}`;
      if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) errors.push(`${where}: id must be lowercase a-z, 0-9, -`);
      if (ids.has(p.id)) errors.push(`${where}: duplicate id`);
      ids.add(p.id);
      if (!p.name) errors.push(`${where}: missing name`);
      for (const k of ['steps', 'text', 'points', 'tips', 'mistakes']) if (!isStrList(p[k])) errors.push(`${where}: ${k} must be a list of non-empty strings`);
      if (!p.steps?.length && !p.text?.length && !p.points?.length) errors.push(`${where}: needs steps, text or points`);
    });
  });
  console.log(`${file}: ${ids.size} items checked`);
}

if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
console.log('All content OK');
