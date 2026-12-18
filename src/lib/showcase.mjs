export function selectShowcase(config, results) {
  const sections = { bsde_theory: [], financial_economics: [] };
  const seen = new Set();
  for (const { section, id, reason } of config) {
    const result = results.find(r => r.id === id);
    if (!Object.hasOwn(sections, section) || result?.result_scope !== section ||
        seen.has(id) || typeof reason !== 'string' || !reason.trim()) {
      throw new Error('Invalid home selection: ' + id);
    }
    seen.add(id);
    sections[section].push({ ...result, reason });
  }
  return sections;
}
