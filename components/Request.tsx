'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { serviceGroups } from '@/lib/site';

type Request = { services: string[]; setServices: (s: string[]) => void; toggle: (s: string) => void };
const Ctx = createContext<Request | null>(null);

// Services ticked anywhere on the page end up in the contact form.
export function RequestProvider({ children }: { children: ReactNode }) {
  const [services, setServices] = useState<string[]>([]);
  // Service pages link here with ?service=
  useEffect(() => {
    const wanted = new URLSearchParams(location.search).get('service');
    if (wanted && serviceGroups.some((g) => g.items.some(([name]) => name === wanted))) setServices([wanted]);
  }, []);
  const toggle = (s: string) => setServices((all) => (all.includes(s) ? all.filter((x) => x !== s) : [...all, s]));
  return <Ctx value={{ services, setServices, toggle }}>{children}</Ctx>;
}

export function useRequest() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useRequest needs RequestProvider');
  return c;
}
