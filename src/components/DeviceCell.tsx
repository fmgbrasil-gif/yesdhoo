import latest from '../../public/download/version.json';
import { parseJson } from '@/lib/util';

const ver = (v: string) => v.split('.').map(Number).reduce((a, n) => a * 1000 + (n || 0), 0);

/** Aparelho da tela (enviado pelo proprio box): modelo, sistema, versao do app e aviso de atualizacao. */
export function DeviceCell({ deviceInfo, paired }: { deviceInfo: string; paired: boolean }) {
  if (!paired) return <span className="text-xs text-ink-400">—</span>;
  const d = parseJson<Record<string, string | number>>(deviceInfo, {});
  if (!d.model && !d.app) return <span className="text-xs text-ink-400">Aguardando o aparelho</span>;
  const app = String(d.app ?? '');
  const appVer = /App Android ([\d.]+)/.exec(app)?.[1];
  const old = appVer && ver(appVer) < ver(latest.versionName);
  return (
    <span className="block text-sm">
      <span className="block font-semibold">{String(d.model ?? '—')}</span>
      <span className="block text-xs text-ink-400">{[d.os, d.resolution].filter(Boolean).join(' · ')}</span>
      <span className="mt-0.5 flex flex-wrap items-center gap-1 text-xs">
        {appVer ? <span className="badge bg-brand-100 text-brand-700">App {appVer}</span> : <span className="badge bg-ink-100 text-ink-600">{app.includes('player web') ? 'Navegador' : app || '—'}</span>}
        {old && <span className="badge bg-amber-100 text-amber-800" title={`Versão nova disponível: ${latest.versionName}. No box: menu do app → Atualizar versão.`}>atualizar p/ {latest.versionName}</span>}
      </span>
    </span>
  );
}
