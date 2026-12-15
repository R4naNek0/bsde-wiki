import katex from 'katex';

function escapeHtml(value: string): string {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function enhancePlain(escaped: string): string {
  return escaped
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br>');
}

const GREEK: Record<string, string> = {
  α: '\\alpha ', β: '\\beta ', γ: '\\gamma ', δ: '\\delta ', ε: '\\varepsilon ',
  ζ: '\\zeta ', η: '\\eta ', θ: '\\theta ', κ: '\\kappa ', λ: '\\lambda ',
  μ: '\\mu ', ν: '\\nu ', ξ: '\\xi ', π: '\\pi ', ρ: '\\rho ',
  σ: '\\sigma ', τ: '\\tau ', υ: '\\upsilon ', φ: '\\varphi ', χ: '\\chi ',
  ψ: '\\psi ', ω: '\\omega ',
  Γ: '\\Gamma ', Δ: '\\Delta ', Θ: '\\Theta ', Λ: '\\Lambda ', Ξ: '\\Xi ',
  Π: '\\Pi ', Σ: '\\Sigma ', Φ: '\\Phi ', Ψ: '\\Psi ', Ω: '\\Omega ',
};

const UNICODE_MATH: Record<string, string> = {
  '∗': '*', '≤': '\\le ', '≥': '\\ge ', '≠': '\\ne ', '≈': '\\approx ', '∼': '\\sim ',
  '∈': '\\in ', '∉': '\\notin ', '⊂': '\\subset ', '⊃': '\\supset ',
  '∞': '\\infty ', '→': '\\to ', '←': '\\leftarrow ', '↦': '\\mapsto ',
  '×': '\\times ', '·': '\\cdot ', '⊗': '\\otimes ', '±': '\\pm ',
  '∫': '\\int ', '∑': '\\sum ', '∏': '\\prod ', '√': '\\sqrt ',
  '∂': '\\partial ', '∇': '\\nabla ', '∀': '\\forall ', '∃': '\\exists ',
  '∩': '\\cap ', '∪': '\\cup ', '−': '-',
};

function normalizeTex(input: string, inline: boolean): string {
  let s = String(input);
  const protectedParts: string[] = [];
  s = s.replace(/\\operatorname\*?\{[^{}]*\}|\\text\{[^{}]*\}/g, (m) => {
    const idx = protectedParts.length;
    protectedParts.push(m);
    return `@@P${idx}@@`;
  });
  s = s.replace(/\^prime\b/g, "'").replace(/\^\{prime\}/g, "'");
  s = s.replace(/([A-Za-z0-9])\*/g, '$1^*');
  s = s.replace(/′/g, "'").replace(/″/g, "''");
  s = s.replace(/([A-Za-z])\u0303/g, '\\tilde{$1}');
  s = s.replace(/²/g, '^2').replace(/³/g, '^3').replace(/¹/g, '^1').replace(/⁰/g, '^0');
  s = s.split('').map((ch) => UNICODE_MATH[ch] ?? ch).join('');
  s = s.split('').map((ch) => GREEK[ch] ?? ch).join('');
  s = s.replace(/(?<![A-Za-z\\])ess\s+sup(?![A-Za-z])/g, '\\operatorname*{ess\\,sup} ');
  s = s.replace(/(?<![A-Za-z\\])(sup|inf|max|min|lim|ln|log|exp|det)(?![A-Za-z])/g, '\\$1 ');
  s = s.replace(/(?<![A-Za-z\\])(dist|sgn)(?![A-Za-z])/g, '\\operatorname{$1} ');
  s = s.replace(/ℙ/g, '\\mathbb P ').replace(/𝔼/g, '\\mathbb E ').replace(/ℝ/g, '\\mathbb R ').replace(/ℱ/g, '\\mathcal F ').replace(/𝒮/g, '\\mathcal S ').replace(/ℰ/g, '\\mathcal E ').replace(/ℳ/g, '\\mathcal M ').replace(/𝒩/g, '\\mathcal N ').replace(/ℂ/g, '\\mathbb C ').replace(/𝒬/g, '\\mathcal Q ').replace(/ℚ/g, '\\mathbb Q ').replace(/ℓ/g, '\\ell ');
  if (inline) s = s.replace(/\\frac(?![a-zA-Z])/g, '\\dfrac');
  s = s.replace(/@@P(\d+)@@/g, (_, idx) => protectedParts[Number(idx)] ?? '');
  return s;
}

function renderTex(rawTex: string, display: boolean): { ok: boolean; html: string } {
  const tex = normalizeTex(rawTex, !display);
  try {
    const html = katex.renderToString(tex, {
      displayMode: display,
      throwOnError: true,
      strict: false,
      trust: false,
    });
    return { ok: true, html };
  } catch {
    return { ok: false, html: '' };
  }
}

const GREEK_RE = /[α-ωΑ-Ω]/;
const START_OPERATORS = new Set('∞∫∑∏√±×÷≤≥≠≈∈∉⊂⊃∩∪∀∃→←↦−⊗∂∇'.split(''));
const SCRIPT_CHARS = '_^′″²³¹⁰⁴⁵⁶⁷⁸⁹';
const KNOWN_FUNCS = ['ess sup', 'sup', 'inf', 'max', 'min', 'lim', 'ln', 'log', 'exp', 'dist', 'sgn', 'det'];
const CJK_RE = /[\u3400-\u9fff\uf900-\ufaff]/;
const STOP_PUNCT = new Set('。，；：、！？（）「」『』《》【】…—–');
const MATH_ATOM_RE = /[A-Za-z0-9α-ωΑ-Ω∞∫∑∏√±×÷·≤≥≠≈∈∉⊂⊃∩∪∀∃→←↦−⊗∂∇′″∗²³¹⁰⁴⁵⁶⁷⁸⁹\u0300-\u036fℙ𝔼ℝℱ𝒮ℰℳ𝒩ℂ𝒬ℚℓ'"|()\[\]{}^_+*/=<>]/;

function isCjkOrStop(ch: string): boolean {
  return !ch || CJK_RE.test(ch) || STOP_PUNCT.has(ch) || ch === '\n' || ch === '\r';
}

function skipSpaces(text: string, idx: number): number {
  let j = idx;
  while (j < text.length && (text[j] === ' ' || text[j] === '\t')) j += 1;
  return j;
}

function isProtected(idx: number, ranges: Array<[number, number]>): boolean {
  return ranges.some(([a, b]) => idx >= a && idx < b);
}

function isStrongStart(text: string, i: number): boolean {
  const ch = text[i];
  if (!ch) return false;
  if (ch === '\\') return /[A-Za-z]/.test(text[i + 1] || '');
  if (GREEK_RE.test(ch)) return true;
  if (START_OPERATORS.has(ch)) return true;
  if (ch === '|') {
    const seg = text.slice(i + 1, i + 42);
    const close = seg.indexOf('|');
    if (close <= 0) return false;
    const inner = seg.slice(0, close);
    return /[A-Za-z0-9α-ωΑ-Ω_^]/.test(inner) && /[A-Za-zα-ωΑ-Ω_^]/.test(inner);
  }
  if (ch === '(') {
    let depth = 0;
    for (let j = i; j < Math.min(text.length, i + 70); j += 1) {
      if (text[j] === '(') depth += 1;
      else if (text[j] === ')') {
        depth -= 1;
        if (depth === 0) return /[\^_≤≥=<>+*\/\-|]/.test(text[j + 1] || '');
      }
      if (isCjkOrStop(text[j]) && j > i) break;
    }
    return false;
  }
  if (/[A-Za-z0-9)\]}]/.test(ch)) {
    if (/[A-Za-z0-9]/.test(ch) && i > 0 && /[A-Za-z0-9]/.test(text[i - 1])) return false;
    const next = text[i + 1] || '';
    if (SCRIPT_CHARS.includes(next)) return true;
    if (/[\u0300-\u036f]/.test(next)) return true;
    if (/[0-9]/.test(ch) && /[≤≥<>∈=+\-*/^_\\]/.test(next)) return true;
    if (/[A-Za-z]/.test(ch)) {
      let j = i;
      while (j < text.length && /[A-Za-z]/.test(text[j])) j += 1;
      const word = text.slice(i, j);
      const after = text[j] || '';
      if (KNOWN_FUNCS.includes(word)) {
        if (/[_^(²³]/.test(after)) return true;
        if (after === ' ' || after === '\t') {
          const k = skipSpaces(text, j);
          if (k < text.length && (GREEK_RE.test(text[k]) || /[0-9\\]/.test(text[k]) || isStrongStart(text, k))) return true;
        }
        return false;
      }
      if (word.length === 1) {
        if (/[≤≥<>∈⊂→=:+\-*]/.test(next)) return true;
        if ((next === '[' || next === '(') && /[EPQFSM]/.test(word)) {
          const inner = text.slice(j + 1, j + 16);
          if (/[A-Za-z0-9α-ωΑ-Ω(\\]/.test(inner)) return true;
        }
        if (next === '(') {
          const seg = text.slice(i, i + 60);
          const m = seg.match(/^([A-Za-z])\(([^)]*)\)/);
          if (m && /^[A-Za-z0-9α-ωΑ-Ω_^,|+\-*/=<>≤≥\\\s.]{1,30}$/.test(m[2])) {
            if (/[,=<>≤≥+\-|^_\\]/.test(m[2]) || m[2].length <= 8) return true;
          }
        }
      }
    }
  }
  return false;
}

