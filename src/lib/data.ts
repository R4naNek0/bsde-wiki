import generatedJson from '../data/generated.json';
import { withBase } from './url';

function mapHref<T extends { href?: string }>(item: T): T {
  return item.href ? { ...item, href: withBase(item.href) } : item;
}

const raw = generatedJson as any;
export const generated = {
  ...raw,
  papers: raw.papers.map(mapHref),
  results: raw.results.map(mapHref),
  references: raw.references.map(mapHref),
  techniques: raw.techniques.map(mapHref),
  applications: raw.applications.map(mapHref),
  backlinks: Object.fromEntries(
    Object.entries(raw.backlinks).map(([k, list]) => [
      k,
      (list as any[]).map((b) => ({ ...b, fromHref: withBase(b.fromHref) })),
    ]),
  ),
  comparisonRows: raw.comparisonRows.map(mapHref),
  comparisonByPaper: Object.fromEntries(
    Object.entries(raw.comparisonByPaper).map(([k, list]) => [k, (list as any[]).map(mapHref)]),
  ),
  searchIndex: raw.searchIndex.map(mapHref),
};

export interface EntryRef {
  id: string;
  kind: string;
  kindLabel: string;
  title: string;
  href: string;
}

const kindLabels: Record<string, string> = {
  paper: '论文',
  result: '结果',
  reference: '参考文献',
  technique: '技术',
  application: '应用',
};

const byId: Record<string, EntryRef> = {};
const groups: Array<[string, Array<{ id: string; title: string; href: string }>]> = [
  ['paper', generated.papers],
  ['result', generated.results],
  ['reference', generated.references],
  ['technique', generated.techniques],
  ['application', generated.applications],
];

for (const [kind, list] of groups) {
  for (const item of list) {
    byId[item.id] = {
      id: item.id,
      kind,
      kindLabel: kindLabels[kind] || kind,
      title: (item as any).titleZh || item.title,
      href: item.href,
    };
  }
}

export function resolveRef(id: string | null | undefined): EntryRef | undefined {
  if (!id) return undefined;
  return byId[id];
}

export function refHref(id: string | null | undefined): string | undefined {
  return resolveRef(id)?.href;
}

export function refTitle(id: string | null | undefined): string {
  return resolveRef(id)?.title ?? id ?? '';
}

export const allEntries = Object.values(byId);