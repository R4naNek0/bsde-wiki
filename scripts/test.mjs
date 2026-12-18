import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';
import { scopes, roles } from '../src/lib/taxonomy.mjs';
import { selectShowcase } from '../src/lib/showcase.mjs';
import YAML from 'yaml';

const root = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
const wsRoot = resolve(root, '..');
const dist = join(root, 'dist');
const hasWorkspace = existsSync(join(wsRoot, 'workspace', 'draft'));
const baseEnv = (process.env.BASE_PATH || '/').replace(/\/+$/, '');
const EXPECTED = { papers: 11, results: 91, references: 11, techniques: 8, applications: 7, total: 128, htmlPages: 137 };
function stripBase(pathOnly) {
  if (!baseEnv) return pathOnly;
  if (pathOnly === baseEnv) return '/';
  if (pathOnly.startsWith(baseEnv + '/')) return pathOnly.slice(baseEnv.length);
  return pathOnly;
}
function escapeRegExp(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'); }
let passed = 0;
const failures = [];

function assert(cond, msg) {
  if (cond) {
    passed += 1;
    console.log('PASS  ' + msg);
  } else {
    failures.push(msg);
    console.error('FAIL  ' + msg);
  }
}

function readDist(rel) {
  return readFileSync(join(dist, rel), 'utf8');
}

function walk(dir) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walk(p));
    else out.push(p);
  }
  return out;
}

function decodeHtml(value) {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)))
    .replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(Number(d)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&');
}

function stripTags(html) {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function visibleText(html) {
  return decodeHtml(stripTags(
    html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ')
  ));
}

function readableText(html) {
  return decodeHtml(stripTags(
    html
      .replace(/<script[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style[\s\S]*?<\/style>/gi, ' ')
      .replace(/<annotation[\s\S]*?<\/annotation>/gi, ' ')
      .replace(/<code[\s\S]*?<\/code>/gi, ' ')
  ));
}

function parseAttrs(text) {
  const out = {};
  const re = /([:\w-]+)(?:="([^"]*)")?/g;
  let m;
  while ((m = re.exec(text))) {
    out[m[1]] = m[2] === undefined ? '' : decodeHtml(m[2]);
  }
  return out;
}

function toDataset(attrs) {
  const dataset = {};
  for (const [key, value] of Object.entries(attrs)) {
    if (!key.startsWith('data-')) continue;
    const name = key.slice(5).replace(/-([a-z])/g, (_, c) => c.toUpperCase());
    dataset[name] = value;
  }
  return dataset;
}

function parseMd(path) {
  const raw = readFileSync(path, 'utf8').replace(/^\uFEFF/, '');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) return null;
  return { front: YAML.parse(m[1]), body: m[2] };
}

// ---------- 1. Build outputs and required routes ----------

const htmlFiles = walk(dist).filter((f) => f.endsWith('.html'));
assert(htmlFiles.length === EXPECTED.htmlPages, 'dist 包含 ' + EXPECTED.htmlPages + ' 个 HTML 页面（实际 ' + htmlFiles.length + '）');

const requiredRoutes = [
  'index.html',
  'about/index.html',
  'search/index.html',
  '404.html',
  'papers/index.html',
  'papers/briand-hu-2008/index.html',
  'papers/briand-hu-2006/index.html',
  'papers/hu-imkeller-muller-2005/index.html',
  'results/index.html',
  'results/bh2008-cor6/index.html',
  'results/bh2006-thm2/index.html',
  'results/him2005-thm7/index.html',
  'references/index.html',
  'references/kobylanski-2000/index.html',
  'references/pardoux-peng-1990/index.html',
  'techniques/index.html',
  'techniques/exponential-transform/index.html',
  'applications/index.html',
  'applications/exponential-utility-constrained-trading/index.html',
  'papers/ferrari-laeven-rosazza-gianin-zullino-2026/index.html',
  'results/flrgz2026-cor3-13/index.html',
  'results/fht2026u-thm3-13/index.html',
  'references/bensaid-dumitrescu-matoussi-sabbagh-2026/index.html',
  'techniques/infimal-cocycle-minimax/index.html',
  'applications/bsde-ambiguous-discounting-control/index.html',
];
for (const route of requiredRoutes) {
  assert(existsSync(join(dist, route)), '页面存在：/' + route.replace(/index\.html$/, ''));
}

const generated = JSON.parse(readFileSync(join(root, 'src', 'data', 'generated.json'), 'utf8'));
assert(generated.stats.totalPublished === EXPECTED.total, 'generated.stats.totalPublished = ' + EXPECTED.total);
assert(generated.stats.papers === EXPECTED.papers && generated.stats.results === EXPECTED.results, EXPECTED.papers + ' 篇论文、' + EXPECTED.results + ' 条结果');
assert(generated.stats.references === EXPECTED.references && generated.stats.techniques === EXPECTED.techniques && generated.stats.applications === EXPECTED.applications, EXPECTED.references + ' 文献、' + EXPECTED.techniques + ' 方法、' + EXPECTED.applications + ' 应用');
assert(generated.papers.length === EXPECTED.papers && generated.results.length === EXPECTED.results, 'generated 列表长度正确');

for (const [collection, items] of [
  ['papers', generated.papers],
  ['results', generated.results],
  ['references', generated.references],
  ['techniques', generated.techniques],
  ['applications', generated.applications],
]) {
  for (const item of items) {
    assert(existsSync(join(dist, collection, item.id, 'index.html')), '详情页存在：/' + collection + '/' + item.id + '/');
  }
}

