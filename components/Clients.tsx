'use client';
import { clients } from '@/lib/site';
import { useRequest } from './Request';

export default function Clients() {
  const { setServices } = useRequest();
  return (
    <ul className="clients">
      {clients.map((c) => (
        <li key={c.name}>
          <h3>{c.name}</h3>
          <p>{c.need}</p>
          <div>
            <span>{c.services.join(', ')}</span>
            <a href="#contact" onClick={() => setServices(c.services)}>Start with these</a>
          </div>
        </li>
      ))}
    </ul>
  );
}
