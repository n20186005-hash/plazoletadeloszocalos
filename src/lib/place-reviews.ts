const zocalos = {
  score: '4.8',
  count: 16041,
  source: 'https://www.google.com/travel/hotels/entity/ChkIjse1rrb6v7FvGg0vZy8xMXA3M2NfaGZyEAE',
};

export const zocalosMaps = 'https://maps.app.goo.gl/sR2JPeqT844vKHFr8';

const snapshots: Record<string, typeof zocalos> = {
  'zocalos-de-guatape': zocalos,
  'piedra-del-penol': {
    score: '4.8',
    count: 56855,
    source: 'https://www.google.com.pe/travel/hotels/entity/ChoI8Iz9keDt2KW0ARoNL2cvMTFwaDdsazBwdxAB',
  },
  'malecon-de-guatape': {
    score: '4.7',
    count: 296,
    source: 'https://www.google.com/travel/hotels/entity/ChkIjse1rrb6v7FvGg0vZy8xMXA3M2NfaGZyEAE?gsas=1',
  },
};

export function placeReview(slug: string, locale: 'es' | 'en' | 'zh') {
  const snapshot = snapshots[slug];
  if (!snapshot) return undefined;
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' })
    .format(new Date('2026-12-04T00:00:00Z'));
  const count = new Intl.NumberFormat(locale).format(snapshot.count);
  const label = {
    es: `Google · ${count} opiniones · consultado el ${date}`,
    en: `Google · ${count} reviews · accessed ${date}`,
    zh: `Google · ${count} 条评价 · ${date}查阅`,
  }[locale];
  return { ...snapshot, label, summary: `${snapshot.score} / 5 (${count})` };
}
