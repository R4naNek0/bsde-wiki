const rawBase = import.meta.env.BASE_URL || '/';

export function withBase(path: string): string {
  if (!path || /^(?:[a-z][a-z0-9+.-]*:|\/\/|#)/i.test(path)) return path;
  const base = rawBase.endsWith('/') ? rawBase : rawBase + '/';
  return base + path.replace(/^\/+/, '');
}
