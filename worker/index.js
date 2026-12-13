// Fundament – Cloudflare Worker: /api/* über die Function, alles andere als statische Dateien.
import { onRequest } from './api.js';

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    if (url.pathname === '/api/state') return onRequest({ request, env, ctx });
    if (url.pathname.startsWith('/api/')) {
      return new Response(JSON.stringify({ error: 'Nicht gefunden.' }), { status: 404, headers: { 'content-type': 'application/json' } });
    }
    return env.ASSETS.fetch(request);
  }
};
