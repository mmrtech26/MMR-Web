import Link from 'next/link';
import Ask from '@/components/Ask';
import Crumbs from '@/components/Crumbs';
import { hccs, mappedCodes } from '@/lib/hcc';
import { JsonLd, meta, organization } from '@/lib/seo';
import { SITE_URL } from '@/lib/site';

const path = '/what-is-hcc-coding/';
const title = 'What Is HCC Coding? Meaning, Examples and V28 Rules';
const description = 'HCC coding explained in plain words: what Hierarchical Condition Categories are, how they affect Medicare payment, real ICD-10 examples, and the V28 rules for 2027.';
export const metadata = meta(title, description, path);

const weight = (n: number) => hccs.find((h) => h.n === n)!.factor;

export default function Guide() {
  return (
    <>
      <JsonLd data={{ '@type': 'Article', headline: 'What is HCC coding?', description, url: SITE_URL + path, datePublished: '2027-01-01', dateModified: '2027-01-01', author: { '@type': 'Organization', name: organization.name, url: organization.url }, publisher: { '@id': organization['@id'], '@type': 'Organization', name: organization.name }, image: `${SITE_URL}/images/og.png` }} />
      <section className="sub-hero">
        <Crumbs items={[['What is HCC coding?', path]]} />
        <h1>What is HCC coding?</h1>
        <p>HCC stands for Hierarchical Condition Category. HCC coding means assigning diagnosis codes that group a patient’s serious and long-term conditions into categories, which Medicare uses to estimate the cost of their care.</p>
      </section>
      <div className="band sections">
        <section>
          <h2>How it works</h2>
          <div>
            <p>A provider sees the patient and documents each condition. A coder turns that documentation into ICD-10-CM codes. Some of those codes belong to an HCC, and each HCC has a weight.</p>
            <p>The weights are added to a figure based on age, sex and other factors to give a risk score. A higher score means the patient is expected to need more care, so a Medicare Advantage plan is paid more to cover them.</p>
            <p>In the current model, V28, {mappedCodes.toLocaleString('en-US')} ICD-10-CM codes map to {hccs.length} categories. <Link href="/hcc-v28-codes/">Look up a code</Link> to see where it falls.</p>
          </div>
        </section>
        <section>
          <h2>Examples</h2>
          <div>
            <table className="codes-table">
              <thead><tr><th>What the note says</th><th>Code</th><th>HCC</th><th>Weight</th></tr></thead>
              <tbody>
                {([['Type 2 diabetes with diabetic chronic kidney disease', 'E11.22', 37], ['Chronic systolic heart failure', 'I50.22', 226], ['COPD', 'J44.9', 280]] as const).map(([t, c, n]) => <tr key={c}><td>{t}</td><td><code>{c}</code></td><td><Link href={`/hcc-v28-codes/hcc-${n}/`}>{n}</Link></td><td>{weight(n).toFixed(3)}</td></tr>)}
                <tr><td>Chronic kidney disease, no stage given</td><td><code>N18.9</code></td><td>None</td><td>None</td></tr>
              </tbody>
            </table>
            <p>Weights are for a patient aged 65 or over who lives in the community and does not have Medicaid. The last row shows why detail matters: with “stage 3b” in the note, the code becomes N18.32 and maps to HCC 328.</p>
          </div>
        </section>
        <section>
          <h2>What “hierarchical” means</h2>
          <div><p>Related conditions are ranked by severity, and only the most severe one counts. A patient on long-term insulin (HCC 38) who also has diabetes with complications (HCC 37) is counted once, in HCC 37.</p></div>
        </section>
        <section>
          <h2>Why it matters</h2>
          <div>
            <p>If conditions are missed, the plan or provider group has less money to care for patients who need more. If conditions are coded without support in the record, the money may have to be paid back after an audit.</p>
            <p>Risk scores also start again each year. A chronic condition has to be seen, documented and coded every year to keep counting.</p>
          </div>
        </section>
        <section>
          <h2>Basic HCC coding rules</h2>
          <div>
            <dl>
              <div><dt>The provider has to name the condition</dt><dd>A coder cannot work it out from a lab value or a medication.</dd></div>
              <div><dt>It has to come from a qualifying visit</dt><dd>That means an accepted type of visit and provider, with a signed note.</dd></div>
              <div><dt>The note should show the condition was addressed</dt><dd>Many teams use MEAT as a checklist: monitored, evaluated, assessed or treated.</dd></div>
              <div><dt>“Possible” is not enough</dt><dd>In outpatient care, uncertain diagnoses are not coded as if they were confirmed.</dd></div>
              <div><dt>Past conditions are coded as history</dt><dd>A cancer treated years ago, with no current disease or treatment, gets a history code.</dd></div>
            </dl>
          </div>
        </section>
        <section>
          <h2>What is new for 2027</h2>
          <div>
            <p>CMS is keeping the V28 model for Medicare Advantage in 2027. It no longer counts diagnoses from audio-only visits, or from chart review records that are not linked to a specific visit. Members who change Medicare Advantage organizations are an exception to the chart review rule.</p>
            <p className="source">Source: <a href="https://www.cms.gov/newsroom/fact-sheets/2027-medicare-advantage-part-d-rate-announcement">CMS 2027 Medicare Advantage and Part D Rate Announcement</a></p>
          </div>
        </section>
        <section>
          <h2>Read next</h2>
          <ul className="links">
            <li><Link href="/hcc-v28-codes/">V28 HCC codes list and lookup</Link></li>
            <li><Link href="/hcc-coding-services/">HCC coding services</Link></li>
            <li><Link href="/risk-adjustment-coding-services/">Risk adjustment coding services</Link></li>
          </ul>
        </section>
      </div>
      <Ask title="Want help with HCC coding?" service="HCC coding" />
    </>
  );
}
