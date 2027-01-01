import Link from 'next/link';
import { clients } from '@/lib/site';

export default function Clients() {
  return (
    <ul className="clients">
      {clients.map((c) => (
        <li key={c.name}>
          <h3>{c.name}</h3>
          <p>{c.need}</p>
          <div><span>{c.services}</span><Link href={`/${c.page}/`} aria-label={`Learn more for ${c.name.toLowerCase()}`}>Learn more</Link></div>
        </li>
      ))}
    </ul>
  );
}
