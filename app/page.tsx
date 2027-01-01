import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import ChartBench from '@/components/ChartBench';
import Clients from '@/components/Clients';
import CodeAnatomy from '@/components/CodeAnatomy';
import CodeOrNot from '@/components/CodeOrNot';
import ContactForm from '@/components/ContactForm';
import { RequestProvider } from '@/components/Request';
import Superbill from '@/components/Superbill';
import { JsonLd, meta, organization } from '@/lib/seo';
import { servicePages } from '@/lib/services';
import { EMAIL, SITE_URL } from '@/lib/site';

export const metadata = meta(
  'HCC and Medical Coding Services | MMR Coding Services',
  'Medical coding services from a remote team in India: HCC and risk adjustment coding, ICD-10 and CPT coding, chart review and coding audits for US healthcare organizations.',
  '/',
);

// The photo band appears once this file exists. See IMAGE-PROMPTS.md
const hasPhoto = existsSync(join(process.cwd(), 'public/images/about.jpg'));

export default function Home() {
  return (
    <RequestProvider>
      <JsonLd data={organization} />
      <JsonLd data={{ '@type': 'WebSite', name: 'MMR Coding Services', url: `${SITE_URL}/` }} />
      <section className="hero">
        <div className="hero-copy">
          <h1>Medical coding services backed by the medical record</h1>
          <div>
            <p>We handle HCC, risk adjustment and <span className="nowrap">ICD-10-CM</span> coding for healthcare organizations. We code what the provider documented, and tell you where the documentation falls short.</p>
            <div className="acts"><a className="btn mark" href="#contact">Book a consultation</a><a className="btn ghost" href="#services">See services</a></div>
          </div>
        </div>
        <ChartBench />
      </section>

      <section className="band about" id="about">
        <div>
          <h2>A coding company that works remotely across India</h2>
          <p className="lead">MMR Coding Services is a new medical coding company. HCC and risk adjustment coding is our specialty, supported by record review, audits and documentation feedback.</p>
          <p className="lead">We have no central office. Our team works online from different parts of India, and you deal with us by email and video call.</p>
        </div>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/images/india.svg" width={612} height={686} alt="Map of India drawn in dots" />
      </section>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      {hasPhoto && <img className="photo" src="/images/about.jpg" alt="Medical coder working at a desk" loading="lazy" />}

      <section className="band tint" id="services">
        <h2>Pick the services you need</h2>
        <p className="lead">Take one or combine several. Your selection goes straight into the contact form.</p>
        <Superbill />
        <div className="more">
          <h3>Read more about a service</h3>
          <ul>{servicePages.map((p) => <li key={p.slug}><Link href={`/${p.slug}/`}>{p.name}</Link></li>)}</ul>
        </div>
      </section>

      <section className="band">
        <div className="split-head">
          <h2>One character can change the diagnosis</h2>
          <p className="lead">Each part of an ICD-10-CM code adds a fact, and each fact has to be in the chart. This is the detail we check.</p>
        </div>
        <CodeAnatomy />
        <p className="try"><strong>Does a code count in V28?</strong> Search 8,000+ diagnosis codes in our free <Link href="/hcc-v28-codes/">V28 HCC code lookup</Link>, or read <Link href="/what-is-hcc-coding/">what HCC coding is</Link>.</p>
      </section>

      <section className="band dark why" id="why">
        <div>
          <h2>Why work with us</h2>
          <dl>
            <div><dt>HCC is our main work</dt><dd>You get people who focus on HCC and risk adjustment, not a general team that does it occasionally.</dd></div>
            <div><dt>Every code has support in the chart</dt><dd>If the record does not support a condition, we don&apos;t code it. We flag it so the provider can clarify.</dd></div>
            <div><dt>A second person checks the work</dt><dd>Quality review is part of every delivery, so errors are caught before the charts reach you.</dd></div>
            <div><dt>You can test us first</dt><dd>We are new, so we don&apos;t quote accuracy figures here. Give us a pilot batch and measure the results on your own charts.</dd></div>
          </dl>
        </div>
        <CodeOrNot />
      </section>

      <section className="band terms">
        <div>
          <h2>Settled in writing before we open a chart</h2>
          <dl>
            <div><dt>Patient privacy</dt><dd>A business associate agreement is signed before any protected health information is shared.</dd></div>
            <div><dt>Access</dt><dd>You decide how we connect, who gets a login and when it ends. We ask for the minimum needed.</dd></div>
            <div><dt>Accuracy</dt><dd>The target, how it is measured and what happens if we miss it.</dd></div>
            <div><dt>Turnaround</dt><dd>Delivery times that match your chart volume and billing cycle.</dd></div>
          </dl>
        </div>
        <aside>
          <h3>We work in the EHR you already use</h3>
          <p>There is nothing to migrate. Tell us which system you have and how outside coders get access.</p>
          <ul>{['Epic', 'Oracle Health (Cerner)', 'athenahealth', 'eClinicalWorks', 'NextGen', 'Veradigm (Allscripts)'].map((e) => <li key={e}>{e}</li>)}</ul>
          <small>Product names belong to their owners. Listing them does not imply a partnership or endorsement.</small>
        </aside>
      </section>

      <section className="band tint" id="clients">
        <h2>Who we support</h2>
        <Clients />
      </section>

      <section className="band dark contact" id="contact">
        <div>
          <h2>Tell us what you need coded</h2>
          <p className="lead">A few details about your charts, volume and timeline are enough to start. There is no obligation.</p>
          <dl>
            <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
            <div><dt>Location</dt><dd>Remote, across India</dd></div>
          </dl>
        </div>
        <ContactForm />
      </section>
    </RequestProvider>
  );
}
