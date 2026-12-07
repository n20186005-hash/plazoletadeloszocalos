const zocalos = {
  score: '4.8',
  count: 16041,
  source: 'https://www.google.com/travel/hotels/entity/ChkIjse1rrb6v7FvGg0vZy8xMXA3M2NfaGZyEAE',
};

export const zocalosMaps = 'https://maps.app.goo.gl/sR2JPeqT844vKHFr8';

const snapshots: Record<string, typeof zocalos & { publisher?: string; accessed?: string }> = {
  'zocalos-de-guatape': zocalos,
  'malecon-de-guatape': {
    score: '4.7',
    count: 306,
    source: 'https://dotryvisit.com/guatape/p/malecon-de-guatape-zstq',
    publisher: 'Do Try Visit',
    accessed: '2026-12-07',
  },
  'parque-comfama-guatape': {
    score: '4.7',
    count: 3971,
    source: 'https://wanderlog.com/place/details/3809445',
    publisher: 'Wanderlog',
    accessed: '2026-12-07',
  },
  'iglesia-nuestra-senora-del-carmen': {
    score: '4.8',
    count: 311,
    source: 'https://wanderlog.com/place/details/227883/parroquia-nuestra-se%C3%B1ora-del-carmen-guatape',
    publisher: 'Wanderlog',
    accessed: '2026-12-07',
  },
  'monasterio-de-los-benedictinos': {
    score: '4.9',
    count: 711,
    source: 'https://wanderlog.com/place/details/6301771/monasterio-santa-maria-de-la-epifania',
    publisher: 'Wanderlog',
    accessed: '2026-12-07',
  },
  'piedra-del-penol': {
    score: '4.8',
    count: 56855,
    source: 'https://www.google.com.pe/travel/hotels/entity/ChoI8Iz9keDt2KW0ARoNL2cvMTFwaDdsazBwdxAB',
  },
};

export function placeReview(slug: string, locale: 'es' | 'en' | 'zh') {
  const snapshot = snapshots[slug];
  if (!snapshot) return undefined;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date(snapshot.accessed ?? '2026-12-04'));
  const count = new Intl.NumberFormat(locale).format(snapshot.count);
  const attribution = snapshot.publisher ? `Google / ${snapshot.publisher}` : 'Google';
  const label = {
    es: `${attribution} · ${count} opiniones · consultado el ${date}`,
    en: `${attribution} · ${count} reviews · accessed ${date}`,
    zh: `${attribution} · ${count} 条评价 · ${date}查阅`,
  }[locale];
  return { ...snapshot, label, summary: `${snapshot.score} / 5 (${count})` };
}
