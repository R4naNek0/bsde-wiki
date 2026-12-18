#!/usr/bin/env node
import { scopes, roles, synonyms, topicLabels as topicZh } from '../src/lib/taxonomy.mjs';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';
import { sanitizePublicEntry } from './public-content.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const siteRoot = path.resolve(__dirname, '..');
const repoRoot = path.resolve(siteRoot, '..');
const sourceRoot = path.join(repoRoot, 'workspace', 'draft');
const publishListPath = path.join(repoRoot, 'workspace', 'publish-list.yml');
const contentRoot = path.join(siteRoot, 'content');
const dataDir = path.join(siteRoot, 'src', 'data');
const reportDir = path.join(siteRoot, 'reports');

const collections = ['papers', 'results', 'references', 'techniques', 'applications'];
const kindForCollection = {
  papers: 'paper',
  results: 'result',
  references: 'reference',
  techniques: 'technique',
  applications: 'application',
};
const hrefBase = {
  papers: 'papers',
  results: 'results',
  references: 'references',
  techniques: 'techniques',
  applications: 'applications',
};

const errors = [];
const warnings = [];
const skippedDrafts = [];
const copiedFiles = [];
const entries = [];

function stripBom(text) {
  return text.charCodeAt(0) === 0xfeff ? text.slice(1) : text;
}

function splitFrontmatter(raw, fileLabel) {
  const text = stripBom(raw).replace(/\r\n/g, '\n');
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    errors.push({ file: fileLabel, message: 'missing YAML frontmatter delimited by ---' });
    return { data: null, body: text };
  }
  let data = null;
  try {
    data = parse(match[1]);
  } catch (err) {
    errors.push({ file: fileLabel, message: `YAML parse error: ${err.message}` });
  }
  if (data !== null && (typeof data !== 'object' || Array.isArray(data))) {
    errors.push({ file: fileLabel, message: 'frontmatter must be a YAML mapping' });
    data = null;
  }
  return { data, body: match[2].trimStart() };
}

function isNonEmptyString(v) {
  return typeof v === 'string' && v.trim().length > 0;
}

function isStringArray(v) {
  return Array.isArray(v) && v.every((x) => typeof x === 'string');
}

function validateEntry(entry) {
  const { data, kind, collection, fileLabel } = entry;
  if (!data) return;
  if (!isNonEmptyString(data.id)) {
    errors.push({ file: fileLabel, message: 'frontmatter.id is required' });
  } else if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(data.id)) {
    errors.push({ file: fileLabel, message: `frontmatter.id has unexpected characters: ${data.id}` });
  }
  if (data.kind !== kind) {
    errors.push({ file: fileLabel, message: `frontmatter.kind must be "${kind}" for ${collection}/` });
  }
  if (!isNonEmptyString(data.title)) {
    errors.push({ file: fileLabel, message: 'frontmatter.title is required' });
  }
  if (typeof data.publish !== 'boolean') {
    errors.push({ file: fileLabel, message: 'frontmatter.publish must be true or false' });
    return;
  }
  if (!data.publish) return;
  if (data.topics !== undefined && (!isStringArray(data.topics) || data.topics.some(t => !Object.hasOwn(topicZh, t)))) {
    errors.push({ file: fileLabel, message: 'unknown topic ID' });
  }
  if (data.aliases !== undefined && (!isStringArray(data.aliases) || !data.aliases.every(isNonEmptyString))) {
    errors.push({ file: fileLabel, message: 'aliases must be a string list' });
  }
  if (kind === 'paper') {
    if (!isStringArray(data.authors) || data.authors.length === 0) {
      errors.push({ file: fileLabel, message: 'paper requires a non-empty authors list' });
    }
    if (typeof data.year !== 'number') errors.push({ file: fileLabel, message: 'paper requires numeric year' });
    if (!isNonEmptyString(data.doi) && !isNonEmptyString(data.arxiv) && !isNonEmptyString(data.url)) {
      warnings.push({ file: fileLabel, message: 'paper has no doi/arxiv/url' });
    }
    if (data.results !== undefined && !isStringArray(data.results)) {
      errors.push({ file: fileLabel, message: 'paper.results must be a list of result ids' });
    }
  }
  if (kind === 'result') {
    if (!isNonEmptyString(data.result_scope) || !Object.hasOwn(scopes, data.result_scope))
      errors.push({ file: fileLabel, message: 'invalid or missing result_scope' });
    if (data.bsde_role !== undefined && (!isNonEmptyString(data.bsde_role) || !Object.hasOwn(roles, data.bsde_role)))
      errors.push({ file: fileLabel, message: 'invalid bsde_role' });
    if (!isNonEmptyString(data.paper)) errors.push({ file: fileLabel, message: 'result requires frontmatter.paper' });
    if (!isNonEmptyString(data.location)) errors.push({ file: fileLabel, message: 'result requires frontmatter.location' });
    if (!isNonEmptyString(data.statement)) errors.push({ file: fileLabel, message: 'result requires frontmatter.statement' });
  }
  if (kind === 'reference') {
    if (!isStringArray(data.authors) || data.authors.length === 0) {
      errors.push({ file: fileLabel, message: 'reference requires authors' });
    }
    if (typeof data.year !== 'number') errors.push({ file: fileLabel, message: 'reference requires numeric year' });
  }
  if ((kind === 'technique' || kind === 'application') && !isNonEmptyString(data.summary)) {
    errors.push({ file: fileLabel, message: `${kind} requires frontmatter.summary` });
  }
}