function canContinueSpace(text: string, j: number): number {
  const k = skipSpaces(text, j);
  if (k >= text.length) return -1;
  const next = text[k];
  if (isCjkOrStop(next) || next === '`' || next === '$') return -1;
  const wordMatch = text.slice(k).match(/^[A-Za-z]+/);
  if (wordMatch) {
    const word = wordMatch[0];
    const afterWord = text[k + word.length] || '';
    if (KNOWN_FUNCS.includes(word)) return k;
    if (word.length === 1) return k;
    if (/^d[A-Za-z]$/.test(word)) return k;
    if (/[_^(\/=<>\],)]/.test(afterWord)) return k;
    return -1;
  }
  if (MATH_ATOM_RE.test(next) || next === '\\') return k;
  return -1;
}

function extendMath(text: string, start: number, protectedRanges: Array<[number, number]>): number {
  let j = start;
  let round = 0;
  let square = 0;
  let curly = 0;
  while (j < text.length) {
    const ch = text[j];
    if (j > start && isProtected(j, protectedRanges)) break;
    if (ch === '`' || ch === '$') break;
    if (isCjkOrStop(ch)) break;
    if (ch === ' ' || ch === '\t') {
      const k = canContinueSpace(text, j);
      if (k < 0) break;
      j = k;
      continue;
    }
    if (ch === '(') { round += 1; j += 1; continue; }
    if (ch === ')') {
      if (round <= 0) break;
      round -= 1; j += 1; continue;
    }
    if (ch === '[') { square += 1; j += 1; continue; }
    if (ch === ']') {
      if (square <= 0) break;
      square -= 1; j += 1; continue;
    }
    if (ch === '{') { curly += 1; j += 1; continue; }
    if (ch === '}') {
      if (curly <= 0) break;
      curly -= 1; j += 1; continue;
    }
    if (ch === ',') {
      const next = text[j + 1] || '';
      if (round + square + curly > 0 || /[0-9A-Za-zα-ωΑ-Ω\\]/.test(next)) { j += 1; continue; }
      break;
    }
    if (ch === ':') {
      const prev = text[j - 1] || '';
      const next = text[j + 1] || '';
      if (round + square + curly > 0 || (/[A-Za-zα-ωΑ-Ω]/.test(prev) && /[A-Za-z0-9α-ωΑ-Ω_^\\]/.test(next))) { j += 1; continue; }
      break;
    }
    if (ch === ';') {
      if (round + square + curly > 0) { j += 1; continue; }
      break;
    }
    if (ch === '.') {
      const prev = text[j - 1] || '';
      const next = text[j + 1] || '';
      if (/[0-9]/.test(prev) && /[0-9]/.test(next)) { j += 1; continue; }
      break;
    }
    if (ch === '*') {
      const prev = text[j - 1] || '';
      if (prev === '^' || prev === '_' || prev === '{' || /[A-Za-z0-9]/.test(prev)) { j += 1; continue; }
      break;
    }
    if (ch === '\\') {
      const m = text.slice(j).match(/^\\[A-Za-z]+/);
      if (m) { j += m[0].length; continue; }
      break;
    }
    if (MATH_ATOM_RE.test(ch) || ch === '-' || ch === '+') { j += 1; continue; }
    break;
  }
  while (j > start && /[ \t.,;:]/.test(text[j - 1])) j -= 1;
  return j;
}

