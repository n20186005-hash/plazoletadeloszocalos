import type { ReactNode } from 'react';
import { contentFor, listing, relatedPlaces, type Language } from '@/lib/regional';
import profiles from '@/lib/visit-profiles.json';
import { SITE_URL } from '@/lib/topics';
import { placeReview, zocalosMaps } from '@/lib/place-reviews';
import { planningQuestion, terminalArrival, visitFacts } from '@/lib/visit-practical';
import { mapLink } from '@/lib/visit-details';

const labels = {
  en: ['Explore Guatapé', 'Map and directions', 'Read visitor reviews', 'Explore', 'Management and access', 'Visitor essentials', 'Local name', 'Location', 'Site type', 'Suggested stay', 'minutes', 'Access conditions', 'Opening hours', 'Tickets and costs', 'Getting there', 'History and things to notice', 'Walking route and visitor advice', 'Photo viewpoints', 'Where to stay', 'Photo gallery', 'Visitor reviews', 'Navigation guide', 'Visitor questions', 'Local visitor information', 'Nearby places', 'Photography'],
  es: ['Explorar Guatapé', 'Mapa y cómo llegar', 'Leer opiniones de visitantes', 'Explorar', 'Gestión y acceso', 'Información básica', 'Nombre local', 'Ubicación', 'Tipo de lugar', 'Estancia sugerida', 'minutos', 'Condiciones de acceso', 'Horarios de apertura', 'Entradas y precios', 'Cómo llegar', 'Historia y detalles que observar', 'Ruta y recomendaciones', 'Puntos para tomar fotos', 'Dónde alojarse', 'Galería de fotos', 'Opiniones de visitantes', 'Guía de navegación', 'Preguntas frecuentes', 'Información local de visita', 'Lugares cercanos', 'Fotografía'],
  zh: ['探索瓜塔佩','地图与导航','查看游客评价','探索','管理与开放范围','基础信息','当地名称','所在地区与地址','景点类型','建议停留','分钟','到访条件','开放时间','门票与费用','交通方式','历史与现场看点','游览路线与须知','拍照机位','住宿建议','实景照片','游客评价','交通指南','常见问题','当地参观资料','周边游览','摄影'],
};
function Section({title,children}:{title:string;children:ReactNode}) {
  return <section className="mb-10"><h2 className="font-display text-2xl font-semibold mb-4">{title}</h2><div className="leading-relaxed space-y-3">{children}</div></section>;
}
function firstSentence(s:string) {
  const m=s.match(/^.*?[。.!?](?:\s|$|(?<=[。]))/u);
  return m?.[0].trim() || s;
}
export function RegionalPage({slug,lang}:{slug:string;lang:Language}) {
  const c=contentFor(slug,lang)!;
  const [home,map,reviews,,,essential,local,location,type,stay,minutes,conditions,open,tickets,transport,history,route,spots,lodging,gallery,visitor,guide,questions,source,near,photograph]=labels[lang];
  const p=profiles[c.profile as keyof typeof profiles][lang];
  const town=c.localizedTown;
  const dest=mapLink(c.map);
  const namedMap = `${map} · ${c.name}`;
  const reviewDest=slug==='zocalos-de-guatape' ? zocalosMaps : dest;
  const rating=placeReview(slug,lang);
  const entry=firstSentence(c.walk);
  const facts=visitFacts(slug,lang);
  const hours=c.hours ?? facts.hours ?? p.hours;
  const price=c.price ?? facts.price ?? p.price;
  const terminal = c.profile === 'bus' ? undefined : terminalArrival(c.town, lang);
  const arrival=c.arrival ?? (c.profile==='bus' ? c.walk : terminal ?? {
    es:`Desde Medellín organiza el trayecto por carretera hasta ${town}. Antes de salir de la cabecera, muestra al conductor el nombre local «${c.localName}» y acuerda el regreso si te deja fuera del casco urbano.`,
    en:`From Medellín arrange road transport to ${town}. Give the driver the local name “${c.localName}” before leaving town. If dropped outside the urban centre, agree on a return pickup.`,
    zh:`从麦德林出发可走公路前往${town}。接驳前向司机出示当地名称“${c.localName}”，若下车点在镇外，应先约定返程接车地点。`
  }[lang]);
  const nearbyBase=c.town==='Guatapé'?{en:'El Peñol',es:'El Peñol',zh:'埃尔佩尼奥尔'}[lang]:{en:'Guatapé',es:'Guatapé',zh:'瓜塔佩'}[lang];
  const sleep=c.profile==='bus' ? {
    es:'Para salir temprano, elige alojamiento con acceso a Terminal del Norte o al metro Caribe. Para volver más tarde, toma como base el centro de Guatapé y ubica el punto de salida antes de caminar por el malecón.',
    en:'For an early departure, stay within reach of Terminal del Norte or Caribe metro station. To return later, base yourself in central Guatapé and locate the bus departure point before walking the waterfront.',
    zh:'想赶早班车，可住在便于前往北站或加勒比地铁站的区域。打算第二天再回程，可住瓜塔佩镇中心，逛湖滨长廊之前先记下汽车上车点。',
  }[lang] : {
    es:`Alojarse en el centro de ${town} facilita organizar el primer traslado a ${c.localName} y encontrar comida al regreso. ${nearbyBase} es otra base para un recorrido por varios municipios: reserva espacio para el trayecto por carretera y comprueba la última conexión antes de salir.`,
    en:`Staying in central ${town} makes it easier to arrange the first leg to ${c.localName} and return for a meal. ${nearbyBase} suits a trip that takes in several towns. Allow for the extra road journey and check the last return connection before setting off.`,
    zh:`住在${town}镇中心，便于安排前往${c.name}的第一段交通和返程后的用餐。以${nearbyBase}为住宿地则更适合串游多个城镇，须为公路往返留出时间，出门前核对最后一班回程车。`
  }[lang];
  const visitLabels={
    es: ['¿Cuánto tiempo reservo?', '¿Cómo consulto el acceso para el día de la visita?', 'Consejos de visita'],
    en: ['How much time should I allow?', 'How do I check access for my visit?', 'Visitor advice'],
    zh: ['游览需预留多长时间？', '当天参观如何安排？', '游览建议'],
  }[lang];
  const aboutLabels={
    es: {about:'Acerca de', manager:'Gestión y acceso', observe:'En qué fijarse', approach:'Punto de llegada', conditions:'Antes de salir', link:'Información de gestión y acceso'},
    en: {about:'About', manager:'Management and access', observe:'What to look for', approach:'Visitor approach', conditions:'Before setting out', link:'Management and access information'},
    zh: {about:'关于', manager:'管理主体与参观范围', observe:'现场观察重点', approach:'到达与入口', conditions:'游览须知', link:'管理与参观信息'},
  }[lang];
  const sectionNames={
    es:{intro:'Explora el lugar', highlights:'Lo más destacado', prep:'¿Dónde conviene empezar?', province:'Antioquia, Colombia'},
    en:{intro:'Explore the site', highlights:'Highlights', prep:'Where should I start?', province:'Antioquia, Colombia'},
    zh:{intro:'探索景点', highlights:'景区特色', prep:'从哪里开始游览最顺路？', province:'哥伦比亚安蒂奥基亚省'},
  }[lang];
  const duration=`${c.minutes} ${minutes}`;
  const faq=[[c.q,c.a],[c.extraQ,c.extraA],[c.photoQ,c.photo],[visitLabels[0],duration],[visitLabels[1],hours]];
  if (c.q2 && c.a2) faq.splice(3, 0, [c.q2, c.a2]);
  if (c.observation) {
    const q={es:'¿En qué detalle vale la pena detenerse?',en:'What detail is worth stopping for?',zh:'到了现场最值得停下来观察什么？'}[lang];
    faq.push([q,firstSentence(c.observation)]);
  }
  const planning=planningQuestion(c.profile,lang);
  faq.push([planning.question,planning.answer]);
  faq.push([sectionNames.prep,entry]);
  faq.push([{ es: '¿Qué gastos debo prever?', en: 'What should I budget for?', zh: '参观有哪些费用要预留？' }[lang], price]);
  const url=`${SITE_URL}/${lang}/${slug}`;
  const pageData={
    '@context':'https://schema.org', '@type':'WebPage', url, name:c.name, inLanguage:lang,
    description:c.body, about:{
      '@type':'Place', name:c.localName,
      address:{'@type':'PostalAddress', streetAddress:c.address, addressLocality:c.town, addressRegion:'Antioquia', addressCountry:'CO'},
      hasMap:dest,
      image:c.photos.map(src=>new URL(src,SITE_URL).href),
    },
  };
  const steps=c.walk.split(/(?:\s*→\s*|(?<=[.!?])\s+|(?<=。))/u).filter(Boolean);
  if (c.observation) steps.unshift(`${aboutLabels.approach} · ${c.address}`);
  else if (!c.features && steps.length === 1) steps.unshift(c.address);
  if (c.finish) steps.push(c.finish);
  const data={'@context':'https://schema.org','@type':'FAQPage',mainEntity:faq.map(([name,answer])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text:answer}}))};
  const related=relatedPlaces(c.town,slug);
  return <article className="section-padding" style={{background:'var(--bg-primary)'}}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(pageData).replace(/</g,'\\u003c')}}/>
    <div className="max-w-3xl mx-auto px-4 sm:px-6">
      <nav className="mb-6 text-sm"><a className="underline" href={`/${lang}#explore`}>{home}</a> · {town}</nav>
      <header className="mb-10"><h1 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold mb-6">{c.name}</h1>
        <p className="text-lg leading-relaxed mb-3">{town} · {firstSentence(c.body)}</p>
        <div className="flex flex-wrap gap-5 mb-3"><a className="underline" href={dest}>{namedMap}</a><a className="underline" href={reviewDest}>{rating?.summary ?? reviews}</a></div>
        <p>{open} · {firstSentence(hours)}</p></header>
      <Section title={sectionNames.intro}><p>{c.body}</p></Section>
      <Section title={visitLabels[2]}>{c.tip && <p>{c.tip}</p>}<p>{c.extraTip ?? planning.answer}</p></Section>
      <Section title={sectionNames.highlights}><p>{c.features ?? firstSentence(c.history ?? c.observation ?? c.body)}</p></Section>
      <section id="about" className="rounded-2xl p-6 sm:p-8 mb-10" style={{background:'var(--bg-tertiary)'}}>
        <h2 className="font-display text-2xl font-semibold mb-4">{aboutLabels.about}{lang==='zh' ? '' : ' '}{c.name}</h2>
        <h3 className="font-semibold mb-2">{aboutLabels.manager}</h3>
        {c.managementContext && <p className="mb-2">{c.managementContext}</p>}
        <p>{c.manager}</p>
        <a className="underline text-sm inline-block mt-3" href={c.managementSource ?? c.source}>{aboutLabels.link}</a>
      </section>
      <Section title={essential}><dl className="rounded-xl overflow-hidden">{[[local,c.localName],[location,`${c.address} · ${sectionNames.province}`],[type,p.kind],[stay,`${c.minutes} ${minutes}`],[conditions,p.access],[open,hours],[tickets,price],[aboutLabels.manager,c.manager]].map(([k,v],i)=><div key={k} className="grid sm:grid-cols-[165px_1fr] gap-2 p-4" style={{background:i%2?'var(--bg-primary)':'var(--bg-secondary)'}}><dt className="font-semibold">{k}</dt><dd>{v}</dd></div>)}</dl></Section>
      <Section title={open}><p>{hours}</p>{facts.source && <a className="underline" href={facts.source}>{source}</a>}</Section>
      <Section title={tickets}><p>{price}</p></Section>
      <Section title={transport}>
        <p>{arrival}</p>
        {terminal && !c.arrival && <a href="https://terminalesmedellin.com/rutas-de-transportes/sotrapenol/" className="underline">{lang === 'zh' ? '麦德林北站班车信息' : lang === 'es' ? 'Rutas desde Terminal del Norte' : 'Routes from the North Bus Terminal'}</a>}
        <p><strong>{aboutLabels.approach} · </strong>{c.address}</p>
        <p>{entry}</p>
        <a className="underline" href={dest}>{namedMap}</a>
      </Section>
      <Section title={history}>
        {c.history && <p>{c.history}</p>}
        {c.observation ? (
          <><h3 className="font-semibold">{aboutLabels.observe}</h3><p>{c.observation}</p></>
        ) : !c.history && <p>{c.features ?? c.body}</p>}
        {c.finish && !c.history && <p>{c.finish}</p>}
      </Section>
      <Section title={route}><ol className="list-decimal pl-6 space-y-2">{steps.map((step,index)=><li key={index}>{step}</li>)}</ol></Section>
      <Section title={aboutLabels.conditions}><p>{p.access}</p></Section>
      <Section title={spots}><p>{c.photo}</p></Section>
      <Section title={lodging}><p>{sleep}</p></Section>
      <Section title={gallery}>
        {c.photos.map((src, i) => {
          const caption = c.photoCaptions?.[src] ?? c.caption;
          const description = c.photoCaptions?.[src] || caption !== c.name ? `${caption} · ${c.name}` : caption;
          return <figure key={src}>
            <img className="w-full rounded-xl" src={src} alt={`${description} · ${town}${!c.photoCaptions?.[src] && i > 0 ? ` (${i + 1})` : ''}`} loading="lazy"/>
            <figcaption className="text-sm mt-2">{caption} · {town}{c.credit ? ` · ${photograph} · ${c.credit}` : ''}</figcaption>
          </figure>;
        })}
      </Section>
      <Section title={visitor}>{rating && <p>{rating.summary} · <a className="underline" href={rating.source}>{rating.label}</a></p>}<a className="underline" href={reviewDest}>{reviews} · Google Maps</a></Section>
      <Section title={guide}><p>{c.address}</p><p>{entry}</p><a className="underline" href={dest}>{namedMap} · Google Maps</a></Section>
      <Section title={questions}>{faq.map(([q,a])=><details key={q} className="p-4 mb-2 rounded-xl" style={{background:'var(--bg-secondary)'}}><summary className="cursor-pointer font-medium">{q}</summary><p className="mt-2">{a}</p></details>)}</Section>
      <Section title={near}><div className="flex flex-wrap gap-5">{related.map(key=><a className="underline" key={key} href={`/${lang}/${key}`}>{listing(key,lang).name}</a>)}<a className="underline" href={`/${lang}#explore`}>{home}</a></div></Section>
      <footer className="text-sm"><a className="underline" href={c.source}>{source}</a></footer>
    </div>
  </article>;
}
