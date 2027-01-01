'use client';
import { serviceGroups } from '@/lib/site';
import { useRequest } from './Request';

// Service picker laid out like the encounter form used in clinics.
export default function Superbill() {
  const { services, toggle } = useRequest();
  return (
    <div className="bill">
      <div className="bill-head"><b>Service request</b><span>Tick what you need</span></div>
      <div className="bill-cols">
        {serviceGroups.map((g) => (
          <fieldset key={g.title}>
            <legend>{g.title}</legend>
            {g.items.map(([name, text]) => (
              <label key={name} className="tick">
                <input type="checkbox" checked={services.includes(name)} onChange={() => toggle(name)} />
                <span><strong>{name}</strong><small>{text}</small></span>
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="bill-foot">
        <span role="status">{services.length ? `${services.length} ${services.length === 1 ? 'service' : 'services'} selected` : 'Nothing selected yet'}</span>
        <a className="btn" href="#contact">{services.length ? 'Ask about these' : 'Talk to us first'}</a>
      </div>
    </div>
  );
}
