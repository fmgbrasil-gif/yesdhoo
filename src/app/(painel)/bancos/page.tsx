import { ExternalLink, Landmark, Pencil, Plus, Trash2 } from 'lucide-react';
import { requireAdmin } from '@/lib/auth';
import { bankLinks } from '@/lib/bank-links';
import { PageHeader } from '@/components/basic';
import { ActionForm, Confirm, Field, Modal } from '@/components/ui';
import { deleteBankLink, saveBankLink } from './actions';

function Fields({ i, b }: { i?: number; b?: { name: string; url: string } }) {
  return (
    <>
      {i !== undefined && <input type="hidden" name="index" value={i} />}
      <Field label="Nome do banco"><input name="name" required defaultValue={b?.name} className="input" placeholder="Ex.: Cora" /></Field>
      <Field label="Endereço de acesso" hint="O link da página de login ou do painel do banco."><input name="url" required type="url" defaultValue={b?.url} className="input" placeholder="https://..." /></Field>
    </>
  );
}

/** Atalhos para os sites dos bancos da empresa (abrem em nova aba). */
export default async function BancosPage() {
  const user = await requireAdmin();
  const list = bankLinks(user.tenant.bankLinks);
  return (
    <>
      <PageHeader title="Bancos" crumbs={[{ label: 'Gestão' }, { label: 'Bancos' }]}>
        <Modal trigger={<><Plus size={16} /> Incluir banco</>} title="Incluir banco"><ActionForm action={saveBankLink}><Fields /></ActionForm></Modal>
      </PageHeader>
      <p className="mb-4 max-w-2xl text-sm text-ink-500">Acesso rápido ao internet banking. O banco abre numa nova aba, com o login do próprio banco: o sistema não guarda senhas.</p>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {list.map((b, i) => (
          <div key={i} className="card flex flex-col gap-4 p-5">
            <div className="flex items-start gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700 dark:bg-ink-900 dark:text-brand-300"><Landmark size={22} /></span>
              <div className="min-w-0 flex-1"><p className="text-lg font-bold">{b.name}</p><p className="truncate text-xs text-ink-400">{new URL(b.url).host}</p></div>
              <Modal trigger={<Pencil size={15} />} triggerClass="btn-icon" titleAttr="Editar" title={`Editar ${b.name}`}><ActionForm action={saveBankLink}><Fields i={i} b={b} /></ActionForm></Modal>
              <Confirm trigger={<Trash2 size={15} />} triggerClass="btn-icon !text-red-600" titleAttr="Remover" title={`Remover ${b.name}?`} text="Remove só o atalho desta página." action={deleteBankLink} fields={{ index: String(i) }} confirmLabel="Remover" />
            </div>
            <a href={b.url} target="_blank" rel="noopener noreferrer" className="btn-primary justify-center"><ExternalLink size={16} /> Acessar {b.name}</a>
          </div>
        ))}
        {list.length === 0 && <p className="text-sm text-ink-400">Nenhum banco. Clique em Incluir banco.</p>}
      </div>
    </>
  );
}
