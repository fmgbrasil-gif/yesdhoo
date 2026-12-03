'use server';

import { revalidatePath } from 'next/cache';
import { requireAdmin } from '@/lib/auth';
import { db } from '@/lib/db';
import { bankLinks } from '@/lib/bank-links';
import type { ActionResult } from '@/components/ui';

const save = async (tenantId: string, list: { name: string; url: string }[]) => {
  await db.tenant.update({ where: { id: tenantId }, data: { bankLinks: JSON.stringify(list) } });
  revalidatePath('/bancos');
};

/** Inclui ou edita um atalho de banco (so endereco https). */
export async function saveBankLink(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const user = await requireAdmin();
  const name = String(fd.get('name') ?? '').trim().slice(0, 60);
  const url = String(fd.get('url') ?? '').trim();
  if (!name) return { error: 'Informe o nome do banco.' };
  try { if (new URL(url).protocol !== 'https:') throw new Error(); } catch { return { error: 'Informe o endereço completo, começando com https://' }; }
  const list = bankLinks(user.tenant.bankLinks);
  const i = Number(fd.get('index'));
  if (Number.isInteger(i) && i >= 0 && i < list.length) list[i] = { name, url }; else list.push({ name, url });
  await save(user.tenantId, list);
  return { ok: true, message: 'Banco salvo.' };
}

export async function deleteBankLink(_: ActionResult, fd: FormData): Promise<ActionResult> {
  const user = await requireAdmin();
  const list = bankLinks(user.tenant.bankLinks);
  list.splice(Number(fd.get('index')), 1);
  await save(user.tenantId, list);
  return { ok: true };
}