function renderPlainWithAutoMath(text: string): string {
  const protectedRanges: Array<[number, number]> = [];
  const codeRe = /`[^`]+`/g;
  let m: RegExpExecArray | null;
  while ((m = codeRe.exec(text)) !== null) protectedRanges.push([m.index, m.index + m[0].length]);
  const pieces: string[] = [];
  let out = '';
  let i = 0;
  while (i < text.length) {
    const codeRange = protectedRanges.find(([a, b]) => i >= a && i < b);
    if (codeRange) {
      out += text.slice(i, codeRange[1]);
      i = codeRange[1];
      continue;
    }
    if (text[i] === '`') {
      const close = text.indexOf('`', i + 1);
      if (close > i) { out += text.slice(i, close + 1); i = close + 1; continue; }
    }
    if (isStrongStart(text, i)) {
      const end = extendMath(text, i, protectedRanges);
      if (end > i) {
        const raw = text.slice(i, end).trim();
        const rendered = renderTex(raw, false);
        if (rendered.ok && raw.length > 0) {
          const token = `\uE000${pieces.length}\uE001`;
          pieces.push(rendered.html);
          out += token;
          i = end;
          continue;
        }
      }
    }
    out += text[i];
    i += 1;
  }
  let html = enhancePlain(escapeHtml(out));
  html = html.replace(/\uE000(\d+)\uE001/g, (_, idx) => pieces[Number(idx)] ?? '');
  return html;
}

