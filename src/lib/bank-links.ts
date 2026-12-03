/** Atalhos da aba Bancos. Sem nada salvo ainda, comeca com o Cora. */
export const DEFAULT_BANK_LINKS = [{ name: 'Cora', url: 'https://app.cora.com.br/?redirectLink=/dashboard' }];

export function bankLinks(raw: string | null | undefined): { name: string; url: string }[] {
  if (raw == null) return [...DEFAULT_BANK_LINKS];
  try { const v = JSON.parse(raw); return Array.isArray(v) ? v.filter((x) => x && typeof x.name === 'string' && typeof x.url === 'string') : []; } catch { return []; }
}
