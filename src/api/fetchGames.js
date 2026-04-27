// src/api/fetchGames.js
const RAWG_API_KEY = "FAKE_API_KEY_123";

async function fetchRAWGPage(page = 1, pageSize = 40) {
  const url = `https://api.rawg.io/api/games?key=${RAWG_API_KEY}&page=${page}&page_size=${pageSize}`;
  const res = await fetch(url);
  if (!res.ok) return { results: [] };
  return res.json();
}

export async function fetchManyRAWGGames(pages = 5) {
  let all = [];

  for (let p = 1; p <= pages; p++) {
    try {
      const data = await fetchRAWGPage(p);
      if (data && data.results) {
        all = all.concat(data.results);
      }
    } catch (e) {
      console.warn("RAWG page fetch failed", p, e);
    }
  }

  const map = new Map();

  all.forEach((g) => {
    if (!g || !g.id) return;

    // ⭐ Steam CDN banner (best quality)
    const steamImage = g.steam_appid
      ? `https://cdn.cloudflare.steamstatic.com/steam/apps/${g.steam_appid}/header.jpg`
      : null;

    // ⭐ RAWG fallback images
    const rawgImage =
      g.background_image ||
      (g.short_screenshots && g.short_screenshots[0]?.image) ||
      g.background_image_additional ||
      null;

    // ⭐ Final chosen image
    const image = steamImage || rawgImage;

    map.set(g.id, {
      id: g.id,
      title: g.name || g.slug || `Game ${g.id}`,
      image,
      steam_appid: g.steam_appid || null,
      genres: g.genres?.map((x) => x.name) || [],
      rating: g.rating || 0,
    });
  });

  return Array.from(map.values());
}
