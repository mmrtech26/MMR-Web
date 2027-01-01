import { existsSync } from 'node:fs';
import { join } from 'node:path';
import Link from 'next/link';
import ChartBench from '@/components/ChartBench';
import Clients from '@/components/Clients';
import CodeAnatomy from '@/components/CodeAnatomy';
import CodeOrNot from '@/components/CodeOrNot';
import ContactForm from '@/components/ContactForm';
import Services from '@/components/Services';
import { JsonLd, meta, organization } from '@/lib/seo';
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
    <>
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

      <section className="band" id="about">
        <div className="about">
          <div>
            <h2>A medical coding company built around HCC and risk adjustment</h2>
            <p className="lead">MMR Coding Services turns clinical notes into accurate codes. We read the medical record, assign the diagnosis and procedure codes it supports, and tell providers where a note needs more detail.</p>
            <p className="lead">HCC and risk adjustment coding is our main work. Around it we offer record review, coding audits, documentation feedback and revenue cycle support, so one team can help from the provider’s note to the final code.</p>
            <p className="lead">We are a new company, and we would rather prove our accuracy on your charts than promise it.</p>
          </div>
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/india.svg" width={612} height={686} alt="Map of India drawn in dots" />
            <figcaption>Our team works remotely across India</figcaption>
          </figure>
        </div>
        <div className="work">
          <h3>What our work covers</h3>
          <dl>
            <div><dt>Reading the record</dt><dd>Progress notes, consultations, discharge summaries and problem lists, reviewed by date of service.</dd></div>
            <div><dt>Assigning codes</dt><dd>ICD-10-CM, CPT and HCPCS codes, with the HCC category where risk adjustment applies.</dd></div>
            <div><dt>Checking quality</dt><dd>A second review for accuracy, missed conditions and codes the note does not support.</dd></div>
            <div><dt>Giving feedback</dt><dd>Clear notes for providers and coders on what was missing and how to document it next time.</dd></div>
          </dl>
        </div>
      </section>

      {/* eslint-disable-next-line @next/next/no-img-element */}
      {hasPhoto && <img className="photo" src="/images/about.jpg" alt="Medical coder working at a desk" loading="lazy" />}

      <section className="band tint" id="services">
        <h2>Our medical coding services</h2>
        <p className="lead">From a single audit to ongoing coding, for provider groups, risk adjustment programs, billing companies and in-house teams.</p>
        <Services />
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

      <section className="band join">
        <div>
          <h2>Join us</h2>
          <p>Are you a medical coder or auditor? Work with us remotely from anywhere in India.</p>
        </div>
        <Link className="btn" href="/careers/">See careers</Link>
      </section>
    </>
  );
}
