// Public-output sanitizer for entries published without page-number locators.
// Private drafts keep their full source notes; only the synced public copies are cleaned.

const SOURCE_FILE_LABELS = new Map([
  ['1D_Nonlinear_BSDE.tex', 'Fan–Hu–Tang（2026）统一理论稿'],
  ['Dual-representation-concave-utilities-revision.md', 'Fan–Hu–Tang（2026）SIFIN 修订稿'],
  ['2504JDE_STY.md', 'Fan–Wang–Yong（2025）JDE 接收稿'],
  ['2611Ferrari.md', 'Ferrari 等（2026）预印本源稿'],
  ['Cash_Subadditivity0126.tex', 'Han–Wang–Wang–Xia（2026）作者源稿'],
  ['Uniqueness-quadratic-general-growth-revision-arXiv.md', 'Wang–Li–Gu–Fan（2024）arXiv 修订稿'],
  ['一类非凸一维二次倒向随机微分方程无界解的唯一性.md', '周迅–张雅琦–范胜君（2026）修订稿'],
]);

// Public-facing paper version notes for entries that are published without page numbers.
const PAPER_VERSION_OVERRIDES = new Map([
  ['fan-hu-tang-2026-unified', 'arXiv:2309.06233v2；期刊版 DOI：10.1111/mafi.70046。'],
  ['fan-hu-tang-2026', '2026 年 9 月 19 日提交 SIFIN 的修订预印本；前序版本为 arXiv:2404.14059v3。'],
  ['fan-wang-yong-2025', 'Elsevier 2025 年 4 月 13 日接收稿；J. Differ. Equ. 437 (2025), Paper No. 113350。'],
  ['ferrari-laeven-rosazza-gianin-zullino-2026-cocycle', '2026 年 11 月 30 日预印本；与姊妹篇所引 arXiv:2611.34192v2 对应。'],
  ['ferrari-laeven-rosazza-gianin-zullino-2026', 'arXiv:2611.35922v1，2026 年 11 月 26 日。'],
  ['han-wang-wang-xia-2026', '作者 LaTeX 源稿；已发表于 Math. Oper. Res. 51(2) (2026)。DOI：10.1287/moor.2022.0312。'],
  ['wang-li-gu-fan-2024', 'arXiv:2401.17560 修订稿。'],
  ['zhou-zhang-fan-2026', '《应用数学学报》修订稿（收稿 2025-05-20，修改稿 2026-01-06）。'],
  ['briand-hu-2006', 'arXiv:math/0504002v1 (2005-04-01)；期刊版 PTRF 136 (2006) 604–618。'],
  ['briand-hu-2008', 'arXiv:math/0703423v1 (2007-03-14)；期刊版 PTRF 141 (2008) 543–567。'],
  ['hu-imkeller-muller-2005', 'arXiv:math/0508448v1 (2005-08-24)；期刊版 The Annals of Applied Probability 15(3) (2005) 1691–1712。'],
]);

// Whole-phrase cleanups for private drafting notes that only make sense with page locators.
const PHRASE_REPLACEMENTS = [
  [/当前解析稿 Fan–Wang–Yong（2025）JDE 接收稿/g, '当前 JDE 接收稿'],
  [/当前解析源文件 Ferrari 等（2026）预印本源稿/g, '当前预印本源稿'],
  [/当前源文件 Fan–Hu–Tang（2026）统一理论稿/g, '当前统一理论稿源文件'],
  [/无[ \t]*PDF[ \t]*页码且/g, ''],
  [/无[ \t]*PDF[ \t]*页码[、，,]?[ \t]*/g, '无 '],
  [/与页码待/g, '待'],
  [/具体页码/g, '出版信息'],
  [/逐页对照/g, '逐条对照'],
  [/逐页对应/g, '条目对应'],
  [/起始页码印为[ \t]*562（实际为 561）。/g, '书目信息有误（实际起始页为 561）。'],
  [/见及书目/g, '见正文与书目'],
  [/，证明。/g, '及其证明。'],
  [/与与/g, '与'],
  [/的编号与是否与/g, '的编号是否与'],
  [/的编号、是否一致/g, '的编号是否一致'],
  ['arXiv 稿的 PDF 页码与期刊版 AAP 15(3) 1691–1712 的页码存在固定偏移（arXiv 第 13 页对应期刊版约第 1703 页）；本页全部按 arXiv PDF 1-based 页码标注。Lemma 11 起点在 PDF p. 13、Lemma 12 在 PDF p. 14，已按原文重核。', 'arXiv 稿与期刊版 AAP 15(3) 1691–1712 的编号可能存在偏移，尚未逐处比对；本页按 arXiv 稿的定理与引理编号定位。'],
];

const H = String.raw`[ \t]`;
const PAGE_RANGE = String.raw`\d+(?:\.\d+)?(?:${H}*[–\-—~,，、]${H}*\d+(?:\.\d+)?)*`;
const END = String.raw`(?=${H}*(?:[）)。；;|]|$))`;

