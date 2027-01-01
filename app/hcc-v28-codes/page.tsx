import Link from 'next/link';
import Ask from '@/components/Ask';
import CodeLookup from '@/components/CodeLookup';
import Crumbs from '@/components/Crumbs';
import { hccPath, hccs, mappedCodes } from '@/lib/hcc';
import { meta } from '@/lib/seo';

const total = mappedCodes.toLocaleString('en-US');
export const metadata = meta(
  'V28 HCC Codes List 2027 and ICD-10 Lookup | MMR Coding Services',
  `Free CMS-HCC V28 lookup for payment year 2027. Search ${total} ICD-10-CM codes, or browse all ${hccs.length} HCC categories with their codes, weights and hierarchies.`,
  '/hcc-v28-codes/',
);

export default function Lookup() {
  return (
    <>
      <section className="sub-hero">
        <Crumbs items={[['V28 HCC codes', '/hcc-v28-codes/']]} />
        <h1>V28 HCC codes list and ICD-10 lookup</h1>
        <p>Check whether a diagnosis code counts in the CMS-HCC V28 model. Covers {total} ICD-10-CM codes in {hccs.length} categories, for payment year 2027.</p>
        <CodeLookup />
      </section>
      <section className="band">
        <h2>All {hccs.length} V28 HCC categories</h2>
        <p className="lead">Select a category to see its ICD-10-CM codes. Weight is the CMS relative factor for a patient aged 65 or over who lives in the community and does not have Medicaid.</p>
        <table className="codes-table cats">
          <thead><tr><th>HCC</th><th>Category</th><th>Codes</th><th>Weight</th></tr></thead>
          <tbody>{hccs.map((h) => <tr key={h.n}><td><Link href={hccPath(h.n)}>HCC {h.n}</Link></td><td>{h.label}</td><td>{h.codes.length}</td><td>{h.factor.toFixed(3)}</td></tr>)}</tbody>
        </table>
        <Source />
      </section>
      <Ask title="Need charts coded to V28?" service="HCC coding" />
    </>
  );
}

function Source() {
  return <p className="source">Source: CMS 2027 Midyear/Final ICD-10-CM Mappings and V28 model software, from <a href="https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment">CMS risk adjustment</a>. A code being on this list does not mean it can be reported. The medical record has to support it.</p>;
}
