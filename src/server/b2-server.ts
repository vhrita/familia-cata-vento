
export type B2Auth = {
  apiUrl: string;
  authorizationToken: string;
  downloadUrl: string;
};

let cached: { auth: B2Auth; ts: number } | null = null;

const envGet = (k: string): string | undefined => (import.meta as any).env?.[k] ?? process.env[k];

export async function getB2Auth(): Promise<B2Auth> {
  if (!envGet('B2_KEY_ID') || !envGet('B2_APP_KEY')) {
    throw new Error('Missing B2_KEY_ID/B2_APP_KEY in environment');
  }
  const now = Date.now();
  if (cached && now - cached.ts < 1000 * 60 * 30) return cached.auth; // 30 min cache

  const creds = Buffer.from(`${envGet('B2_KEY_ID')}:${envGet('B2_APP_KEY')}`).toString('base64');
  const res = await fetch('https://api.backblazeb2.com/b2api/v2/b2_authorize_account', {
    headers: { Authorization: `Basic ${creds}` },
  });
  if (!res.ok) throw new Error('Failed to authorize B2');
  const data = (await res.json()) as any;
  const auth: B2Auth = {
    apiUrl: data.apiUrl,
    authorizationToken: data.authorizationToken,
    downloadUrl: data.downloadUrl,
  };
  cached = { auth, ts: now };
  return auth;
}

export function encodeB2Name(name: string): string {
  return encodeURIComponent(name).replace(/%20/g, '+').replace(/%28/g, '(').replace(/%29/g, ')');
}

export async function listB2Files(auth: B2Auth): Promise<string[]> {
  const body = {
    bucketId: envGet('B2_BUCKET_ID'),
    maxFileCount: 1000,
    prefix: envGet('B2_PREFIX') || undefined,
  };
  const res = await fetch(`${auth.apiUrl}/b2api/v2/b2_list_file_names`, {
    method: 'POST',
    headers: { Authorization: auth.authorizationToken, 'content-type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error('Failed to list B2 files');
  const data = (await res.json()) as any;
  const files: string[] = (data.files || []).map((f: any) => f.fileName);
  // keep only images (jpeg/jpg/png/webp)
  return files.filter((n) => /\.(jpe?g|png|webp)$/i.test(n));
}
