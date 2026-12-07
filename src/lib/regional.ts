import regional from './regional-places.json';
import chinese from './topics-zh.json';
import { getTopic, TOPIC_SLUGS } from './topics';
import { VISIT_DETAILS } from './visit-details';

export type Language = 'es' | 'en' | 'zh';
export const languages: Language[] = ['es', 'en', 'zh'];
type Copy = {
  name: string; address?: string; body: string; walk: string; manager: string; q: string; a: string;
  features?: string; finish?: string; extraQ: string; extraA: string; photo: string; photoQ:string; caption: string; tip?: string; observation?: string; managementContext?: string;
};
type Entry = {
  name: string; town: string; map: string; image: string; source: string; credit: string; managementSource?: string;
  minutes: string; profile: string; langs: Record<Language, Copy>;
};
const places: Record<string, Entry> = regional;
export const allSlugs = [...TOPIC_SLUGS, ...Object.keys(places)];
export function contentFor(slug: string, lang: Language) {
  const place = places[slug];
  if (place) {
    return {...place.langs[lang], localName: place.name, address: place.langs[lang].address ?? place.map, town: place.town, map: place.map,
      photos: [place.image], source: place.source, managementSource: place.managementSource, credit: place.credit, minutes: place.minutes, profile: place.profile};
  }
  const old = getTopic(slug);
  if (!old || lang !== 'zh') return undefined;
  const info = VISIT_DETAILS[old.slug];
  return {...chinese[old.slug], localName: info.place, address: info.address, town: old.slug === 'como-llegar-desde-medellin' ? 'Medellín' : 'Guatapé', map: info.mapQuery,
    photos: info.images, source: 'https://turismoguatape.com/', managementSource: undefined, observation: undefined, managementContext: undefined, credit: ''};
}
export function listing(slug: string, lang: Language) {
  const copy = contentFor(slug, lang);
  if (copy) return {name: copy.name, image: copy.photos[0], location: copy.town};
  const t = getTopic(slug)!;
  return {name: t[lang as 'es'|'en'].label, image: VISIT_DETAILS[t.slug].images[0], location: VISIT_DETAILS[t.slug].visitTime[lang as 'es'|'en']};
}
const itineraries = [
  ['zocalos-de-guatape', 'calle-del-recuerdo', 'casa-cural-guatape', 'iglesia-nuestra-senora-del-carmen', 'palacio-municipal-guatape', 'malecon-de-guatape'],
  ['malecon-de-guatape', 'parque-comfama-guatape', 'replica-del-viejo-penol', 'cruz-del-viejo-penol', 'museo-historico-de-el-penol', 'parque-cementerio-el-penol'],
  ['parque-principal-de-san-rafael', 'parque-lineal-san-rafael', 'balneario-las-tangas', 'cascada-y-charco-el-salto-del-indio'],
];

export function relatedPlaces(town: string, slug: string) {
  const stops = new Set<string>();
  for (const route of itineraries) {
    const index = route.indexOf(slug);
    if (index < 0) continue;
    if (route[index - 1]) stops.add(route[index - 1]);
    if (route[index + 1]) stops.add(route[index + 1]);
  }
  const neighbours = Object.entries(places).filter(([key, place]) => key !== slug && place.town === town).map(([key]) => key);
  const start = Object.keys(places).indexOf(slug);
  if (!neighbours.length) return [...new Set([...stops, 'zocalos-de-guatape'])];
  const offset = Math.max(start, 0) % neighbours.length;
  const closest = neighbours[offset];
  return [...new Set([...stops, closest, ...neighbours.filter(key => key !== closest).slice(0, 2)])];
}
