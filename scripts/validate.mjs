#!/usr/bin/env node
// Checks every plugins/<plugin>/skills/<name>/SKILL.md against the Agent Skills spec and this repo's conventions.
import { existsSync, lstatSync, readdirSync, readFileSync, readlinkSync } from 'node:fs';
import { join } from 'node:path';
import { parse } from 'yaml';

const repo = join(import.meta.dirname, '..');
const errors = [];
const readJson = (file) => {
  try {
    return JSON.parse(readFileSync(join(repo, file), 'utf8'));
  } catch (error) {
    errors.push(`${file}: ${error.message}`);
    return undefined;
  }
};
const dirs = (path) =>
  readdirSync(path, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name);

// Each tool (operationId in kebab-case) and hyphenated enum value of Devanity's contract;
// a devanity skill may cite nothing else in backticks.
const DEVANITY_CONTRACT_URL = 'https://naturali.ai/devanity/openapi.json';
const kebab = (id) => id.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);
const contractWords = (spec) => {
  const words = new Set();
  for (const item of Object.values(spec.paths ?? {})) {
    for (const op of Object.values(item)) if (op?.operationId) words.add(kebab(op.operationId));
  }
  const walk = (node) => {
    if (Array.isArray(node)) return node.forEach(walk);
    if (!node || typeof node !== 'object') return;
    for (const value of Array.isArray(node.enum) ? node.enum : []) {
      if (typeof value === 'string' && value.includes('-')) words.add(value);
    }
    Object.values(node).forEach(walk);
  };
  walk(spec);
  return words;
};
let devanityWords = new Set();
try {
  const response = await fetch(DEVANITY_CONTRACT_URL);
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  devanityWords = contractWords(await response.json());
  if (!devanityWords.size) throw new Error('no operations');
} catch (error) {
  errors.push(`${DEVANITY_CONTRACT_URL}: ${error.message}`);
}

const plugins = dirs(join(repo, 'plugins'));
let count = 0;

for (const plugin of plugins) {
  const root = join(repo, 'plugins', plugin, 'skills');
  const names = dirs(root);
  count += names.length;
  for (const dir of names) {
    const file = join(root, dir, 'SKILL.md');
    const fail = (msg) => errors.push(`${plugin}/${dir}: ${msg}`);
    if (!existsSync(file)) {
      fail('missing SKILL.md');
      continue;
    }
    const text = readFileSync(file, 'utf8');
    const fm = text.match(/^---\n([\s\S]*?)\n---\n/);
    if (!fm) {
      fail('missing front matter');
      continue;
    }
    let meta;
    try {
      meta = parse(fm[1]);
    } catch (error) {
      // Installers parse the front matter as YAML and skip the skill when it fails.
      fail(`front matter is not valid YAML: ${error.message.split('\n')[0]}`);
      continue;
    }
    const { name, description, license } = meta ?? {};
    if (name !== dir) fail(`name "${name}" must equal the directory name`);
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name ?? '') || name.length > 64) {
      fail('name must be 1-64 lowercase letters, digits and single hyphens');
    }
    if (name !== plugin && !name?.startsWith(`${plugin}-`)) fail(`name must be ${plugin} or start with ${plugin}-`);
    if (typeof description !== 'string' || !description) fail('missing description');
    // Every installed description is loaded into every session; the spec allows 1024.
    else if (description.length > 512) fail(`description is ${description.length} chars (max 512)`);
    else if (/[<>]/.test(description)) fail('description must not contain angle brackets');
    if (!license) fail('missing license');
    if (/\]\((?!https?:)/.test(text)) fail('relative link; a skill must stand alone');
    // naturali.ai's repository is private: a link into it is dead for every reader.
    if (/github\.com\/naturali-ai\/naturali\.ai/i.test(text)) fail('links into a private repository');
    if (/\bsoat\b/i.test(text)) fail('names the upstream runtime');
    for (const [, ref] of text.matchAll(new RegExp(`\`(${plugin}-[a-z0-9-]+)\``, 'g'))) {
      if (!names.includes(ref)) fail(`references unknown skill ${ref}`);
    }
    if (plugin === 'devanity') {
      for (const [, word] of text.matchAll(/`([a-z][a-z0-9]*(?:-[a-z0-9]+)+)`/g)) {
        if (!word.startsWith('devanity-') && !devanityWords.has(word)) {
          fail(`cites ${word}, which is no tool or value of Devanity's contract`);
        }
      }
    }
  }

  const base = `plugins/${plugin}`;
  const manifest = readJson(`${base}/plugin.json`);
  if (manifest && manifest.$schema !== 'https://agent-plugins.org/schemas/1.0.0/plugin.schema.json') {
    errors.push(`${base}/plugin.json: wrong $schema`);
  }
  if (manifest && manifest.name !== plugin) errors.push(`${base}/plugin.json: name must be ${plugin}`);
  const mcp = readJson(`${base}/mcp.json`);
  if (mcp && mcp.$schema !== 'https://agent-plugins.org/schemas/1.0.0/mcp.schema.json') {
    errors.push(`${base}/mcp.json: wrong $schema`);
  }
}

// The marketplace serves each plugin from its own directory, under its own name.
const marketplace = readJson('.claude-plugin/marketplace.json');
const listed = (marketplace?.plugins ?? []).map((entry) => entry.name).sort();
if (JSON.stringify(listed) !== JSON.stringify([...plugins].sort())) {
  errors.push(`.claude-plugin/marketplace.json: lists ${listed.join(', ')}; plugins/ holds ${plugins.join(', ')}`);
}
for (const entry of marketplace?.plugins ?? []) {
  if (entry.source !== `./plugins/${entry.name}`) {
    errors.push(`.claude-plugin/marketplace.json: ${entry.name} source must be ./plugins/${entry.name}`);
  }
  // An inline server must be the one the plugin's mcp.json declares.
  for (const [server, config] of Object.entries(entry.mcpServers ?? {})) {
    const declared = readJson(`plugins/${entry.name}/mcp.json`)?.mcpServers?.[server];
    if (declared?.url !== config.url) {
      errors.push(`.claude-plugin/marketplace.json: ${entry.name} server ${server} differs from its mcp.json`);
    }
  }
}

// landing's emitAgentSkills.mjs reads skills/ until it reads plugins/naturali/skills (Track task_syBp5ZpuHUD8Zhqw);
// removed by task_0sHXHkZ1xuW6R9l6.
const link = join(repo, 'skills');
if (!lstatSync(link, { throwIfNoEntry: false })?.isSymbolicLink() || readlinkSync(link) !== 'plugins/naturali/skills') {
  errors.push('skills: must be a symlink to plugins/naturali/skills');
}

if (errors.length) {
  console.error(errors.join('\n'));
  process.exit(1);
}
console.log(`${count} skills valid in ${plugins.length} plugins`);