for (const collection of collections) {
  const dir = path.join(sourceRoot, collection);
  if (!fs.existsSync(dir)) {
    errors.push({ file: `workspace/draft/${collection}`, message: 'collection directory is missing' });
    continue;
  }
  const files = fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort();
  for (const file of files) {
    const fileLabel = `workspace/draft/${collection}/${file}`;
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const { data, body } = splitFrontmatter(raw, fileLabel);
    if (!data) continue;
    const kind = kindForCollection[collection];
    const entry = { data, body, kind, collection, file, fileLabel, publish: data.publish === true };
    entries.push(entry);
    validateEntry(entry);
  }
}

const byKindId = new Map();
const byId = new Map();
const duplicateErrors = [];
for (const entry of entries) {
  if (!isNonEmptyString(entry.data.id)) continue;
  const key = `${entry.collection}/${entry.data.id}`;
  if (byKindId.has(key)) {
    duplicateErrors.push({ file: entry.fileLabel, message: `duplicate id in ${entry.collection}: ${entry.data.id}` });
    continue;
  }
  byKindId.set(key, entry);
  const existing = byId.get(entry.data.id);
  if (existing && existing.kind !== entry.kind) {
    duplicateErrors.push({
      file: entry.fileLabel,
      message: `id "${entry.data.id}" is used by both ${existing.kind} and ${entry.kind}; ids must be unique across collections`,
    });
  } else if (!existing) {
    byId.set(entry.data.id, entry);
  }
}
errors.push(...duplicateErrors);

// Explicit publish list: only entries present here (and publish: true) enter site/content/.
const publishListSet = new Set();
const publishListMeta = [];
if (!fs.existsSync(publishListPath)) {
  errors.push({ file: 'workspace/publish-list.yml', message: 'explicit publish list is missing' });
} else {
  let listData = null;
  try {
    listData = parse(fs.readFileSync(publishListPath, 'utf8'));
  } catch (err) {
    errors.push({ file: 'workspace/publish-list.yml', message: `YAML parse error: ${err.message}` });
  }
  if (listData && typeof listData === 'object' && !Array.isArray(listData)) {
    const allowedKeys = new Set(['version', 'site', 'note', ...collections]);
    for (const key of Object.keys(listData)) {
      if (!allowedKeys.has(key)) warnings.push({ file: 'workspace/publish-list.yml', message: `unknown key: ${key}` });
    }
    for (const collection of collections) {
      const ids = listData[collection];
      if (ids === undefined) continue;
      if (!isStringArray(ids)) {
        errors.push({ file: 'workspace/publish-list.yml', message: `${collection} must be a list of ids` });
        continue;
      }
      for (const id of ids) {
        if (publishListSet.has(id)) {
          errors.push({ file: 'workspace/publish-list.yml', message: `duplicate id in publish list: ${id}` });
          continue;
        }
        publishListSet.add(id);
        publishListMeta.push(`${collection}/${id}`);
        const found = byKindId.get(`${collection}/${id}`);
        if (!found) {
          errors.push({ file: 'workspace/publish-list.yml', message: `listed entry not found: ${collection}/${id}` });
        } else if (found.data.publish !== true) {
          errors.push({ file: 'workspace/publish-list.yml', message: `listed entry does not have publish: true: ${collection}/${id}` });
        }
      }
    }
  } else if (listData !== null) {
    errors.push({ file: 'workspace/publish-list.yml', message: 'publish list must be a YAML mapping' });
  }
}

