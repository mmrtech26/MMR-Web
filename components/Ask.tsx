import Link from 'next/link';

export default function Ask({ title, service }: { title: string; service?: string }) {
  return (
    <section className="band dark ask">
      <div><h2>{title}</h2><p className="lead">Tell us your chart volume and timeline. You can start with a small pilot batch.</p></div>
      <Link className="btn mark" href={service ? `/?service=${encodeURIComponent(service)}#contact` : '/#contact'}>Send an inquiry</Link>
    </section>
  );
}
