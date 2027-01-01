'use client';
import { useState, type FormEvent } from 'react';
import { EMAIL } from '@/lib/site';
import { useRequest } from './Request';

const KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY;
const starts = ['Book a call', 'Get a proposal', 'Try a pilot batch', 'Add ongoing capacity', 'Careers'];
const volumes = ['Not sure yet', 'Under 500', '500 to 2,000', '2,000 to 10,000', 'Over 10,000'];

export default function ContactForm() {
  const { services, toggle, setServices } = useRequest();
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle');

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    setState('sending');
    try {
      if (!KEY) throw new Error('NEXT_PUBLIC_WEB3FORMS_KEY is not set. See .env.example');
      data.set('access_key', KEY);
      data.set('subject', `Website inquiry: ${data.get('start')}`);
      data.set('from_name', 'MMR Coding Services website');
      data.set('services', services.join(', ') || 'None selected');
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: data,
      });
      const reply = await res.json();
      if (!reply.success) throw new Error(reply.message);
      setServices([]);
      setState('sent');
    } catch (err) {
      console.error('Contact form:', err);
      setState('failed');
    }
  }

  if (state === 'sent') return (
    <div className="form done" role="status">
      <h3>Inquiry sent</h3>
      <p>Thank you. We will reply to the email address you gave.</p>
      <button type="button" className="text-btn" onClick={() => setState('idle')}>Send another</button>
    </div>
  );

  return (
    <form className="form" onSubmit={submit}>
      <fieldset className="full">
        <legend>How would you like to start?</legend>
        <div className="pills">
          {starts.map((s, i) => <label key={s}><input type="radio" name="start" value={s} defaultChecked={i === 0} />{s}</label>)}
        </div>
      </fieldset>
      <div className="full">
        <b className="label">Services</b>
        {services.length ? (
          <div className="chips">{services.map((s) => <button key={s} type="button" aria-label={`Remove ${s}`} onClick={() => toggle(s)}>{s}<span aria-hidden="true">×</span></button>)}</div>
        ) : <p>None selected. You can <a href="#services">tick services</a> or just describe what you need.</p>}
      </div>
      <div><label htmlFor="name">Full name</label><input id="name" name="name" autoComplete="name" required /></div>
      <div><label htmlFor="email">Work email</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
      <div><label htmlFor="organization">Organization (optional)</label><input id="organization" name="organization" autoComplete="organization" /></div>
      <div><label htmlFor="volume">Charts per month</label><select id="volume" name="charts_per_month">{volumes.map((v) => <option key={v}>{v}</option>)}</select></div>
      <div className="full"><label htmlFor="message">Message</label><textarea id="message" name="message" required aria-describedby="phi" /><p id="phi">Please don&apos;t include patient information.</p></div>
      <input type="checkbox" name="botcheck" className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <div className="full send">
        <button className="btn" type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send inquiry'}</button>
        <p role="alert">{state === 'failed' && <>Your inquiry was not sent. Please try again, or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.</>}</p>
      </div>
    </form>
  );
}
