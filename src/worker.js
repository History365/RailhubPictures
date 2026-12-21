import { verifyToken, createClerkClient } from '@clerk/backend';

const json = (d, status = 200) => Response.json(d, { status });
const TYPES = { 'image/jpeg': ['jpg', [0xff, 0xd8, 0xff]], 'image/png': ['png', [0x89, 0x50, 0x4e, 0x47]] };

async function api(request, env, url) {
  const path = url.pathname.slice(5);

  if (request.method === 'GET' && path.startsWith('img/')) {
    const obj = await env.PHOTOS.get(path.slice(4));
    if (!obj) return json({ error: 'Not found' }, 404);
    return new Response(obj.body, { headers: {
      'Content-Type': obj.httpMetadata.contentType,
      'Cache-Control': 'public, max-age=31536000, immutable',
      'X-Content-Type-Options': 'nosniff' } });
  }

  if (path !== 'photos') return json({ error: 'Not found' }, 404);

  if (request.method === 'GET') {
    const where = [], args = [], q = url.searchParams;
    if (q.get('id')) { where.push('id = ?'); args.push(q.get('id')); }
    if (q.get('rr')) { where.push('railroad = ?'); args.push(q.get('rr')); }
    if (q.get('num')) { where.push('unit = ?'); args.push(q.get('num')); }
    if (q.get('md')) { where.push("substr(taken, 6) = ?"); args.push(q.get('md')); }
    if (q.get('geo')) where.push('lat IS NOT NULL');
    const limit = Math.min(Math.max(parseInt(q.get('limit'), 10) || 24, 1), 500);
    const { results } = await env.DB.prepare(
      `SELECT id, key, author, railroad, unit, model, title, description, city, lat, lng, taken, created
       FROM photos ${where.length ? 'WHERE ' + where.join(' AND ') : ''}
       ORDER BY id DESC LIMIT ${limit}`).bind(...args).all();
    return json(results.map(r => ({ ...r, url: '/api/img/' + r.key })));
  }

  if (request.method !== 'POST') return json({ error: 'Method not allowed' }, 405);

  let userId;
  try {
    const token = (request.headers.get('Authorization') || '').replace('Bearer ', '');
    ({ sub: userId } = await verifyToken(token, {
      secretKey: env.CLERK_SECRET_KEY, authorizedParties: [url.origin] }));
  } catch (e) { console.log('Auth failed:', e.reason || e.message); return json({ error: 'Please sign in.' }, 401); }

  const form = await request.formData();
  const text = (name, max) => String(form.get(name) || '').trim().slice(0, max);
  const file = form.get('photo');
  const type = file && TYPES[file.type];
  if (!type || file.size > 10 * 1024 * 1024) return json({ error: 'JPEG or PNG up to 10 MB only.' }, 400);
  const head = new Uint8Array(await file.slice(0, 4).arrayBuffer());
  if (!type[1].every((b, i) => head[i] === b)) return json({ error: 'That file is not a valid image.' }, 400);

  const railroad = text('railroad', 10), unit = text('unit', 12), title = text('title', 100), city = text('city', 80);
  if (!railroad || !unit || !title || !city) return json({ error: 'Railroad, unit, title and city are required.' }, 400);
  const coord = (name, max) => {
    const n = parseFloat(form.get(name));
    return Math.abs(n) <= max ? n : null;
  };
  const taken = /^\d{4}-\d{2}-\d{2}$/.test(text('taken', 10)) ? text('taken', 10) : null;

  const user = await createClerkClient({ secretKey: env.CLERK_SECRET_KEY }).users.getUser(userId);
  const author = user.username || [user.firstName, user.lastName].filter(Boolean).join(' ') || 'Member';

  const key = `${crypto.randomUUID()}.${type[0]}`;
  await env.PHOTOS.put(key, file.stream(), { httpMetadata: { contentType: file.type } });
  try {
    await env.DB.prepare(
      `INSERT INTO photos (key, user_id, author, railroad, unit, model, title, description, city, lat, lng, taken)
       VALUES (?,?,?,?,?,?,?,?,?,?,?,?)`)
      .bind(key, userId, author, railroad, unit, text('model', 40), title, text('description', 200),
            city, coord('lat', 90), coord('lng', 180), taken).run();
  } catch (e) {
    await env.PHOTOS.delete(key);
    throw e;
  }
  return json({ ok: true }, 201);
}

export default {
  fetch(request, env) {
    const url = new URL(request.url);
    return url.pathname.startsWith('/api/') ? api(request, env, url) : env.ASSETS.fetch(request);
  }
};
