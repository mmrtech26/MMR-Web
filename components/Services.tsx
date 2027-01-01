import Link from 'next/link';
import { servicePages } from '@/lib/services';
import { mainService, serviceGroups } from '@/lib/site';

function More({ page }: { page: string }) {
  const p = servicePages.find((x) => x.slug === page)!;
  return <Link className="more" href={`/${p.slug}/`}>{p.name}</Link>;
}

export default function Services() {
  return (
    <>
      <div className="svc-main dark">
        <div>
          <h3>{mainService.name}</h3>
          <p>{mainService.text}</p>
          <Link className="btn mark" href={`/${mainService.page}/`}>See HCC coding services</Link>
        </div>
        <ul>{mainService.includes.map((x) => <li key={x}>{x}</li>)}</ul>
      </div>
      {serviceGroups.map((g) => (
        <section className="svc-group" key={g.title}>
          <div><h3>{g.title}</h3><p>{g.text}</p></div>
          <ul>
            {g.items.map((s) => (
              <li key={s.name}>
                <h4>{s.name}</h4>
                <p>{s.text}</p>
                <p className="inc"><strong>Includes</strong> {s.includes}</p>
                {s.page && <More page={s.page} />}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </>
  );
}
