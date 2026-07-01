import { siteConfig } from './site-config';

export interface LeadPayload {
  nombre: string;
  telefono: string;
  interes: string;
  producto: string;
  mensaje: string;
}

export interface SubmitLeadResult {
  ok: boolean;
  error?: string;
}

export async function submitLead(payload: LeadPayload): Promise<SubmitLeadResult> {
  if (!siteConfig.leadsEndpoint) {
    return { ok: false, error: 'missing_endpoint' };
  }

  try {
    const response = await fetch(siteConfig.leadsEndpoint, {
      method: 'POST',
      // text/plain evita el preflight CORS que Google Apps Script no responde bien;
      // doPost igual lo parsea como JSON desde e.postData.contents.
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      return { ok: false, error: `http_${response.status}` };
    }

    const data = await response.json().catch(() => null);
    if (data && data.result === 'error') {
      return { ok: false, error: data.message ?? 'script_error' };
    }

    return { ok: true };
  } catch (err) {
    return { ok: false, error: err instanceof Error ? err.message : 'network_error' };
  }
}
