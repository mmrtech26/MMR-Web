import Link from 'next/link';
import { crumbs, JsonLd } from '@/lib/seo';

// Last item is the current page.
export default function Crumbs({ items }: { items: [string, string][] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <JsonLd data={crumbs(...items)} />
      <Link href="/">Home</Link>
      {items.map(([name, path], i) => i < items.length - 1 ? <Link key={path} href={path}>{name}</Link> : <span key={path} aria-current="page">{name}</span>)}
    </nav>
  );
}
