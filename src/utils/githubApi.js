const CONTRIB_CACHE_PREFIX = 'gh_contrib_v1_';
const REPOS_CACHE_PREFIX = 'gh_repos_v1_';
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(key);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (Date.now() - parsed.ts > CACHE_TTL_MS) return null;
    return parsed.data;
  } catch {
    return null;
  }
}

function writeCache(key, data) {
  try {
    sessionStorage.setItem(key, JSON.stringify({ ts: Date.now(), data }));
  } catch {}
}

export async function fetchGitHubContributions(username = 'ninadgowdru') {
  const cacheKey = `${CONTRIB_CACHE_PREFIX}${username}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${encodeURIComponent(username)}?y=last`,
      { signal: controller.signal }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = await res.json();
    if (!Array.isArray(json.contributions) || json.contributions.length === 0) {
      throw new Error('Empty contributions payload');
    }
    const payload = {
      contributions: json.contributions,
      total: json.total?.lastYear ?? json.contributions.reduce((sum, d) => sum + (d.count || 0), 0),
      live: true
    };
    writeCache(cacheKey, payload);
    return payload;
  } finally {
    clearTimeout(timeout);
  }
}

export async function fetchGitHubReposMap(username = 'ninadgowdru') {
  const cacheKey = `${REPOS_CACHE_PREFIX}${username}`;
  const cached = readCache(cacheKey);
  if (cached) return cached;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100`,
      { signal: controller.signal }
    );
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const repos = await res.json();
    if (!Array.isArray(repos)) return {};
    const map = {};
    for (const r of repos) {
      map[r.name.toLowerCase()] = {
        name: r.name,
        stars: r.stargazers_count || 0,
        forks: r.forks_count || 0,
        language: r.language || null,
        url: r.html_url
      };
    }
    writeCache(cacheKey, map);
    return map;
  } catch {
    return {};
  } finally {
    clearTimeout(timeout);
  }
}