for (const entry of entries) {
  if (entry.publish && entry.data.id && !publishListSet.has(entry.data.id)) {
    warnings.push({
      file: entry.fileLabel,
      message: `publish: true but not listed in workspace/publish-list.yml; excluded from site (${entry.data.id})`,
    });
    skippedDrafts.push({
      file: entry.fileLabel,
      id: entry.data.id,
      kind: entry.kind,
      reason: 'not-in-publish-list',
    });
  }
}

const published = entries.filter((e) => e.publish && e.data.id && publishListSet.has(e.data.id));
// Entries flagged redact_pages are published without page-number locators or internal source paths.
for (const entry of published) {
  if (entry.data.redact_pages === true) {
    const clean = sanitizePublicEntry(entry);
    entry.data = clean.data;
    entry.body = clean.body;
    entry.redacted = true;
  }
}
const publishedById = new Map(published.map((e) => [e.data.id, e]));
const publishedSet = new Set(publishedById.keys());

function resolveTarget(ref) {
  if (!isNonEmptyString(ref)) return null;
  const cleaned = ref.split('|')[0].split('#')[0].trim();
  if (cleaned.includes('/')) {
    const hit = byKindId.get(cleaned);
    if (hit) return hit;
    return null;
  }
  return byId.get(cleaned) || null;
}

function checkRef(fromEntry, ref, context) {
  const target = resolveTarget(ref);
  if (!target) {
    errors.push({ file: fromEntry.fileLabel, message: `${context}: unresolved reference "${ref}"` });
    return null;
  }
  if (fromEntry.publish && !target.publish) {
    errors.push({
      file: fromEntry.fileLabel,
      message: `${context}: published entry references non-published target "${ref}"`,
    });
  }
  return target;
}

for (const entry of entries) {
  if (!entry.data || !isNonEmptyString(entry.data.id)) continue;
  if (!entry.publish) {
    skippedDrafts.push({ file: entry.fileLabel, id: entry.data.id, kind: entry.kind, reason: 'publish:false' });
  }
  const data = entry.data;

  if (entry.kind === 'result' && isNonEmptyString(data.paper)) {
    checkRef(entry, data.paper, 'result.paper');
  }
  if (entry.kind === 'paper' && Array.isArray(data.results)) {
    data.results.forEach((r) => checkRef(entry, r, 'paper.results'));
  }
  if (entry.kind === 'reference' && Array.isArray(data.cited_by)) {
    data.cited_by.forEach((r) => checkRef(entry, r, 'reference.cited_by'));
  }
  for (const field of ['related_papers', 'related_results', 'related_entries']) {
    if (Array.isArray(data[field])) {
      data[field].forEach((r) => checkRef(entry, r, `${entry.kind}.${field}`));
    }
  }
  if (Array.isArray(data.relations)) {
    for (const rel of data.relations) {
      if (!rel || typeof rel !== 'object') {
        warnings.push({ file: entry.fileLabel, message: 'relations contains a non-object item' });
        continue;
      }
      for (const key of ['target', 'target_paper', 'target_result']) {
        if (isNonEmptyString(rel[key])) {
          checkRef(entry, rel[key], `relations.${key}`);
        }
      }
    }
  }
  const wikiLinkRegex = /\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g;
  let m;
  while ((m = wikiLinkRegex.exec(entry.body)) !== null) {
    checkRef(entry, m[1].trim(), 'body wiki-link');
  }
}