// ---------- 2. Publish boundary ----------

const sentinelPath = join(wsRoot, 'workspace', 'draft', 'results', 'draft-publish-sentinel.md');
let sentinel = null;
const sentinelToken = 'PUBLISH_BOUNDARY_SENTINEL_9F3A2C7E';
if (hasWorkspace) {
  sentinel = parseMd(sentinelPath);
  assert(Boolean(sentinel), 'draft sentinel 草稿存在');
  assert(sentinel && sentinel.front.publish === false, 'sentinel frontmatter publish=false');
  assert(sentinel && (JSON.stringify(sentinel.front) + sentinel.body).includes(sentinelToken), 'sentinel 含唯一标记文本');
} else {
  console.log('SKIP  本地 workspace 不存在，跳过草稿哨兵源文件检查（发布仓库模式）');
}

const publicTextFiles = walk(dist).filter((f) => /\.(html|json|js|css|txt|xml|svg)$/i.test(f));
const leaked = publicTextFiles.filter((f) => {
  const text = readFileSync(f, 'utf8');
  return text.includes('draft-publish-sentinel') || text.includes(sentinelToken);
});
if (hasWorkspace) assert(leaked.length === 0, '发布目录不含 draft sentinel 的 ID 或唯一标记' + (leaked.length ? '：' + leaked.join(', ') : ''));
else assert(leaked.length === 0, '发布目录不含未发布标记');

assert(!JSON.stringify(generated).includes('draft-publish-sentinel'), 'generated.json / searchIndex 不含 sentinel');
assert(!existsSync(join(root, 'content', 'results', 'draft-publish-sentinel.md')), 'site/content/results 不含 sentinel');
assert(!generated.searchIndex.some((x) => x.id === 'draft-publish-sentinel' || x.href.includes('draft-publish-sentinel')), '搜索索引不含 sentinel');

const publishedDirs = ['papers', 'results', 'references', 'techniques', 'applications'];
for (const dir of publishedDirs) {
  for (const file of readdirSync(join(root, 'content', dir)).filter((f) => f.endsWith('.md'))) {
    const data = parseMd(join(root, 'content', dir, file));
    assert(Boolean(data) && data.front.publish === true, 'site/content 仅发布条目（publish=true）：' + dir + '/' + file);
  }
}

// ---------- 3. 内容与数学陈述底线 ----------

const contentFiles = [];
for (const dir of publishedDirs) {
  for (const file of readdirSync(join(root, 'content', dir)).filter((f) => f.endsWith('.md'))) {
    contentFiles.push({ dir, file, data: parseMd(join(root, 'content', dir, file)) });
  }
}
assert(contentFiles.length === EXPECTED.total, 'site/content 共 ' + EXPECTED.total + ' 篇发布源文件');
const pageLeakPattern = /(?:原文)?第\s*\d+(?:[–\-—~,，、]\s*\d+)*\s*页|PDF\s*p\.?\s*\d+|#page=\d+|workspace\/|redact_pages|页码/;
const contentLeaks = walk(join(root, 'content')).filter((f) => f.endsWith('.md') && pageLeakPattern.test(readFileSync(f, 'utf8')));
assert(contentLeaks.length === 0, '公开发布副本不含页码、#page 锚点、内部路径或 redact_pages 标记' + (contentLeaks.length ? '：' + contentLeaks.slice(0, 8).join(', ') : ''));
const metaLeakBlob = readFileSync(join(root, 'src', 'data', 'generated.json'), 'utf8') + readFileSync(join(root, 'reports', 'sync-report.json'), 'utf8');
assert(!pageLeakPattern.test(metaLeakBlob), '公开索引与同步报告不含页码、内部路径或 redact_pages 标记');

const bh2008Results = generated.results.filter((r) => r.paper === 'briand-hu-2008').map((r) => r.id).sort();
assert(JSON.stringify(bh2008Results) === JSON.stringify(['bh2008-cor4', 'bh2008-cor6', 'bh2008-prop1', 'bh2008-prop3', 'bh2008-prop7', 'bh2008-thm5']), 'BH2008 的 6 条结果完整');
const bh2006Results = generated.results.filter((r) => r.paper === 'briand-hu-2006').map((r) => r.id).sort();
assert(JSON.stringify(bh2006Results) === JSON.stringify(['bh2006-prop5', 'bh2006-thm2', 'bh2006-thm7']), 'BH2006 的 3 条结果完整且均存在');
const himResults = generated.results.filter((r) => r.paper === 'hu-imkeller-muller-2005').map((r) => r.id).sort();
assert(JSON.stringify(himResults) === JSON.stringify(['him2005-lemma11', 'him2005-lemma12', 'him2005-thm7']), 'HIM 的 3 条结果完整');
const legacyPaperIds = ['briand-hu-2008', 'briand-hu-2006', 'hu-imkeller-muller-2005'];
assert(generated.results.filter((r) => !legacyPaperIds.includes(r.paper)).length === 79, '新增 8 篇论文共 79 条结果');
for (const paper of generated.papers) {
  const ownIds = generated.results.filter((r) => r.paper === paper.id).map((r) => r.id).sort();
  assert(ownIds.length > 0 && JSON.stringify([...paper.resultIds].sort()) === JSON.stringify(ownIds), '论文页结果列表与结果卡一致：' + paper.id);
}

for (const id of ['bh2006-thm2', 'bh2006-thm7']) {
  const card = generated.results.find((r) => r.id === id);
  assert(card && card.solution && card.solution.uniqueness === 'not_claimed', id + ' 不声称唯一性（solution.uniqueness=not_claimed）');
  assert(card && !(card.goals || []).includes('uniqueness'), id + ' 的 goals 不含 uniqueness');
}