function replaceSourceFiles(text) {
  let s = text.replace(/`?workspace\/sources\/([^`\s，,；;）)]+)`?/g, (_, file) => SOURCE_FILE_LABELS.get(file) || '作者源稿');
  for (const [file, label] of SOURCE_FILE_LABELS) {
    s = s.split('`' + file + '`').join(label);
    s = s.split(file).join(label);
  }
  return s;
}

export function sanitizePublicText(value) {
  if (typeof value !== 'string' || value.length === 0) return value;
  let s = value;

  // Local source paths and filenames are internal to the private workspace.
  s = replaceSourceFiles(s);
  for (const [pattern, replacement] of PHRASE_REPLACEMENTS) s = s.replace(pattern, replacement);

  // URLs should open the paper, not a PDF page anchor.
  s = s.replace(/#page=\d+/g, '');

  // Drop process notes that only exist because page numbers have not been checked.
  s = s.replace(new RegExp(String.raw`（[^（）]*(?:无${H}*(?:PDF${H}*)?页码|页码待[^（）]*|待核[^（）]*页码)[^（）]*）`, 'g'), '');
  s = s.replace(new RegExp(String.raw`[，,；;]?${H}*共${H}*\d+${H}*页`, 'g'), '');
  s = s.replace(new RegExp(String.raw`[。；;]?${H}*文内页码与${H}*PDF${H}*页码一致`, 'g'), '');
  s = s.replace(/[，,]?[ \t]*无[ \t]*(?:期刊[ \t]*)?页码/g, '');

  // Trailing citations: "，原文第 14 页", "，第 30–31 页）", "，PDF p. 9）".
  s = s.replace(new RegExp(String.raw`[，,；;]${H}*(?:原文)?第${H}*${PAGE_RANGE}${H}*页${END}`, 'gm'), '');
  s = s.replace(new RegExp(String.raw`[，,；;]${H}*PDF${H}*p\.?${H}*${PAGE_RANGE}${END}`, 'g'), '');

  // Attributive page references keep a textual anchor instead of a page number.
  s = s.replace(new RegExp(String.raw`原文第${H}*${PAGE_RANGE}${H}*页的`, 'g'), '原文中的');
  s = s.replace(new RegExp(String.raw`第${H}*${PAGE_RANGE}${H}*页的`, 'g'), '原文中的');

  // "原文第 14 页注 3.11" -> "注 3.11"; otherwise keep a plain "原文" anchor.
  s = s.replace(new RegExp(String.raw`原文第${H}*${PAGE_RANGE}${H}*页(?=${H}*(?:注|式|表|图|定理|引理|命题|推论|定义|例|附录|第${H}*[\dA-Z]|Step|Lemma|Theorem|Proposition|Corollary|Definition|Remark|Section|§))`, 'g'), '');
  s = s.replace(new RegExp(String.raw`原文第${H}*${PAGE_RANGE}${H}*页`, 'g'), '原文');

  // Remaining page locators are removed outright (any preceding comma stays as punctuation).
  s = s.replace(new RegExp(String.raw`第${H}*${PAGE_RANGE}${H}*页`, 'g'), '');

  // English page locators ("PDF p. 9", "pp. 11–12", "p. 5").
  s = s.replace(new RegExp(String.raw`[，,；;]?${H}*PDF${H}*p\.?${H}*${PAGE_RANGE}`, 'g'), '');
  s = s.replace(new RegExp(String.raw`(?<![A-Za-z])pp?\.${H}*${PAGE_RANGE}`, 'g'), '');

  // Phrases that only talk about the now-dropped page numbers.
  s = s.replace(/[、，]?[ \t]*PDF[ \t]*页码/g, '');
  s = s.replace(/页码待([^，。；）]*)/g, '待$1');
  s = s.replace(/、页码(?=[、，])/g, '');
  s = s.replace(/页码、/g, '');
  s = s.replace(/、页码与/g, '与');
  s = s.replace(/结果与页码/g, '结果与定位');
  s = s.replace(/[，,]?[ \t]*页码/g, '');

  // Tidy horizontal spacing and empty punctuation left behind by removals.
  s = s.replace(/([\u4e00-\u9fff])[ \t]+([\u4e00-\u9fff])/g, '$1$2');
  s = s.replace(/[ \t]+([，。；：、）])/g, '$1');
  s = s.replace(/([（，；、])[ \t]+/g, '$1');
  s = s.replace(/（[ \t]*）/g, '');
  s = s.replace(/，[ \t]*）/g, '）');
  s = s.replace(/，[ \t]*，/g, '，');
  s = s.replace(/，[ \t]*。/g, '。');
  s = s.replace(/。[ \t]*。/g, '。');
  s = s.replace(/；[ \t]*；/g, '；');
  s = s.replace(/(?<=\S)[ \t]{2,}/g, ' ');
  s = s.replace(/\n{3,}/g, '\n\n');
  // Second pass for fragments that only become adjacent after page tokens are removed.
  s = s.replace(/见及书目/g, '见正文与书目');
  s = s.replace(/，证明。/g, '及其证明。');
  s = s.replace(/的编号与是否与/g, '的编号是否与');
  s = s.replace(/的编号、是否一致/g, '的编号是否一致');
  s = s.replace(/（[ \t]*，/g, '（');
  s = s.replace(/（[ \t]*）/g, '');
  return s;
}

function sanitizeValue(value) {
  if (typeof value === 'string') return sanitizePublicText(value);
  if (Array.isArray(value)) return value.map((item) => sanitizeValue(item));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [key, item] of Object.entries(value)) {
      // Null optional fields are omitted from public frontmatter so Astro schemas accept them.
      if (item === null || item === undefined) continue;
      out[key] = sanitizeValue(item);
    }
    return out;
  }
  return value;
}

export function sanitizePublicEntry(entry) {
  const data = sanitizeValue(entry.data);
  delete data.redact_pages;
  if (data.kind === 'paper' && PAPER_VERSION_OVERRIDES.has(data.id)) {
    data.version = PAPER_VERSION_OVERRIDES.get(data.id);
  }
  return { data, body: sanitizePublicText(entry.body || '') };
}

export const __test__ = { SOURCE_FILE_LABELS, PAPER_VERSION_OVERRIDES };