if (errors.length > 0) {
  console.error(`Validation failed with ${errors.length} error(s):`);
  for (const err of errors) console.error(`  - ${err.file}: ${err.message}`);
  const report = { ok: false, errors, warnings, skippedDrafts, copiedFiles };
  fs.mkdirSync(reportDir, { recursive: true });
  fs.writeFileSync(path.join(reportDir, 'sync-report.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');
  process.exit(1);
}

// Copy only publish: true entries; remove stale files first.
fs.rmSync(contentRoot, { recursive: true, force: true });
for (const collection of collections) {
  fs.mkdirSync(path.join(contentRoot, collection), { recursive: true });
}
for (const entry of published) {
  const dest = path.join(contentRoot, entry.collection, `${entry.data.id}.md`);
  if (entry.redacted) {
    const frontmatter = stringify(entry.data, { lineWidth: 0 }).trimEnd();
    const body = entry.body.replace(/\r\n/g, '\n').trimEnd();
    const content = body ? `---\n${frontmatter}\n---\n\n${body}\n` : `---\n${frontmatter}\n---\n`;
    fs.writeFileSync(dest, content, 'utf8');
  } else {
    const raw = stripBom(fs.readFileSync(path.join(sourceRoot, entry.collection, entry.file), 'utf8'));
    fs.writeFileSync(dest, raw, 'utf8');
  }
  copiedFiles.push(`content/${entry.collection}/${entry.data.id}.md`);
}

function bodyExcerpt(body, max = 220) {
  const plain = body
    .replace(/^#{1,6}\s+.*$/gm, ' ')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\$[^$\n]*\$/g, ' ')
    .replace(/\[\[([^\]|]+)(?:\|[^\]]+)?\]\]/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[*_`>~-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return plain.length > max ? `${plain.slice(0, max)}...` : plain;
}

function stripForSearch(text) {
  return text
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\$\$[\s\S]*?\$\$/g, ' ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[[\]{}()|*_`#>$\\]/g, ' ')
    .replace(/\s+/g, ' ')
    .toLowerCase()
    .slice(0, 5000);
}

function hrefFor(entry) {
  return `/${hrefBase[entry.collection]}/${entry.data.id}/`;
}

function summaryFor(entry) {
  const d = entry.data;
  if (isNonEmptyString(d.summary)) return d.summary;
  if (isNonEmptyString(d.statement)) return d.statement;
  if (isNonEmptyString(d.next_read)) return d.next_read;
  const excerpt = bodyExcerpt(entry.body);
  if (excerpt) return excerpt;
  return d.title || '';
}

function listFor(collectionName) {
  const list = published.filter((e) => e.collection === collectionName).map((e) => e.data);
  if (collectionName === 'papers') {
    return list.sort((a, b) => (b.year || 0) - (a.year || 0) || a.title.localeCompare(b.title));
  }
  return list;
}

const paperMap = new Map(listFor('papers').map((p) => [p.id, p]));
const resultMap = new Map(listFor('results').map((r) => [r.id, r]));

const papers = listFor('papers').map((p) => {
  const ownResults = published
    .filter((e) => e.kind === 'result' && e.data.paper === p.id)
    .map((e) => e.data.id);
  const declared = Array.isArray(p.results) ? p.results : [];
  const ordered = Array.from(new Set([...declared.filter((id) => publishedSet.has(id)), ...ownResults]));
  return {
    ...p,
    href: `/papers/${p.id}/`,
    summary: summaryFor(publishedById.get(p.id)),
    resultIds: ordered,
    resultTitles: ordered.map((id) => ({ id, title: resultMap.get(id)?.title || id })),
    titleZh: p.title_zh || p.title,
    shortTitle: p.short_title || p.title,
  };
});

function structureFor(r) {
  const z = Array.isArray(r.driver?.z) ? r.driver.z : [];
  const y = Array.isArray(r.driver?.y) ? r.driver.y : [];
  const assumptionText = (Array.isArray(r.assumptions) ? r.assumptions : []).join(' ').toLowerCase();
  const structure = [];
  if (z.includes('convex')) structure.push('convex_z');
  if (z.includes('nonconvex_distance_square') || /non-?convex|nonconvex/.test(assumptionText)) structure.push('nonconvex');
  if (z.includes('uniform_continuity')) structure.push('uniform_continuity_z');
  if (y.includes('monotone')) structure.push('monotone_y');
  if (y.includes('lipschitz')) structure.push('lipschitz_y');
  if (y.includes('superlinear')) structure.push('superlinear_y');
  return structure;
}

const results = listFor('results').map((r) => {
  const paper = paperMap.get(r.paper);
  const structure = structureFor(r);
  const topics = r.topics || [];
  return {
    ...r,
    topics,
    structure,
    uniquenessClass: r.solution?.uniqueness || '',
    existenceClass: r.solution?.existence || '',
    href: `/results/${r.id}/`,
    paperTitle: paper ? paper.title : r.paper,
    paperTitleZh: paper ? (paper.title_zh || paper.title) : r.paper,
    paperShortTitle: paper ? (paper.short_title || paper.title) : r.paper,
    paperYear: paper ? paper.year : null,
    resultType: r.resultType || resultTypeOf(r.title),
    summary: summaryFor(publishedById.get(r.id)),
  };
});

const references = listFor('references').map((r) => ({
  ...r,
  href: `/references/${r.id}/`,
  summary: summaryFor(publishedById.get(r.id)),
}));

const techniques = listFor('techniques').map((t) => ({
  ...t,
  href: `/techniques/${t.id}/`,
  summary: summaryFor(publishedById.get(t.id)),
}));

const applications = listFor('applications').map((a) => ({
  ...a,
  href: `/applications/${a.id}/`,
  summary: summaryFor(publishedById.get(a.id)),
}));

const allPublishedViews = [...papers, ...results, ...references, ...techniques, ...applications];

const backlinks = {};
function addBacklink(targetId, link) {
  if (!targetId || !publishedSet.has(targetId)) return;
  const list = (backlinks[targetId] ||= []);
  const key = `${link.fromKind}:${link.fromId}:${link.type}`;
  if (!list.some((x) => `${x.fromKind}:${x.fromId}:${x.type}` === key)) list.push(link);
}

function linkFrom(entry) {
  return {
    fromId: entry.data.id,
    fromKind: entry.kind,
    fromTitle: entry.data.title,
    fromHref: hrefFor(entry),
  };
}

for (const entry of published) {
  const d = entry.data;
  const base = linkFrom(entry);
  if (entry.kind === 'result' && isNonEmptyString(d.paper)) {
    addBacklink(d.paper, { ...base, type: 'result' });
  }
  if (entry.kind === 'paper' && Array.isArray(d.results)) {
    for (const r of d.results) addBacklink(r, { ...base, type: 'paper' });
  }
  if (entry.kind === 'reference' && Array.isArray(d.cited_by)) {
    for (const p of d.cited_by) addBacklink(p, { ...base, type: 'citation' });
  }
  for (const field of ['related_papers', 'related_results', 'related_entries']) {
    if (Array.isArray(d[field])) {
      for (const ref of d[field]) {
        const target = resolveTarget(ref);
        if (target) addBacklink(target.data.id, { ...base, type: 'related' });
      }
    }
  }
  if (Array.isArray(d.relations)) {
    for (const rel of d.relations) {
      if (!rel || typeof rel !== 'object') continue;
      for (const key of ['target', 'target_paper', 'target_result']) {
        if (isNonEmptyString(rel[key])) {
          const target = resolveTarget(rel[key]);
          if (target) addBacklink(target.data.id, { ...base, type: rel.role || rel.type || 'relation' });
        }
      }
    }
  }
  const wikiLinkRegex = /\[\[([^\]|#]+)(?:[|#][^\]]*)?\]\]/g;
  let m;
  while ((m = wikiLinkRegex.exec(entry.body)) !== null) {
    const target = resolveTarget(m[1].trim());
    if (target) addBacklink(target.data.id, { ...base, type: 'body-link' });
  }
}

function resultTypeOf(title) {
  const t = String(title || '').toLowerCase();
  if (/lemma|引理/.test(t)) return 'lemma';
  if (/corollary|推论/.test(t)) return 'corollary';
  if (/proposition|命题/.test(t)) return 'proposition';
  if (/theorem|定理/.test(t)) return 'theorem';
  return 'other';
}

function joinList(v, sep = ' / ') {
  if (Array.isArray(v)) return v.join(sep);
  if (isNonEmptyString(v)) return v;
  return '';
}

const comparisonRows = results.map((r) => ({
  id: r.id,
  href: r.href,
  title: r.title,
  resultType: r.resultType,
  result_scope: r.result_scope,
  dimension_y: r.dimension_y,
  noise: r.noise,
  paper: r.paper,
  paperTitle: r.paperTitle,
  paperTitleZh: r.paperTitleZh || r.paperTitle,
  location: r.location || '',
  driverY: joinList(r.driver?.y),
  driverZ: joinList(r.driver?.z),
  terminal: r.terminal
    ? `${r.terminal.boundedness || ''}${r.terminal.integrability ? ' / ' + r.terminal.integrability : ''}`
    : '',
  terminalBoundedness: r.terminal?.boundedness || '',
  terminalIntegrability: r.terminal?.integrability || '',
  assumptions: joinList(r.assumptions, '；'),
  existence: r.solution?.existence || '',
  uniqueness: r.solution?.uniqueness || '',
  verification: r.verification || '',
  goals: joinList(r.goals, ', '),
}));

const comparisonByPaper = {};
for (const p of papers) {
  comparisonByPaper[p.id] = comparisonRows.filter((row) => row.paper === p.id);
}

const goalZh = {
  characterization: '刻画与表示',
  dual_representation: '对偶表示',
  control_representation: '随机控制表示',
  existence: '存在性',
  uniqueness: '唯一性',
  comparison: '比较定理',
  a_priori_bound: '先验估计',
  integrability: '可积性',
  stability: '稳定性',
  measurable_selection: '可测选择',
  bmo: 'BMO',
  nonexistence: '无解反例',
  nonuniqueness: '非唯一性反例',
  application: '应用',
};
const resultTypeZh = { theorem: '定理', proposition: '命题', corollary: '推论', lemma: '引理', other: '其他' };
const dimensionZh = { scalar: '标量 scalar', multi: '多维 multidimensional', multidim: '多维 multidimensional', multidimensional: '多维 multidimensional' };
const noiseZh = { brownian: '布朗噪声 brownian', general: '一般噪声 general' };
const boundednessZh = {
  bounded: '有界 bounded',
  unbounded_allowed: '无界终端 unbounded unbound terminal allowed',
  not_required: '不要求有界 not required',
  not_applicable: '不适用 not applicable',
};
const integrabilityZh = {
  l1: 'L1 可积',
  l_log_l: 'L(ln L)^p 可积',
  l_exp_log_p: 'L exp[mu(ln L)^p] 可积',
  lp_gt_one: 'p 阶可积（1 < p ≤ ∞）',
  lp_finite: 'p 阶可积（1 < p < ∞）',
  l_infinity: '本质有界',
  exp_subquadratic: '次二次指数矩 exp(mu L^{2/alpha*})',
  exponential_all_orders: '任意阶指数矩 arbitrary exponential moments',
  asymmetric_exp_moment: '非对称指数矩',
  bounded_upper_exp_lower: '上界有界且负部确定阶指数矩',
  single_exponential_moment: '单指数矩 single exponential moment',
  phi_0_moment: 'phi_0 可积 phi_0 moment',
  class_D_exponential_condition: 'D 类指数条件 class D exponential condition',
  exponential_all_orders_uniform_in_n: '一致任意阶指数矩 uniform exponential moments',
  process_condition_S: '过程条件 S process condition',
  bounded_F: 'F 有界 bounded F',
  not_applicable: '不适用 not applicable',
};
const structureZh = {
  convex_z: 'z 凸性 convex convexity',
  nonconvex: '非凸 nonconvex',
  uniform_continuity_z: 'z 一致连续 uniformly continuous',
  monotone_y: 'y 单调 monotone',
  lipschitz_y: 'y Lipschitz',
  superlinear_y: 'y 超线性 superlinear',
};
function makeSearchText(item, entry) {
  const paper = paperMap.get(item.paper) || item;
  const parts = [
    item.id, item.alias, ...(item.aliases || []), item.paper, item.location,
    paper.title, paper.title_zh, paper.short_title, ...(paper.authors || []),
    paper.year, paper.venue, paper.version, paper.doi, paper.arxiv,
    item.result_scope, scopes[item.result_scope], roles[item.bsde_role],
    item.resultType, resultTypeZh[item.resultType], item.verification,
    ...[...(item.topics || []), item.result_scope].filter(Boolean).flatMap(t => [t.replace(/[-_]/g, ' '), synonyms[t]]),
    ...(item.relations || []).flatMap(r => [r.target, r.target_result, r.target_paper, r.type, r.note]),
    ...(item.related_results || []), ...(item.related_papers || []), ...(item.related_entries || []),
    item.statement, item.conclusion, ...(item.hypotheses || []), item.hypotheses_detail, item.precise_statement,
    item.solution?.existence, item.solution?.uniqueness,
    item.title || '',
    summaryFor(entry),
    item.dimension_y || '',
    dimensionZh[item.dimension_y] || '',
    item.noise || '',
    noiseZh[item.noise] || '',
    item.terminal?.boundedness || '',
    boundednessZh[item.terminal?.boundedness] || '',
    item.terminal?.integrability || '',
    integrabilityZh[item.terminal?.integrability] || '',
    ...(Array.isArray(item.driver?.y) ? item.driver.y : []),
    ...(Array.isArray(item.driver?.z) ? item.driver.z : []),
    ...(Array.isArray(item.structure) ? item.structure : []),
    ...(Array.isArray(item.structure) ? item.structure.map((x) => structureZh[x] || '') : []),
    ...(Array.isArray(item.goals) ? item.goals : []),
    ...(Array.isArray(item.goals) ? item.goals.map((g) => goalZh[g] || '') : []),
    ...(Array.isArray(item.topics) ? item.topics : []),
    ...(Array.isArray(item.topics) ? item.topics.map((t) => topicZh[t] || '') : []),
    ...(Array.isArray(item.assumptions) ? item.assumptions : []),
  ];
  return [item.id, item.result_scope, item.bsde_role, item.location, item.title, stripForSearch(parts.filter(Boolean).join(' ')), stripForSearch(entry.body)].filter(Boolean).join(' ').toLowerCase();
}

const PLAIN_MATH_WORDS = {
  alpha: 'α', beta: 'β', gamma: 'γ', delta: 'δ', epsilon: 'ε', varepsilon: 'ε', zeta: 'ζ', eta: 'η',
  theta: 'θ', vartheta: 'ϑ', kappa: 'κ', lambda: 'λ', mu: 'μ', nu: 'ν', xi: 'ξ', pi: 'π', rho: 'ρ',
  sigma: 'σ', tau: 'τ', phi: 'φ', varphi: 'φ', chi: 'χ', psi: 'ψ', omega: 'ω',
  Gamma: 'Γ', Delta: 'Δ', Theta: 'Θ', Lambda: 'Λ', Xi: 'Ξ', Pi: 'Π', Sigma: 'Σ', Phi: 'Φ', Psi: 'Ψ', Omega: 'Ω',
  infty: '∞', le: '≤', leq: '≤', ge: '≥', geq: '≥', ne: '≠', neq: '≠', in: '∈', notin: '∉', subset: '⊂', subseteq: '⊆',
  cup: '∪', cap: '∩', times: '×', cdot: '·', pm: '±', to: '→', mapsto: '↦', partial: '∂', nabla: '∇', sum: '∑', int: '∫',
  mathbb: '', mathcal: '', mathrm: '', mathbf: '', text: '', operatorname: '',
};
// Plain text for client-rendered search results (no raw TeX delimiters or commands).
function plainDisplayText(value) {
  return String(value ?? '')
    .replace(/\$\$([\s\S]+?)\$\$/g, ' $1 ')
    .replace(/\$([^$\n]+?)\$/g, ' $1 ')
    .replace(/\\([A-Za-z]+)/g, (_, name) => (name in PLAIN_MATH_WORDS ? PLAIN_MATH_WORDS[name] + ' ' : ' '))
    .replace(/[\\{}]/g, ' ')
    .replace(/[_^]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

const searchIndex = allPublishedViews.map((item) => {
  const entry = publishedById.get(item.id);
  const kindLabel = {
    paper: '论文',
    result: '结果',
    reference: '参考文献',
    technique: '技术',
    application: '应用',
  }[entry.kind];
  const tags = [];
  if (Array.isArray(item.topics)) tags.push(...item.topics.map((t) => topicZh[t] || t));
  if (Array.isArray(item.authors)) tags.push(...item.authors);
  if (item.venue) tags.push(item.venue);
  if (item.location) tags.push(item.location);
  if (item.paperTitle) tags.push(item.paperTitle);
  if (item.resultType) tags.push(resultTypeZh[item.resultType] || item.resultType);
  if (Array.isArray(item.goals)) tags.push(...item.goals.map((g) => goalZh[g] || g));
  if (item.doi) tags.push(item.doi);
  if (item.arxiv) tags.push(item.arxiv);
  if (item.alias) tags.push(item.alias);
  const text = makeSearchText(item, entry);
  const summary = summaryFor(entry);
  return {
    id: item.id,
    kind: entry.kind,
    kindLabel,
    result_scope: item.result_scope, bsde_role: item.bsde_role, topics: item.topics || [],
    aliases: item.aliases || [], resultType: item.resultType, goals: item.goals,
    paper: item.paper, paperTitle: item.paperTitleZh, version: paperMap.get(item.paper)?.version || item.version,
    location: item.location, verification: item.verification || (item.kind === 'result' ? 'unverified' : undefined),
    source_url: item.source_url,
    assumptionsText: plainDisplayText(item.hypotheses?.[0] || item.assumptions?.[0] || item.hypotheses_detail || ''),
    conclusionText: plainDisplayText(item.statement || item.conclusion),
    title: item.title,
    titleText: plainDisplayText(item.title),
    summary,
    summaryText: plainDisplayText(summary),
    href: item.href,
    tags: Array.from(new Set(tags.filter(Boolean))),
    text,
  };
});

const stats = {
  papers: papers.length,
  results: results.length,
  references: references.length,
  techniques: techniques.length,
  applications: applications.length,
  totalPublished: allPublishedViews.length,
  draftsSkipped: skippedDrafts.length,
  linkCount: Object.values(backlinks).reduce((sum, arr) => sum + arr.length, 0),
};

const generated = {
  generatedAt: new Date().toISOString(),
  stats,
  papers,
  results,
  references,
  techniques,
  applications,
  backlinks,
  comparisonRows,
  comparisonByPaper,
  searchIndex,
};

fs.mkdirSync(dataDir, { recursive: true });
fs.writeFileSync(path.join(dataDir, 'generated.json'), `${JSON.stringify(generated, null, 2)}\n`, 'utf8');

const report = {
  ok: true,
  generatedAt: generated.generatedAt,
  stats,
  errors,
  // The public report never identifies draft files or paths.
  warnings: warnings.map(({ message }) => ({ message })),
  // Only the private workspace report may identify unpublished drafts.
  skippedDrafts: skippedDrafts.map(({ kind, reason }) => ({ kind, reason })),
  copiedFiles,
  publishList: publishListMeta,
  publishes: published.map((e) => `${e.collection}/${e.data.id}`),
};
fs.mkdirSync(reportDir, { recursive: true });
const privateReports = path.join(repoRoot, 'workspace', 'reports');
fs.mkdirSync(privateReports, { recursive: true });
fs.writeFileSync(path.join(privateReports, 'sync-report.json'), JSON.stringify({ ...report, warnings, skippedDrafts }, null, 2) + '\n', 'utf8');
fs.writeFileSync(path.join(reportDir, 'sync-report.json'), `${JSON.stringify(report, null, 2)}\n`, 'utf8');

console.log(`Synced ${published.length} published entries (${stats.papers} papers, ${stats.results} results, ${stats.references} references, ${stats.techniques} techniques, ${stats.applications} applications).`);
console.log(`Skipped ${skippedDrafts.length} draft/non-published entr${skippedDrafts.length === 1 ? 'y' : 'ies'}.`);
for (const w of warnings) console.warn(`Warning: ${w.file}: ${w.message}`);
