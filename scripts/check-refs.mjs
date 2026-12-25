#!/usr/bin/env node
/**
 * check-refs.mjs — validates referenced paths and agentskills.io frontmatter
 * across SKILL.md and subskills under skills/. No dependencies.
 */

import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(process.argv[2] ?? path.join(path.dirname(fileURLToPath(import.meta.url)), '..'));
const exists = async (p) => stat(p).then(() => true, () => false);

const ALLOWED_KEYS = new Set(['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']);
const NAME_RE = /^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$/;

const problems = [];
let pathCount = 0;

function checkFrontmatter(rel, text, expectedFolder = null) {
  const fm = text.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  if (!fm) {
    problems.push(`${rel}: missing YAML frontmatter`);
    return;
  }
  const top = new Map();
  for (const line of fm[1].split(/\r?\n/)) {
    if (!line.trim() || /^\s/.test(line)) continue;
    const kv = line.match(/^([a-z-]+):\s*(.*)$/);
    if (!kv) continue;
    const [, key, val] = kv;
    if (!ALLOWED_KEYS.has(key)) problems.push(`${rel}: non-standard frontmatter key "${key}"`);
    top.set(key, val.trim());
  }
  const name = top.get('name') ?? '';
  if (!name || name.length > 64 || !NAME_RE.test(name)) {
    problems.push(`${rel}: invalid name "${name}"`);
  } else if (expectedFolder && name !== expectedFolder) {
    problems.push(`${rel}: frontmatter name must match folder "${expectedFolder}"`);
  }
  const desc = top.get('description') ?? '';
  if (!desc || desc.length > 1024) problems.push(`${rel}: description must be 1..1024 chars`);
  const compat = top.get('compatibility') ?? '';
  if (compat.length > 500) problems.push(`${rel}: compatibility exceeds 500 chars`);
}

if (!(await exists(path.join(root, 'SKILL.md')))) {
  console.error(`No SKILL.md in ${root}`);
  process.exit(1);
}

const subskillsDir = path.join(root, 'skills');
const subskills = [];
if (await exists(subskillsDir)) {
  for (const name of (await readdir(subskillsDir)).sort()) {
    const file = path.join(subskillsDir, name, 'SKILL.md');
    if (await exists(file)) subskills.push(file);
  }
}

const rootSkill = path.join(root, 'SKILL.md');
checkFrontmatter('SKILL.md', await readFile(rootSkill, 'utf8'));

for (const file of subskills) {
  const folder = path.basename(path.dirname(file));
  const rel = path.relative(root, file);
  const text = await readFile(file, 'utf8');
  checkFrontmatter(rel, text, folder);
  const bare = [...text.matchAll(/`((?:references|skills|scripts)\/[^`\s]+)`/g)];
  if (bare.length) problems.push(`${rel}: use ../../ relative path instead of "${bare[0][1]}"`);
}

const optional = ['AGENTS.md', 'README.md', 'GEMINI.md', '.cursorrules', 'evals/README.md'].map((r) => path.join(root, r));
const present = await Promise.all(optional.map(exists));
const refsDir = path.join(root, 'references');
const refs = (await exists(refsDir))
  ? (await readdir(refsDir)).filter((n) => n.endsWith('.md')).map((n) => path.join(refsDir, n))
  : [];

for (const src of [rootSkill, ...optional.filter((_, i) => present[i]), ...refs, ...subskills]) {
  const rel = path.relative(root, src);
  const text = await readFile(src, 'utf8');
  for (const m of text.matchAll(/`((?:\.\.\/\.\.\/)?(?:references|skills|scripts|evals)\/[^`\s]+)`/g)) {
    const p = m[1];
    if (/[<*…]/.test(p)) continue;
    pathCount += 1;
    const base = p.startsWith('../../') ? path.dirname(src) : root;
    if (!(await exists(path.join(base, p)))) {
      problems.push(`${rel}: missing path ${p}`);
    }
  }
}

const casesPath = path.join(root, 'evals/cases.json');
if (await exists(casesPath)) {
  const data = JSON.parse(await readFile(casesPath, 'utf8'));
  const seen = new Set();
  for (const c of data.cases ?? []) {
    if (!c.id || seen.has(c.id)) problems.push(`evals/cases.json: duplicate or missing id "${c.id}"`);
    seen.add(c.id);
    if (!c.prompt || !Array.isArray(c.expect) || !c.expect.length || !Array.isArray(c.avoid) || !c.avoid.length) {
      problems.push(`evals/cases.json (${c.id}): prompt, expect[], and avoid[] must be non-empty`);
    }
    if (c.skill && !(await exists(path.join(root, 'skills', c.skill, 'SKILL.md')))) {
      problems.push(`evals/cases.json (${c.id}): unknown skill "${c.skill}"`);
    }
  }
}

console.log(`Skills checked: ${1 + subskills.length}`);
console.log(`Paths checked: ${pathCount}`);
if (problems.length) {
  for (const p of problems) console.log(`  FAIL ${p}`);
  process.exitCode = 1;
} else {
  console.log('No failures.');
}
