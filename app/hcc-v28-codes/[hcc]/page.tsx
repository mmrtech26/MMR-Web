import Link from 'next/link';
import Ask from '@/components/Ask';
import Crumbs from '@/components/Crumbs';
import { hccPath, hccs } from '@/lib/hcc';
import { meta } from '@/lib/seo';

type Props = { params: Promise<{ hcc: string }> };
export const dynamicParams = false;
export const generateStaticParams = () => hccs.map((h) => ({ hcc: `hcc-${h.n}` }));
const find = async (params: Props['params']) => { const { hcc } = await params; return hccs.find((h) => `hcc-${h.n}` === hcc)!; };
const count = (n: number) => `${n} ICD-10-CM ${n === 1 ? 'code' : 'codes'}`;

export async function generateMetadata({ params }: Props) {
  const h = await find(params);
  return meta(`HCC ${h.n} (V28): ${h.label} ICD-10 Codes`, `${count(h.codes.length)} in CMS-HCC V28 category ${h.n}, ${h.label}, for payment year 2027, with the category's weight and hierarchy.`, hccPath(h.n));
}

const Links = ({ list }: { list: typeof hccs }) => <ul className="links">{list.map((x) => <li key={x.n}><Link href={hccPath(x.n)}>HCC {x.n}</Link> {x.label}</li>)}</ul>;

export default async function Category({ params }: Props) {
  const h = await find(params);
  const i = hccs.indexOf(h);
  const under = hccs.filter((x) => h.over.includes(x.n));
  const above = hccs.filter((x) => x.over.includes(h.n));
  return (
    <>
      <section className="sub-hero">
        <Crumbs items={[['V28 HCC codes', '/hcc-v28-codes/'], [`HCC ${h.n}`, hccPath(h.n)]]} />
        <h1>HCC {h.n}: {h.label}</h1>
        <p>{count(h.codes.length)} {h.codes.length === 1 ? 'maps' : 'map'} to this CMS-HCC V28 category for payment year 2027. Its weight is {h.factor.toFixed(3)} for a patient aged 65 or over who lives in the community and does not have Medicaid.</p>
        <div className="acts"><Link className="btn mark" href="/hcc-v28-codes/">Look up another code</Link></div>
      </section>
      <section className="band">
        {(under.length > 0 || above.length > 0) && (
          <div className="hier">
            {above.length > 0 && <div><h2>Replaced by</h2><p>If the patient also has one of these, HCC {h.n} is not counted.</p><Links list={above} /></div>}
            {under.length > 0 && <div><h2>Takes priority over</h2><p>When HCC {h.n} is present, these are not counted as well.</p><Links list={under} /></div>}
          </div>
        )}
        <h2>ICD-10-CM codes in HCC {h.n}</h2>
        <table className="codes-table two">
          <thead><tr><th>Code</th><th>Description</th></tr></thead>
          <tbody>{h.codes.map(([c, t]) => <tr key={c}><td><code>{c}</code></td><td>{t}</td></tr>)}</tbody>
        </table>
        <p className="source">Source: CMS 2027 Midyear/Final ICD-10-CM Mappings and V28 model software, from <a href="https://www.cms.gov/medicare/payment/medicare-advantage-rates-statistics/risk-adjustment">CMS risk adjustment</a>. The medical record has to support any code you report.</p>
        <nav className="next" aria-label="Other categories">
          {hccs[i - 1] && <Link href={hccPath(hccs[i - 1].n)}>Previous: HCC {hccs[i - 1].n}</Link>}
          {hccs[i + 1] && <Link href={hccPath(hccs[i + 1].n)}>Next: HCC {hccs[i + 1].n}</Link>}
        </nav>
      </section>
      <Ask title="Need charts coded to V28?" service="HCC coding" />
    </>
  );
}
