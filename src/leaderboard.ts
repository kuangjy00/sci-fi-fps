export interface ScoreEntry {
  name: string;
  score: number;
  wave: number;
  ts: number;
}

// Netlify 函数的绝对地址(GitHub 域名跨域调用用)。
// TODO: 连接 GitHub 自动部署后,把 Netlify 新站点地址填进来。
const NETLIFY_API_BASE = 'https://REPLACE-WITH-NETLIFY-SITE.netlify.app';

function apiBase(): string {
  const host = location.hostname;
  if (host.endsWith('netlify.app') || host === 'localhost' || host === '127.0.0.1') {
    return '';
  }
  return NETLIFY_API_BASE;
}

const NAME_KEY = 'sfps-player-name';

/** 默认随机代号(星际战士+4位数字),可在开始界面修改,存 localStorage。 */
export function getPlayerName(): string {
  let name = '';
  try {
    name = localStorage.getItem(NAME_KEY) ?? '';
  } catch {
    return `星际战士${Math.floor(1000 + Math.random() * 9000)}`;
  }
  if (!name.trim()) {
    name = `星际战士${Math.floor(1000 + Math.random() * 9000)}`;
    try {
      localStorage.setItem(NAME_KEY, name);
    } catch {
      /* 隐私模式下忽略 */
    }
  }
  return name;
}

export function setPlayerName(name: string): void {
  try {
    localStorage.setItem(NAME_KEY, name);
  } catch {
    /* ignore */
  }
}

export function sanitizeName(raw: string): string {
  const trimmed = raw.replace(/[<>]/g, '').trim();
  return trimmed.slice(0, 16) || getPlayerName();
}

export async function fetchTop(): Promise<ScoreEntry[] | null> {
  try {
    const res = await fetch(`${apiBase()}/api/leaderboard`, {
      headers: { Accept: 'application/json' },
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { entries?: ScoreEntry[] };
    return Array.isArray(data.entries) ? data.entries : null;
  } catch {
    return null;
  }
}

/** 上报成绩,返回全球排名;网络失败返回 null。 */
export async function submitScore(
  name: string,
  score: number,
  wave: number
): Promise<number | null> {
  try {
    const res = await fetch(`${apiBase()}/api/leaderboard`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: sanitizeName(name),
        score: Math.round(score),
        wave,
      }),
    });
    if (!res.ok) return null;
    const data = (await res.json()) as { rank?: number };
    return typeof data.rank === 'number' ? data.rank : null;
  } catch {
    return null;
  }
}