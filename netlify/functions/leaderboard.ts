import { getStore } from '@netlify/blobs';

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

interface Entry {
  name: string;
  score: number;
  wave: number;
  ts: number;
}

const STORE_KEY = 'entries';
const STORED_LIMIT = 200;
const LIST_LIMIT = 50;
const MAX_SCORE = 10_000_000;

async function readEntries(): Promise<Entry[]> {
  const store = getStore('leaderboard');
  const data = await store.get(STORE_KEY, { type: 'json' });
  if (!Array.isArray(data)) return [];
  return data as Entry[];
}

function sortByScore(entries: Entry[]): Entry[] {
  return [...entries].sort((a, b) => b.score - a.score || a.ts - b.ts);
}

export default async (req: Request): Promise<Response> => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS });
  }

  const store = getStore('leaderboard');

  if (req.method === 'GET') {
    const entries = sortByScore(await readEntries()).slice(0, LIST_LIMIT);
    return new Response(JSON.stringify({ entries }), {
      headers: CORS_HEADERS,
    });
  }

  if (req.method === 'POST') {
    let body: { name?: unknown; score?: unknown; wave?: unknown };
    try {
      body = (await req.json()) as typeof body;
    } catch {
      return new Response(JSON.stringify({ error: 'bad json' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    const name =
      typeof body.name === 'string'
        ? body.name.replace(/[<>]/g, '').trim().slice(0, 16)
        : '';
    const score = Number(body.score);
    const wave = Number(body.wave);
    if (
      !name ||
      !Number.isFinite(score) ||
      score < 0 ||
      score > MAX_SCORE ||
      !Number.isFinite(wave) ||
      wave < 0
    ) {
      return new Response(JSON.stringify({ error: 'bad payload' }), {
        status: 400,
        headers: CORS_HEADERS,
      });
    }

    const entry: Entry = {
      name,
      score: Math.round(score),
      wave: Math.round(wave),
      ts: Date.now(),
    };

    const all = sortByScore([...(await readEntries()), entry]);
    const rank = all.indexOf(entry) + 1;
    await store.setJSON(STORE_KEY, all.slice(0, STORED_LIMIT));

    return new Response(
      JSON.stringify({ rank, entries: all.slice(0, LIST_LIMIT) }),
      { headers: CORS_HEADERS }
    );
  }

  return new Response(JSON.stringify({ error: 'method not allowed' }), {
    status: 405,
    headers: CORS_HEADERS,
  });
};