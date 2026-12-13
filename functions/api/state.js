// Cloudflare Pages Function: /api/state
// Speichert den Lernstand von Fundament in D1 (Binding-Name: DB).
// Zugriff nur hinter Cloudflare Access: Das signierte Access-Token (JWT) wird geprüft.
// ALLOW_NO_AUTH = "1" schaltet die Prüfung ab – nur für lokale Tests, niemals in Produktion.

const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' }
  });

async function ensureSchema(db) {
  await db.batch([
    db.prepare(
      'CREATE TABLE IF NOT EXISTS state (user TEXT PRIMARY KEY, data TEXT NOT NULL, updated_at INTEGER NOT NULL, saved_at INTEGER NOT NULL)'
    ),
    db.prepare(
      'CREATE TABLE IF NOT EXISTS history (id INTEGER PRIMARY KEY AUTOINCREMENT, user TEXT NOT NULL, data TEXT NOT NULL, updated_at INTEGER NOT NULL, saved_at INTEGER NOT NULL)'
    )
  ]);
}

// JWT von Cloudflare Access prüfen (empfohlen). Benötigt die Umgebungsvariablen
// ACCESS_TEAM (z. B. "meinteam" für meinteam.cloudflareaccess.com) und ACCESS_AUD (Application Audience Tag).
let certCache = { at: 0, keys: null };
function b64urlToBytes(s) {
  s = s.replace(/-/g, '+').replace(/_/g, '/');
  while (s.length % 4) s += '=';
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}
async function accessKeys(team) {
  if (certCache.keys && Date.now() - certCache.at < 3600000) return certCache.keys;
  const res = await fetch('https://' + team + '.cloudflareaccess.com/cdn-cgi/access/certs');
  if (!res.ok) throw new Error('Access-Zertifikate nicht abrufbar');
  const data = await res.json();
  certCache = { at: Date.now(), keys: data.keys || [] };
  return certCache.keys;
}
async function verifyAccessJwt(token, env) {
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const header = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[0])));
  const payload = JSON.parse(new TextDecoder().decode(b64urlToBytes(parts[1])));
  const keys = await accessKeys(env.ACCESS_TEAM);
  const jwk = keys.find((k) => k.kid === header.kid);
  if (!jwk) return null;
  const key = await crypto.subtle.importKey('jwk', jwk, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);
  const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, b64urlToBytes(parts[2]), new TextEncoder().encode(parts[0] + '.' + parts[1]));
  if (!ok) return null;
  const now = Math.floor(Date.now() / 1000);
  if (payload.exp && payload.exp < now) return null;
  const aud = Array.isArray(payload.aud) ? payload.aud : [payload.aud];
  if (aud.indexOf(env.ACCESS_AUD) < 0) return null;
  if (payload.iss && payload.iss !== 'https://' + env.ACCESS_TEAM + '.cloudflareaccess.com') return null;
  return payload.email ? String(payload.email).toLowerCase() : null;
}

async function userOf(request, env) {
  if (env.ALLOW_NO_AUTH === '1') return 'lokal-test';
  if (env.ACCESS_TEAM && env.ACCESS_AUD) {
    const token = request.headers.get('Cf-Access-Jwt-Assertion');
    if (!token) return null;
    try { return await verifyAccessJwt(token, env); } catch (e) { return null; }
  }
  // Rückfall ohne JWT-Prüfung (nur solange ACCESS_TEAM/ACCESS_AUD noch nicht gesetzt sind)
  const email = request.headers.get('Cf-Access-Authenticated-User-Email');
  return email ? email.toLowerCase() : null;
}

export async function onRequest(context) {
  const { request, env } = context;
  if (!env.DB) return json({ error: 'Datenbank nicht verbunden (D1-Binding "DB" fehlt).' }, 500);
  const user = await userOf(request, env);
  if (!user) return json({ error: 'Nicht angemeldet. Cloudflare Access ist nicht aktiv.' }, 401);

  try {
    await ensureSchema(env.DB);

    if (request.method === 'GET') {
      const row = await env.DB.prepare('SELECT data, updated_at, saved_at FROM state WHERE user = ?').bind(user).first();
      if (!row) return json({ state: null, updatedAt: 0, user });
      return json({ state: JSON.parse(row.data), updatedAt: row.updated_at, savedAt: row.saved_at, user });
    }

    if (request.method === 'PUT' || request.method === 'POST') {
      const text = await request.text();
      if (text.length > 900000) return json({ error: 'Datenmenge zu groß.' }, 413);
      let body;
      try { body = JSON.parse(text); } catch (e) { return json({ error: 'Ungültiges JSON.' }, 400); }
      const incoming = body && body.state;
      const updatedAt = Number(body && body.updatedAt) || 0;
      if (!incoming || typeof incoming !== 'object' || !updatedAt) return json({ error: 'Stand fehlt.' }, 400);

      const row = await env.DB.prepare('SELECT data, updated_at FROM state WHERE user = ?').bind(user).first();
      if (row && row.updated_at > updatedAt) {
        // Cloud ist neuer: nichts überschreiben, neueren Stand zurückgeben
        return json({ state: JSON.parse(row.data), updatedAt: row.updated_at, conflict: true }, 409);
      }
      const now = Date.now();
      const stmts = [
        env.DB.prepare(
          'INSERT INTO state (user, data, updated_at, saved_at) VALUES (?, ?, ?, ?) ' +
          'ON CONFLICT(user) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at, saved_at = excluded.saved_at'
        ).bind(user, JSON.stringify(incoming), updatedAt, now)
      ];
      // Verlauf: höchstens eine Sicherung pro 30 Minuten, die letzten 60 bleiben
      const last = await env.DB.prepare('SELECT saved_at FROM history WHERE user = ? ORDER BY id DESC LIMIT 1').bind(user).first();
      if (!last || now - last.saved_at > 30 * 60 * 1000) {
        stmts.push(env.DB.prepare('INSERT INTO history (user, data, updated_at, saved_at) VALUES (?, ?, ?, ?)').bind(user, JSON.stringify(incoming), updatedAt, now));
        stmts.push(env.DB.prepare('DELETE FROM history WHERE user = ? AND id NOT IN (SELECT id FROM history WHERE user = ? ORDER BY id DESC LIMIT 60)').bind(user, user));
      }
      await env.DB.batch(stmts);
      return json({ ok: true, updatedAt, savedAt: now });
    }

    return json({ error: 'Methode nicht erlaubt.' }, 405);
  } catch (e) {
    return json({ error: 'Serverfehler: ' + (e && e.message ? e.message : String(e)) }, 500);
  }
}