const cor6 = generated.results.find((r) => r.id === 'bh2008-cor6');
assert(Boolean(cor6), 'bh2008-cor6 卡片存在');
const cor6Fields = [cor6.statement, cor6.precise_statement, cor6.conclusion, cor6.summary, ...(cor6.hypotheses || []), ...(cor6.hypotheses_detail || [])].filter(Boolean).join('\n');
assert(cor6Fields.includes('|\\xi|'), 'Cor 6 卡片明确含 |\\xi| 终端条件');
assert(cor6Fields.includes('\\int_0^T') && cor6Fields.includes('\\alpha_s'), 'Cor 6 卡片明确含 ∫_0^T α_s ds');
assert(cor6Fields.includes('任意阶指数矩') || cor6Fields.includes('all orders'), 'Cor 6 卡片明确任意阶指数矩');
assert(cor6 && cor6.goals.includes('uniqueness'), 'Cor 6 goals 含 uniqueness');
assert(cor6 && cor6.dimension_y === 'scalar', 'Cor 6 记录标量维数');

const himThm7 = generated.results.find((r) => r.id === 'him2005-thm7');
const himText = JSON.stringify(himThm7);
assert(himThm7 && himThm7.goals.includes('uniqueness') && himThm7.goals.includes('existence'), 'HIM Thm 7 标注存在性与唯一性');
assert(himText.includes('H^\\infty') || himText.includes('H∞'), 'HIM Thm 7 记录 Y∈H∞ / Z∈H² 解类');
assert(himThm7 && himThm7.structure && himThm7.structure.includes('nonconvex'), 'HIM Thm 7 记录非凸结构');

// KaTeX 渲染检查
const katexPages = [
  'results/bh2008-cor6/index.html',
  'results/bh2008-thm5/index.html',
  'results/bh2006-thm2/index.html',
  'results/him2005-thm7/index.html',
  'papers/briand-hu-2008/index.html',
  'papers/briand-hu-2006/index.html',
  'papers/hu-imkeller-muller-2005/index.html',
  'techniques/exponential-transform/index.html',
  'applications/exponential-utility-constrained-trading/index.html',
];
for (const rel of katexPages) {
  const html = readDist(rel);
  assert(html.includes('class="katex"'), 'KaTeX 已渲染：/' + rel);
  assert(html.includes('annotation encoding="application/x-tex"'), '保留 LaTeX 源码 annotation：/' + rel);
  assert(!html.includes('katex-error'), '无 KaTeX 解析错误：/' + rel);
}
const allHtmlHasKatexError = htmlFiles.filter((f) => readFileSync(f, 'utf8').includes('katex-error'));
assert(allHtmlHasKatexError.length === 0, '全站无 katex-error 渲染错误');

// 页面可读文本抽查（防止正文空白或编码问题）
const cor6Html = readDist('results/bh2008-cor6/index.html');
assert(visibleText(cor6Html).includes('任意阶指数矩'), 'Cor 6 页面可读文本含「任意阶指数矩」');
const bh2006Thm2Text = visibleText(readDist('results/bh2006-thm2/index.html'));
assert(bh2006Thm2Text.includes('存在性') || bh2006Thm2Text.includes('至少存在'), 'BH2006 Thm 2 页面含存在性陈述');
const paper2008Html = readDist('papers/briand-hu-2008/index.html');
for (const id of ['bh2008-prop1', 'bh2008-prop3', 'bh2008-cor4', 'bh2008-thm5', 'bh2008-cor6', 'bh2008-prop7']) {
  assert(paper2008Html.includes('/results/' + id + '/'), 'BH2008 论文页链接到 ' + id);
}

// ---------- 4. 内链与静态资源检查 ----------

const assetFiles = new Set();
let totalLinks = 0;
const brokenLinks = [];
for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  const cleaned = html.replace(/<script[\s\S]*?<\/script>/gi, ' ').replace(/<style[\s\S]*?<\/style>/gi, ' ');
  for (const m of cleaned.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
    const url = m[1];
    if (!url || url.startsWith('#') || /^(https?:|mailto:|tel:|data:|javascript:)/i.test(url)) continue;
    const pathOnly = url.split('#')[0].split('?')[0];
    if (!pathOnly) continue;
    let rel;
    if (pathOnly.startsWith('/')) {
      if (baseEnv && !(pathOnly === baseEnv || pathOnly.startsWith(baseEnv + '/'))) {
        brokenLinks.push(relative(dist, file).replace(/\\/g, '/') + ' -> ' + url + ' (missing base prefix ' + baseEnv + ')');
        continue;
      }
      rel = stripBase(pathOnly).replace(/^\/+/, '');
    } else rel = relative(dist, resolve(dirname(file), pathOnly)).replace(/\\/g, '/');
    if (!rel) rel = 'index.html';
    if (rel.endsWith('/')) rel += 'index.html';
    else if (!/\.[a-z0-9]+$/i.test(rel)) {
      rel = existsSync(join(dist, rel, 'index.html')) ? rel + '/index.html' : rel;
    }
    const target = join(dist, rel);
    totalLinks += 1;
    if (!existsSync(target)) brokenLinks.push(relative(dist, file).replace(/\\/g, '/') + ' -> ' + url + ' (missing ' + rel + ')');
    else if (!rel.endsWith('.html')) assetFiles.add(rel);
  }
}
assert(brokenLinks.length === 0, '全站内链与资源路径无断链（检查 ' + totalLinks + ' 个，资源 ' + assetFiles.size + ' 个）' + (brokenLinks.length ? '：\n  ' + brokenLinks.slice(0, 20).join('\n  ') : ''));

