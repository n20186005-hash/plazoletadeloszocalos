import regional from './regional-places.json';
import oriente from './nearby-oriente-places.json';
import nearbyDetails from './nearby-visit-details.json';
import legacyDetails from './legacy-visit-details.json';
import chinese from './topics-zh.json';
import { getTopic, TOPIC_SLUGS } from './topics';
import { VISIT_DETAILS } from './visit-details';

export type Language = 'es' | 'en' | 'zh';
export const languages: Language[] = ['es', 'en', 'zh'];
const townZh: Record<string, string> = {
  'Guatapé': '瓜塔佩',
  'El Peñol': '埃尔佩尼奥尔',
  'San Rafael': '圣拉斐尔',
  'San Carlos': '圣卡洛斯',
  'Marinilla': '马里尼亚',
  'Concepción': '孔塞普西翁',
  'Alejandría': '亚历杭德里亚',
  'Medellín': '麦德林',
  'Rionegro': '里奥内格罗',
  'El Santuario': '埃尔桑图阿里奥',
  'Granada': '格拉纳达',
};
function localizeTown(town: string, lang: Language) {
  return lang === 'zh' ? townZh[town] ?? town : town;
}

type Copy = {
  name: string; address?: string; town?: string; hours?: string; price?: string; arrival?: string; body: string; walk: string; manager: string; q: string; a: string;
  features?: string; history?: string; finish?: string; q2?: string; a2?: string; extraQ: string; extraA: string; photo: string; photoQ:string; caption: string; tip?: string; extraTip?: string; observation?: string; managementContext?: string;
};
type Entry = {
  name: string; town: string; map: string; image: string; source: string; credit: string; managementSource?: string;
  minutes: string; profile: string; langs: Record<Language, Copy>;
};
type Supplement = {
  langs: Record<Language, Partial<Copy>>;
  map?: string;
  managementSource?: string;
  extraPhotos?: { src: string; caption: Record<Language, string> }[];
};
const supplements: Record<string, Supplement> = { ...legacyDetails, ...nearbyDetails };
const places: Record<string, Entry> = { ...regional, ...oriente };
export const allSlugs = [...TOPIC_SLUGS, ...Object.keys(places)];
export const newNearbySlugs = [
  'casa-cural-guatape',
  'palacio-municipal-guatape',
  'parque-comfama-guatape',
  'parque-cementerio-el-penol',
  ...Object.keys(oriente),
];
export function contentFor(slug: string, lang: Language) {
  const place = places[slug];
  if (place) {
    const supplement = supplements[slug];
    const copy = { ...place.langs[lang], ...supplement?.langs[lang] };
    const extraPhotos = supplement?.extraPhotos ?? [];
    return {
      ...copy,
      localName: place.name,
      address: copy.address ?? place.map,
      town: place.town,
      localizedTown: copy.town ?? localizeTown(place.town, lang),
      map: supplement?.map ?? place.map,
      photos: [place.image, ...extraPhotos.map(photo => photo.src)],
      photoCaptions: Object.fromEntries(extraPhotos.map(photo => [photo.src, photo.caption[lang]])),
      source: place.source,
      managementSource: supplement?.managementSource ?? place.managementSource,
      credit: place.credit,
      minutes: place.minutes,
      profile: place.profile,
    };
  }
  const old = getTopic(slug);
  if (!old || lang !== 'zh') return undefined;
  const info = VISIT_DETAILS[old.slug];
  const town = old.slug === 'como-llegar-desde-medellin' ? 'Medellín' : 'Guatapé';
  return {...chinese[old.slug], localName: info.place, address: info.address, town, map: info.mapQuery,
    photos: info.images, photoCaptions: undefined, source: 'https://turismoguatape.com/', managementSource: undefined, hours: undefined, price: undefined, arrival: undefined, localizedTown: localizeTown(town, lang), observation: undefined, managementContext: undefined, history: undefined, extraTip: undefined, credit: ''};
}
export function listing(slug: string, lang: Language) {
  const copy = contentFor(slug, lang);
  if (copy) return {name: copy.name, image: copy.photos[0], location: copy.localizedTown};
  const t = getTopic(slug)!;
  return {name: t[lang as 'es'|'en'].label, image: VISIT_DETAILS[t.slug].images[0], location: VISIT_DETAILS[t.slug].visitTime[lang as 'es'|'en']};
}
const itineraries = [
  ['zocalos-de-guatape', 'calle-del-recuerdo', 'casa-cural-guatape', 'iglesia-nuestra-senora-del-carmen', 'palacio-municipal-guatape', 'malecon-de-guatape'],
  ['malecon-de-guatape', 'parque-comfama-guatape', 'replica-del-viejo-penol', 'cruz-del-viejo-penol', 'museo-historico-de-el-penol', 'parque-cementerio-el-penol'],
  ['parque-principal-de-san-rafael', 'parque-lineal-san-rafael', 'puente-crispulo-rojas-san-rafael', 'reserva-cueva-de-morgan', 'charco-la-oscura-san-rafael', 'balneario-las-tangas', 'cascada-y-charco-el-salto-del-indio'],
  ['museo-historico-de-el-penol', 'centro-civico-el-penol', 'parque-del-fundador-el-penol', 'mirador-la-cristalina-el-penol', 'cascada-guamito-el-penol'],
  ['salto-de-sabina', 'parroquia-san-pedro-alejandrino', 'balneario-nudillales', 'puente-de-sirpes'],
  ['plaza-de-la-libertad-rionegro', 'concatedral-san-nicolas-rionegro', 'casa-de-la-convencion-rionegro', 'puente-mejia-rionegro', 'parque-comfama-rionegro-tutucan', 'parque-san-antonio-de-pereira'],
  ['parque-principal-de-granada', 'templo-filial-granada', 'parroquia-santa-barbara-granada', 'salon-del-nunca-mas-granada', 'salto-de-la-cascada-granada'],
  ['plaza-jose-maria-cordova-el-santuario', 'basilica-san-judas-tadeo-el-santuario', 'museo-jose-maria-cordova-el-santuario', 'alto-el-morro-el-santuario'],
  ['plaza-de-bolivar-san-carlos', 'iglesia-nuestra-senora-de-los-dolores-san-carlos', 'casa-de-la-memoria-san-carlos', 'piedra-el-tabor-san-carlos'],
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
