import Crumbs from '@/components/Crumbs';
import { meta } from '@/lib/seo';
import { EMAIL } from '@/lib/site';

export const metadata = meta(
  'Medical Coding Careers, Remote in India | MMR Coding Services',
  'Join MMR Coding Services and work remotely from anywhere in India. HCC, risk adjustment, ICD-10-CM and CPT coders and coding auditors can apply by email with an updated CV.',
  '/careers/',
);

const subject = 'Job application: [role]';
const body = `Hello,

I would like to apply to MMR Coding Services. My updated CV is attached.

Full name:
Role I am applying for:
Years of coding experience:
Certifications (CPC, CRC, CCS or other):
City and state:
Phone number:
Notice period:
`;
const apply = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

const roles = [
  ['HCC and risk adjustment coders', 'You review charts, code the conditions the documentation supports and know the CMS-HCC V28 model.'],
  ['ICD-10-CM and CPT coders', 'You code diagnoses, visits and procedures, and follow the official guidelines closely.'],
  ['Coding auditors and quality reviewers', 'You check other coders’ work and explain corrections clearly and politely.'],
];
const send = [
  ['Your updated CV', 'Attach it as a PDF or Word file.'],
  ['The role you want', 'Put it in the subject line so the right person sees it.'],
  ['Your experience', 'Years of coding, the specialties you know and any certifications, such as CPC, CRC or CCS.'],
  ['Your availability', 'Your city and state, phone number and notice period.'],
];
const List = ({ items }: { items: string[][] }) => <dl>{items.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>;

export default function Careers() {
  return (
    <>
      <section className="sub-hero">
        <Crumbs items={[['Careers', '/careers/']]} />
        <h1>Join our medical coding team</h1>
        <p>Work remotely from anywhere in India, on coding that gets read carefully and checked properly. To apply, email us your updated CV.</p>
        <div className="acts"><a className="btn mark" href={apply}>Apply by email</a></div>
      </section>
      <div className="band sections">
        <section><h2>Who we would like to hear from</h2><List items={roles} /></section>
        <section><h2>What to send</h2><List items={send} /></section>
        <section>
          <h2>How to apply</h2>
          <div>
            <p>Send your CV to <a className="apply-mail" href={apply}>{EMAIL}</a>. The link opens your email app with the details to fill in. Remember to attach your CV before you send it.</p>
            <p>Please don’t send patient records or samples from real charts. We never ask applicants for money.</p>
          </div>
        </section>
      </div>
    </>
  );
}