for (const file of htmlFiles) {
  const html = readFileSync(file, 'utf8');
  assert(/<meta[^>]+name="viewport"[^>]+content="width=device-width/i.test(html) || /<meta[^>]+content="width=device-width[^>]+name="viewport"/i.test(html), '包含 viewport meta：' + relative(dist, file).replace(/\\/g, '/'));
}
assert(htmlFiles.every((f) => /charset=["']?utf-8/i.test(readFileSync(f, 'utf8'))), '所有页面声明 UTF-8 编码');

// ---------- 5. 导航、移动端样式与检索页面 ----------

const homeHtml = readDist('index.html');
for (const href of ['/papers/', '/results/', '/references/', '/techniques/', '/applications/', '/search/', '/about/']) {
  assert(homeHtml.includes('href="' + baseEnv + href + '"'), '首页导航含 ' + baseEnv + href);
}
if (baseEnv) assert(homeHtml.includes('href="' + baseEnv + '/favicon.svg"'), '子路径构建下静态资源带 BASE_PATH 前缀：' + baseEnv + '/favicon.svg');
assert(homeHtml.includes('lang="zh-CN"'), '首页 html lang=zh-CN');
assert(visibleText(homeHtml).includes('BSDE'), '首页可读文本含 BSDE');

const cssFiles = walk(dist).filter((f) => f.endsWith('.css'));
const allCss = cssFiles.map((f) => readFileSync(f, 'utf8')).join('\n');
assert(/@media[^{]*(?:max-width:\s*560px|width<=560px)/.test(allCss), '包含 560px 移动端断点');
assert(allCss.includes('filters-advanced'), '包含高级筛选栅格样式 .filters-advanced');
assert(allCss.includes('check-panel') && allCss.includes('preset'), '包含核对面板与快捷查询样式');
assert(allCss.includes('@media print'), '包含打印样式');

const resultsHtml = readDist('results/index.html');
for (const id of ['result-search', 'result-paper', 'result-type', 'result-dimension', 'result-noise', 'result-bounded', 'result-integrability', 'result-driver-z', 'result-driver-y', 'result-structure', 'result-goal', 'result-topic', 'result-verification', 'condition-checks', 'check-list', 'result-empty', 'result-empty-clear', 'result-reset', 'result-count']) {
  assert(resultsHtml.includes('id="' + id + '"'), '结果页含控件 #' + id);
}
assert((resultsHtml.match(/class="result-item"/g) || []).length === EXPECTED.results, '结果页静态渲染 ' + EXPECTED.results + ' 张卡片');

const searchHtml = readDist('search/index.html');
const indexMatch = searchHtml.match(/<script[^>]*id="search-index"[^>]*>([\s\S]*?)<\/script>/);
assert(Boolean(indexMatch), '搜索页嵌入 search-index JSON script');
let searchIndex = [];
if (indexMatch) {
  try {
    searchIndex = JSON.parse(indexMatch[1]);
    assert(true, 'search-index JSON 可解析');
  } catch (err) {
    assert(false, 'search-index JSON 可解析：' + err.message);
  }
}
assert(searchIndex.length === EXPECTED.total, 'search-index 含 ' + EXPECTED.total + ' 条发布条目（实际 ' + searchIndex.length + '）');
assert(new Set(searchIndex.map((x) => x.id)).size === EXPECTED.total, 'search-index ID 无重复');
assert(searchIndex.every((x) => x.title && x.summary && x.href), 'search-index 每条含 title/summary/href');
assert(searchIndex.every((x) => x.titleText && x.summaryText && !/[\\$]/.test(x.titleText + ' ' + x.summaryText)), 'search-index 提供无原始 TeX 的纯文本标题与摘要');
const missingSearchTargets = searchIndex.filter((x) => {
  const path = stripBase(x.href.split('?')[0]);
  const rel = path.replace(/^\/+/, '').replace(/\/$/, '');
  return !existsSync(join(dist, rel, 'index.html'));
});
assert(missingSearchTargets.length === 0, 'search-index 所有 URL 均有对应页面');
assert(searchHtml.includes('id="search-input"') && searchHtml.includes('id="search-results"') && searchHtml.includes('id="search-empty"') && searchHtml.includes('id="search-kinds"'), '搜索页含输入框、类型筛选、结果区与空状态');

// ---------- 6. 结果页筛选脚本行为测试（DOM 模拟） ----------

function makeEl(id, tagName = 'DIV') {
  const listeners = {};
  const classes = new Set();
  return {
    id,
    tagName,
    value: '',
    hidden: false,
    textContent: '',
    innerHTML: '',
    options: [],
    listeners,
    classList: {
      add(name) { classes.add(name); },
      remove(name) { classes.delete(name); },
      contains(name) { return classes.has(name); },
      toggle(name, force) {
        if (force === undefined) {
          if (classes.has(name)) classes.delete(name); else classes.add(name);
        } else if (force) classes.add(name); else classes.delete(name);
        return classes.has(name);
      },
    },
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    querySelector() { return null; },
    getAttribute() { return null; },
  };
}

function createHarness(html, initialSearch = '') {
  const elements = new Map();
  function getEl(id) {
    if (!elements.has(id)) elements.set(id, makeEl(id));
    return elements.get(id);
  }
  for (const sm of html.matchAll(/<select\b([^>]*)>([\s\S]*?)<\/select>/g)) {
    const attrs = parseAttrs(sm[1]);
    if (!attrs.id) continue;
    const el = getEl(attrs.id);
    el.tagName = 'SELECT';
    el.options = Array.from(sm[2].matchAll(/<option\b([^>]*)>([\s\S]*?)<\/option>/g)).map((om) => {
      const oa = parseAttrs(om[1]);
      return { value: oa.value ?? '', textContent: stripTags(om[2]) };
    });
  }
  const items = [];
  for (const m of html.matchAll(/<article\b([^>]*)>([\s\S]*?)<\/article>/g)) {
    const attrs = parseAttrs(m[1]);
    if (!attrs.class || !attrs.class.includes('result-item')) continue;
    const el = makeEl('item-' + items.length, 'ARTICLE');
    el.dataset = toDataset(attrs);
    el._checks = makeEl('item-checks-' + items.length);
    const idm = m[2].match(new RegExp('href="' + escapeRegExp(baseEnv) + '/results/([^"\\/]+)/'));
    el._id = idm ? idm[1] : 'item-' + items.length;
    el.querySelector = (sel) => (sel === '[data-card-checks]' ? el._checks : null);
    items.push(el);
  }
  const presets = [];
  for (const m of html.matchAll(/<button\b([^>]*)>/g)) {
    const attrs = parseAttrs(m[1]);
    if (!attrs['data-preset']) continue;
    const el = makeEl('preset-' + presets.length, 'BUTTON');
    el._preset = attrs['data-preset'];
    el.getAttribute = (name) => (name === 'data-preset' ? el._preset : null);
    presets.push(el);
  }
  const scripts = Array.from(html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)).map((m) => m[1]);
  const script = scripts.find((s) => s.includes('FILTER_IDS'));
  if (!script) throw new Error('结果页未找到筛选脚本');

  let lastUrl = baseEnv + '/results/' + initialSearch;
  const location = { search: initialSearch, pathname: baseEnv + '/results/' };
  const history = {
    replaceState(_state, _title, url) {
      lastUrl = String(url);
      const u = new URL(lastUrl, 'http://localhost');
      location.search = u.search;
    },
  };
  const document = {
    getElementById: getEl,
    querySelectorAll(sel) {
      if (sel.includes('.result-item')) {
        if (sel.includes(':not([hidden])')) return items.filter((i) => !i.hidden);
        return items;
      }
      if (sel.includes('.preset')) return presets;
      return [];
    },
    querySelector(sel) { return document.querySelectorAll(sel)[0] || null; },
    addEventListener() {},
  };
  vm.runInNewContext(script, { document, location, history, URLSearchParams, console });

  function dispatch(el, type) {
    for (const fn of el.listeners[type] || []) fn({ target: el, currentTarget: el, preventDefault() {} });
  }
  function visibleIds() { return items.filter((i) => !i.hidden).map((i) => i._id); }
  return {
    html, items, presets, getEl, dispatch, visibleIds, location,
    getLastUrl: () => lastUrl,
    byId: new Map(items.map((i) => [i._id, i])),
  };
}

const h = createHarness(resultsHtml);
assert(h.items.length === EXPECTED.results, 'DOM 模拟：结果页初始化 ' + EXPECTED.results + ' 张卡片');
assert(h.visibleIds().length === EXPECTED.results, 'DOM 模拟：初始显示全部 ' + EXPECTED.results + ' 条');
assert(h.presets.length === 4, 'DOM 模拟：存在 4 个快捷反查按钮');
const presetNames = h.presets.map((p) => p._preset).sort();
assert(JSON.stringify(presetNames) === JSON.stringify(['clear', 'quadratic-scalar', 'unbounded-unique', 'utility-incomplete']), '快捷按钮名称完整');

const qEl = h.getEl('result-search');
qEl.value = '标量、二次、无界终端值、唯一性';
h.dispatch(qEl, 'input');
let vis = h.visibleIds();
assert(vis.includes('bh2008-cor6'), '查询「标量、二次、无界终端值、唯一性」命中 bh2008-cor6');
assert(!vis.includes('bh2006-thm2'), '查询「唯一性」不错误包含仅存在性/先验估计的 bh2006-thm2');
assert(!vis.includes('him2005-thm7'), '查询「无界终端值」不包含有界终端的 him2005-thm7');
const checkPanel = h.getEl('condition-checks');
const checkList = h.getEl('check-list');
assert(checkPanel.hidden === false, '未限定凸性/指数矩时显示「还需核对」面板');
for (const frag of ['终端指数矩', '凸性或其它结构条件', '维数与噪声', '验证依据']) {
  assert(checkList.innerHTML.includes(frag), '核对面板列出：' + frag);
}

h.dispatch(h.presets.find((p) => p._preset === 'unbounded-unique'), 'click');
vis = h.visibleIds();
assert(vis.includes('bh2008-cor6'), '预设「无界终端 + 唯一性」包含 bh2008-cor6');
assert(vis.length > 0 && vis.every((id) => h.byId.get(id).dataset.bounded === 'unbounded_allowed' && (' ' + (h.byId.get(id).dataset.goals || '') + ' ').includes(' uniqueness ')), '预设「无界终端 + 唯一性」所有可见结果均满足筛选条件');
assert(h.getLastUrl().includes('bounded=unbounded_allowed') && h.getLastUrl().includes('goal=uniqueness'), '预设操作同步 URL 查询参数');
assert(h.getEl('result-count').textContent.includes('显示 ' + vis.length + ' / ' + EXPECTED.results), '结果计数更新为 显示 ' + vis.length + ' / ' + EXPECTED.results);

h.dispatch(h.getEl('result-reset'), 'click');
assert(h.visibleIds().length === EXPECTED.results && qEl.value === '', '重置按钮清空条件并恢复 ' + EXPECTED.results + ' 条');
assert(h.getLastUrl() === baseEnv + '/results/', '重置后 URL 清除查询参数');

qEl.value = '不存在的条件组合xyz';
h.dispatch(qEl, 'input');
assert(h.visibleIds().length === 0, '无匹配查询显示 0 条');
assert(h.getEl('result-empty').classList.contains('is-visible'), '无匹配时显示空状态');
h.dispatch(h.getEl('result-empty-clear'), 'click');
assert(h.visibleIds().length === EXPECTED.results && qEl.value === '', '空状态「清除条件」恢复全部结果');
assert(!h.getEl('result-empty').classList.contains('is-visible'), '清除后隐藏空状态');

h.dispatch(h.presets.find((p) => p._preset === 'utility-incomplete'), 'click');
vis = h.visibleIds();
assert(vis.length === 3 && ['him2005-thm7', 'him2005-lemma11', 'him2005-lemma12'].every((id) => vis.includes(id)), '预设「效用最大化 + 不完全市场」命中 HIM 三条结果');
assert(h.getLastUrl().includes('topic=utility-maximization'), '主题预设同步 URL');

h.dispatch(h.getEl('result-reset'), 'click');
const boundedEl = h.getEl('result-bounded');
assert(boundedEl.disabled, '未选择 BSDE 时禁用终端筛选');
h.getEl('result-scope').value = 'bsde_theory';
h.dispatch(h.getEl('result-scope'), 'change');
boundedEl.value = 'unbounded_allowed';
h.dispatch(boundedEl, 'change');
vis = h.visibleIds();
assert(vis.length > 0 && vis.every((id) => h.byId.get(id).dataset.bounded === 'unbounded_allowed'), '结构筛选与卡片字段一致（bounded=unbounded_allowed）');

const exact = createHarness(resultsHtml, '?scope=bsde_theory&q=' + encodeURIComponent('无界终端唯一性'));
assert(exact.visibleIds().includes('bh2008-cor6') && !exact.visibleIds().includes('flrgz2026-lemma2-6'), '无界终端查询排除只讨论有界解的引理');
const h2 = createHarness(resultsHtml, '?bounded=unbounded_allowed&goal=uniqueness');
const vis2 = h2.visibleIds();
assert(vis2.includes('bh2008-cor6'), '从 URL 初始加载时自动还原筛选条件包含 bh2008-cor6');
assert(vis2.length > 0 && vis2.every((id) => h2.byId.get(id).dataset.bounded === 'unbounded_allowed' && (' ' + (h2.byId.get(id).dataset.goals || '') + ' ').includes(' uniqueness ')), 'URL 初始筛选结果均满足条件');
assert(h2.getEl('result-bounded').value === 'unbounded_allowed' && h2.getEl('result-goal').value === 'uniqueness', 'URL 参数回填至少两个下拉框');

// ---------- 7. 同步脚本：幂等、稳定、发布清单 ----------

const contentDir = join(root, 'content');
function snapshotContent() {
  const out = {};
  for (const file of walk(contentDir).filter((f) => f.endsWith('.md')).sort()) {
    out[relative(contentDir, file).replace(/\\/g, '/')] = createHash('sha256').update(readFileSync(file)).digest('hex');
  }
  return out;
}
if (hasWorkspace) {
  const beforeSync = snapshotContent();
  const syncOut = execFileSync(process.execPath, ['scripts/sync.mjs'], { cwd: root, encoding: 'utf8' });
  assert(syncOut.includes('Synced ' + EXPECTED.total + ' published entries'), 'sync 报告同步 ' + EXPECTED.total + ' 篇发布条目');
  const allowed = YAML.parse(readFileSync(join(wsRoot, 'workspace', 'publish-list.yml'), 'utf8'));
  const excluded = ['papers', 'results', 'references', 'techniques', 'applications'].flatMap((collection) => {
    const dir = join(wsRoot, 'workspace', 'draft', collection);
    return readdirSync(dir).filter((name) => name.endsWith('.md'))
      .map((name) => parseMd(join(dir, name)).front)
      .filter((entry) => entry.publish !== true || !allowed[collection]?.includes(entry.id))
      .map((entry) => entry.id);
  }).sort();
  assert(syncOut.includes('Skipped ' + excluded.length + ' draft/non-published'), 'sync 跳过全部未发布条目');
  const afterSync = snapshotContent();
  assert(JSON.stringify(beforeSync) === JSON.stringify(afterSync), '重复 sync 输出内容稳定（幂等）');
  const report = JSON.parse(readFileSync(join(root, 'reports', 'sync-report.json'), 'utf8'));
  assert(report.errors && report.errors.length === 0, 'sync-report.json 无校验错误');
  const localReport = JSON.parse(readFileSync(join(wsRoot, 'workspace', 'reports', 'sync-report.json'), 'utf8'));
  assert(report.stats?.totalPublished === EXPECTED.total && report.stats.draftsSkipped === excluded.length, '同步报告的跳过数与工作区相符');
  assert(Array.isArray(report.warnings) && report.warnings.every((x) => !x.file && !String(x.message || '').includes('workspace/')), '公开报告警告不记录草稿路径');
  assert(Array.isArray(report.publishes) && report.publishes.length === EXPECTED.total, '公开报告记录 ' + EXPECTED.total + ' 条发布条目');
  assert(JSON.stringify(localReport.skippedDrafts.map((x) => x.id).sort()) === JSON.stringify(excluded), '本地报告逐项匹配未发布条目');
  assert(report.skippedDrafts.every((x) => !x.id && !x.file), '公开报告不记录草稿编号或路径');
  assert(excluded.every((id) => !generated.searchIndex.some((item) => item.id === id)), '所有未发布条目均排除在检索索引外');
  assert(existsSync(sentinelPath), 'sync 后草稿 sentinel 仍保留在工作区');
} else {
  const report = JSON.parse(readFileSync(join(root, 'reports', 'sync-report.json'), 'utf8'));
  assert(report.errors && report.errors.length === 0, 'sync-report.json 无校验错误');
  console.log('SKIP  本地 workspace 不存在，跳过 sync 命令与草稿哨兵幂等检查（发布仓库模式）');
}


// ---------- 8. 本轮修复回归：首页泛化、表格本地化、Tag 换行、公式与导读宽度 ----------

const homeVisible = visibleText(homeHtml);
assert(homeVisible.includes('从研究问题检索论文结论'), '首页突出跨领域知识检索');
for (const word of ['试点', '第一版', '三篇']) {
  assert(!homeVisible.includes(word), '首页不再出现硬编码字样：' + word);
}
assert(homeVisible.includes(generated.stats.papers + ' 篇论文'), '首页论文数量来自数据统计（' + generated.stats.papers + ' 篇）');
assert(homeVisible.includes(generated.stats.results + ' 条结果卡'), '首页结果数量来自数据统计（' + generated.stats.results + ' 条）');
assert(homeVisible.includes('当前有 ' + generated.stats.papers + ' 篇论文和 ' + generated.stats.results + ' 条结果卡'), '首页导语统计与 generated.stats 一致');

assert(generated.comparisonRows.length === EXPECTED.results, '核心结果对比表含 ' + EXPECTED.results + ' 行');
for (const row of generated.comparisonRows) {
  assert(/[\u4e00-\u9fff]/.test(row.paperTitleZh || ''), '对比表行含中文论文标题：' + row.id);
  assert(/[\u4e00-\u9fff]/.test(row.location || ''), '对比表行为中文定位：' + row.id);
  assert(!/(?:原文)?第\s*\d+(?:[–\-—~]\s*\d+)?\s*页|PDF\s*p\.?\s*\d+|#page=\d+/.test(row.location || ''), '对比表行定位不含页码：' + row.id);
  assert(/[\u4e00-\u9fff]/.test(row.title || ''), '对比表行标题中文优先：' + row.id);
}
const config = JSON.parse(readFileSync(join(root, 'src/data/home.json'), 'utf8'));
const selected = selectShowcase(config, generated.results);
assert(selectShowcase([], generated.results).bsde_theory.length === 0, '空精选配置不回退至全库');
for (const id of ['him2005-thm7', 'him2005-lemma12', 'missing-id']) {
  let rejected = false;
  try { selectShowcase([{ section: 'bsde_theory', id, reason: 'test' }], generated.results); }
  catch { rejected = true; }
  assert(rejected, '拒绝错域或缺失精选 ' + id);
}
const byResult = new Map(generated.results.map(r => [r.id, r]));
for (const [id, scope, role] of [
  ['bh2008-cor6', 'bsde_theory', 'central'], ['him2005-thm7', 'financial_economics', 'instantiated'],
  ['him2005-lemma12', 'probability_theory', 'auxiliary'], ['fwy2025-thm3-3', 'bsvie_theory'],
  ['fht2026u-thm4-10', 'analysis_pde', 'instantiated'], ['flrgz2026c-prop4-1', 'stochastic_control', 'instantiated'],
]) {
  const r = byResult.get(id);
  assert(r?.result_scope === scope && (!role || r.bsde_role === role), '分类与角色 ' + id);
}
assert(generated.results.every(r => scopes[r.result_scope] && (!r.bsde_role || roles[r.bsde_role])), '对象和角色枚举合法');
const exported = JSON.parse(readDist('search-index.json'));
assert(exported.length === searchIndex.length && exported.every((r,i) => r.href === searchIndex[i].href && r.id === searchIndex[i].id), '公开静态索引保持链接前缀和 ID');
assert(exported.filter(r => r.kind === 'result').every(r => r.result_scope && r.paper && r.location && r.verification && r.assumptionsText && r.conclusionText && r.version && r.aliases.length && r.topics.length), '结果索引有引用证据与分类');
for (const [id, terms] of [
  ['bh2008-cor6', ['无界终端唯一性','quadratic bsde uniqueness','corollary 6','briand']],
  ['him2005-thm7', ['最优投资策略','optimal portfolio','kobylanski-2000']],
  ['hwwx2026-thm3-1', ['lambdavar','兰姆达风险价值']],
]) assert(terms.every(t => exported.find(x => x.id === id).text.includes(t)), '别名、作者或关系可检索 ' + id);
const combined = createHarness(resultsHtml, '?scope=financial_economics&topic=utility-maximization&goal=existence&bounded=bounded');
assert(combined.visibleIds().join() === 'him2005-thm7' && combined.getEl('result-bounded').disabled && !combined.getLastUrl().includes('bounded='), '跨领域组合筛选移除残留方程条件');
assert(combined.getLastUrl().includes('scope=financial_economics'), '组合链接保留对象');
const tableMatch = homeHtml.match(/<table[\s\S]*?<\/table>/);
assert(Boolean(tableMatch), '首页包含核心结果对比表');
const linkedRows = [...(tableMatch?.[0] || '').matchAll(/\/results\/([^/]+)\//g)].map(m => m[1]);
assert(linkedRows.join() === selected.bsde_theory.map(r => r.id).join(), '首页表格只按配置顺序纳入 BSDE 精选');
const tableText = tableMatch ? visibleText(tableMatch[0]) : '';
for (const id of ['bh2008-cor6', 'bh2006-thm2', 'wlgf2024-thm3-1-i', 'fht2026u-thm2-2']) {
  assert(tableMatch?.[0].includes('/results/' + id + '/'), '首页 BSDE 代表结果表包含精选结果：' + id);
}
for (const id of ['him2005-thm7', 'hwwx2026-thm3-1']) {
  assert(!tableMatch?.[0].includes('/results/' + id + '/'), '金融领域结果不进入 BSDE 代表结果表：' + id);
  assert(homeHtml.includes('/results/' + id + '/'), '跨领域结果在单独区域可访问：' + id);
}
for (const rawKey of ['not_required', 'not_applicable', 'not_claimed', 'citation_only', 'verified_original', 'complete_market', 'incomplete_market', 'utility-maximization', 'general-filtering', 'viscosity-solution', 'process-structure']) {
  assert(!tableText.includes(rawKey), '核心结果表不显示原始英文枚举 key：' + rawKey);
}
for (const zh of ['已核对原文', '未声称', '利普希茨连续（Lipschitz）', '单调（monotone）', '二次增长（quadratic growth）', 'Briand–Hu 2008 推论 6']) {
  assert(tableText.includes(zh), '核心结果表显示中文优先表述：' + zh);
}
assert(tableMatch && tableMatch[0].includes('class="katex"'), '核心结果表数学公式已渲染为 KaTeX');

assert(/\.prose\{[^}]*max-width:none/.test(allCss), '导读/正文宽度已放开（.prose max-width:none）');
assert(/\.badge\{[^}]*white-space:normal/.test(allCss) && /\.badge\{[^}]*overflow-wrap:anywhere/.test(allCss), 'Tag 允许换行且长词可断行（.badge）');
assert(/\.card-top\{[^}]*flex-wrap:wrap/.test(allCss), '卡片头部允许换行（.card-top flex-wrap:wrap）');
assert(/\.comparison-table\{[^}]*line-height:1\.65/.test(allCss), '对比表行高已增大（.comparison-table line-height:1.65）');

for (const collection of ['results', 'papers', 'techniques', 'applications']) {
  for (const item of generated[collection]) {
    const html = readDist(collection + '/' + item.id + '/index.html');
    const text = readableText(html);
    assert(html.includes('class="katex"'), '详情页公式已渲染：/' + collection + '/' + item.id + '/');
    assert(!text.includes('$'), '详情页无外露 $ 数学定界符：/' + collection + '/' + item.id + '/');
    assert(!/([A-Za-z0-9])\*|\\[a-zA-Z]+|[A-Za-z]_[A-Za-z0-9]/.test(text), '详情页无外露原始数学标记：/' + collection + '/' + item.id + '/');
    assert(!/(?:原文)?第\s*\d+(?:[–\-—~]\s*\d+)?\s*页|PDF\s*p\.?\s*\d+|#page=\d+|workspace\/|页码/.test(text), '详情页可读文本不含页码或内部路径：/' + collection + '/' + item.id + '/');
  }
}
assert(!JSON.stringify(generated.applications).includes('\\frac{\\alpha}{1}'), '应用公式笔误已修正（alpha^2/2）');
assert(htmlFiles.every((f) => !readFileSync(f, 'utf8').includes('<noscript')), '全站不再使用含公式的 <noscript> 块');
const badSummaries = htmlFiles.filter((f) => {
  const html = readFileSync(f, 'utf8');
  return [...html.matchAll(/<summary[^>]*>([\s\S]*?)<\/summary>/g)].some((m) => m[1].includes('$') || m[1].includes('\\'));
});
assert(badSummaries.length === 0, '折叠块 summary 不含未解析公式' + (badSummaries.length ? '：' + badSummaries.join(', ') : ''));

if (hasWorkspace) {
  const tplDir = join(wsRoot, 'workspace', 'templates');
  const tplFiles = ['PDF整理模板.md', 'paper.md', 'result.md', 'reference.md', 'technique.md', 'application.md'];
  for (const f of tplFiles) assert(existsSync(join(tplDir, f)), 'PDF 整理模板存在：workspace/templates/' + f);
  const sop = readFileSync(join(tplDir, 'PDF整理模板.md'), 'utf8');
  assert(sop.includes('publish: false') && sop.includes('workspace/draft/'), '模板 SOP 含草稿发布边界与路径约定');
  const skeleton = readFileSync(join(tplDir, 'paper.md'), 'utf8') + readFileSync(join(tplDir, 'result.md'), 'utf8');
  assert(skeleton.includes('publish: false'), '模板骨架默认 publish: false');
} else {
  console.log('SKIP  本地 workspace 不存在，跳过 PDF 整理模板文件检查（发布仓库模式）');
}

console.log('\n========================================');
console.log('PASS: ' + passed + '  FAIL: ' + failures.length);
if (failures.length) {
  console.error('失败项：');
  for (const f of failures) console.error(' - ' + f);
  process.exit(1);
}
console.log('全部验收检查通过。');