function renderTextWithMath(text: string): string {
  const regex = /\$\$([\s\S]+?)\$\$|\$([^$\n]+?)\$/g;
  let out = '';
  let last = 0;
  let match: RegExpExecArray | null;
  while ((match = regex.exec(text)) !== null) {
    if (match.index > last) out += renderPlainWithAutoMath(text.slice(last, match.index));
    const display = match[1] !== undefined;
    const tex = display ? match[1] : match[2];
    const rendered = renderTex(tex, display);
    out += rendered.ok ? rendered.html : enhancePlain(escapeHtml(match[0]));
    last = match.index + match[0].length;
  }
  if (last < text.length) out += renderPlainWithAutoMath(text.slice(last));
  return out;
}

export function renderMathText(input: string | null | undefined): string {
  if (!input) return '';
  return renderTextWithMath(String(input));
}

export function plainMathText(input: string | null | undefined): string {
  if (!input) return '';
  return String(input)
    .replace(/\$\$([\s\S]+?)\$\$/g, ' $1 ')
    .replace(/\$([^$\n]+?)\$/g, ' $1 ')
    .replace(/\\[a-zA-Z]+/g, ' ')
    .replace(/[{}]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function joinLabels(values: unknown, joiner = '、'): string {
  if (!values) return '';
  if (Array.isArray(values)) return values.filter(Boolean).join(joiner);
  return String(values);
}
