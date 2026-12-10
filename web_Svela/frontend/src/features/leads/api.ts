import { getAccessToken, getApiUrl } from '@/lib/api-client';

export async function exportLeadsCsv(): Promise<void> {
  const token = getAccessToken();
  const res = await fetch(`${getApiUrl()}/admin/leads/export`, {
    headers: token ? { authorization: `Bearer ${token}` } : {},
  });
  const csv = await res.text();
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'leads.csv';
  link.click();
}
