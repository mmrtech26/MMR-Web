import Link from 'next/link';
import Ask from '@/components/Ask';
import Crumbs from '@/components/Crumbs';
import { JsonLd, meta, organization } from '@/lib/seo';
import { servicePages } from '@/lib/services';
import { SITE_URL } from '@/lib/site';

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => servicePages.map(({ slug }) => ({ slug }));
const find = async (params: Props['params']) => { const { slug } = await params; return servicePages.find((p) => p.slug === slug)!; };

export async function generateMetadata({ params }: Props) {
  const p = await find(params);
  return meta(p.title, p.description, `/${p.slug}/`);
}

export default async function Service({ params }: Props) {
  const p = await find(params);
  return (
    <>
      <JsonLd data={{ '@type': 'Service', name: p.name, serviceType: p.name, description: p.description, url: `${SITE_URL}/${p.slug}/`, provider: { '@id': organization['@id'], '@type': 'Organization', name: organization.name }, areaServed: ['US', 'IN'] }} />
      <section className="sub-hero">
        <Crumbs items={[[p.name, `/${p.slug}/`]]} />
        <h1>{p.h1}</h1>
        <p>{p.intro}</p>
        <div className="acts"><Link className="btn mark" href={`/?service=${encodeURIComponent(p.service)}#contact`}>Ask about this service</Link></div>
      </section>
      <div className="band sections">
        {p.sections.map((s) => (
          <section key={s.h}>
            <h2>{s.h}</h2>
            <div>
              {s.p?.map((t) => <p key={t}>{t}</p>)}
              {s.list && <dl>{s.list.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>}
            </div>
          </section>
        ))}
        <section>
          <h2>Common questions</h2>
          <div className="faq">{p.faqs.map(([q, a]) => <div key={q}><h3>{q}</h3><p>{a}</p></div>)}</div>
        </section>
        <section>
          <h2>Related</h2>
          <ul className="links">
            {p.related.map((r) => <li key={r}><Link href={`/${r}/`}>{servicePages.find((x) => x.slug === r)!.name}</Link></li>)}
            <li><Link href="/hcc-v28-codes/">V28 HCC code lookup</Link></li>
          </ul>
        </section>
      </div>
      <Ask title="Try us on a few charts" service={p.service} />
    </>
  );
}
