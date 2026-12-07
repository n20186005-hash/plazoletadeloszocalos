import { getLocale, getTranslations } from 'next-intl/server';
import { allSlugs, listing, newNearbySlugs } from '@/lib/regional';

const labels = {
  es: { added: 'Nuevas guías de lugares cercanos', more: 'Más lugares y rutas' },
  en: { added: 'New guides to nearby places', more: 'More places and routes' },
  zh: { added: '新增周边景点', more: '更多景点与路线' },
};

export default async function TopicLinks() {
  const locale = await getLocale();
  const t = await getTranslations('topicUi');
  if (locale !== 'es' && locale !== 'en' && locale !== 'zh') return null;

  const newSlugs = new Set(newNearbySlugs);
  const groups = [
    { id: 'nearby-attractions', title: labels[locale].added, slugs: newNearbySlugs },
    { id: 'more-routes', title: labels[locale].more, slugs: allSlugs.filter(slug => !newSlugs.has(slug)) },
  ];

  return (
    <section id="explore" className="section-padding" style={{ background: 'var(--bg-secondary)' }}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <h2
          className="font-display text-3xl sm:text-4xl font-semibold mb-2"
          style={{ color: 'var(--text-primary)' }}
        >
          {t('exploreTitle')}
        </h2>
        <p className="mb-4 text-sm" style={{ color: 'var(--text-muted)' }}>
          {t('exploreIntro')}
        </p>
        <div className="flex flex-wrap gap-4 mb-8 text-sm">
          {groups.map(group => <a key={group.id} href={`#${group.id}`} className="underline">{group.title}</a>)}
        </div>
        <div className="w-12 h-0.5 mb-8" style={{ background: 'var(--accent)' }} />

        {groups.map(group => (
          <section key={group.id} id={group.id} className="scroll-mt-20 mb-10 last:mb-0">
            <h3 className="font-display text-2xl font-semibold mb-4">{group.title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {group.slugs.map(slug => {
                const entry = listing(slug, locale);
                return (
                  <a
                    key={slug}
                    href={`/${locale}/${slug}`}
                    className="group rounded-xl overflow-hidden transition-transform hover:-translate-y-1 hover:shadow-md"
                    style={{ background: 'var(--bg-tertiary)', border: '1px solid var(--border-color)' }}
                  >
                    <img src={entry.image} alt={entry.name} loading="lazy" className="w-full h-44 object-cover" />
                    <div className="p-5">
                      <span className="font-semibold block mb-2" style={{ color: 'var(--text-primary)' }}>{entry.name}</span>
                      <span className="text-sm" style={{ color: 'var(--text-muted)' }}>{entry.location}</span>
                    </div>
                  </a>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
