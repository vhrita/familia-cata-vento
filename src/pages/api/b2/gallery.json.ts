import type { APIRoute } from 'astro';
import { getB2Auth, listB2Files } from '../../../server/b2-server';

export const prerender = false;

export const GET: APIRoute = async () => {
  try {
    const auth = await getB2Auth();
    const files = await listB2Files(auth);
    const images = files.map((name) => `/api/b2/file?name=${encodeURIComponent(name)}`);
    return new Response(JSON.stringify({ images, names: files }), {
      headers: { 'content-type': 'application/json', 'cache-control': 'no-store' },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e?.message || 'B2 error', hint: 'Check .env B2_* variables and bucket permissions.' }), { status: 500, headers: { 'content-type': 'application/json' } });
  }
};
