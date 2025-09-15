import type { APIRoute } from 'astro';
import { getB2Auth, encodeB2Name } from '../../../server/b2-server';

export const prerender = false;

export const GET: APIRoute = async ({ request }) => {
  const url = new URL(request.url);
  const name = url.searchParams.get('name');
  if (!name) return new Response('Missing name', { status: 400 });
  try {
    const auth = await getB2Auth();
    const bucket = (import.meta as any).env?.B2_BUCKET_NAME || process.env.B2_BUCKET_NAME;
    const downloadUrl = `${auth.downloadUrl}/file/${bucket}/${encodeB2Name(name)}`;
    const resp = await fetch(downloadUrl, { headers: { Authorization: auth.authorizationToken } });
    if (!resp.ok) return new Response('B2 download error', { status: resp.status });
    return new Response(resp.body, {
      headers: {
        'content-type': resp.headers.get('content-type') || 'image/jpeg',
        'cache-control': 'public, max-age=300',
      },
    });
  } catch (e: any) {
    return new Response(e?.message || 'B2 error', { status: 500 });
  }
};
