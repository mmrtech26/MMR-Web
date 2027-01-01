// One page per main search topic. `service` must match a name in serviceGroups (lib/site.ts).
export type ServicePage = {
  slug: string; name: string; service: string; title: string; description: string; h1: string; intro: string;
  sections: { h: string; p?: string[]; list?: [string, string][] }[];
  faqs: [string, string][];
  related: string[];
};

export const servicePages: ServicePage[] = [
  {
    slug: 'hcc-coding-services', name: 'HCC coding services', service: 'HCC coding',
    title: 'HCC Coding Services (CMS-HCC V28) | MMR Coding Services',
    description: 'HCC coding services for Medicare Advantage groups, ACOs and risk-bearing providers. Every condition is coded from the chart, checked by a second coder and mapped to CMS-HCC V28.',
    h1: 'HCC coding services for risk-bearing providers and plans',
    intro: 'We read the chart, code the conditions the provider documented and map them to the CMS-HCC V28 model. If a condition is mentioned but not supported, you hear about it instead of finding it in an audit.',
    sections: [
      { h: 'What you get', list: [
        ['Coded charts', 'ICD-10-CM codes with the matching V28 HCC, the date of service and the provider for each one.'],
        ['The supporting words', 'Where in the note each condition is documented, so your team can check any code quickly.'],
        ['A query list', 'Conditions that need a clearer note, such as depression without severity or kidney disease without a stage.'],
        ['A second review', 'A different person checks the work before it is delivered.'],
      ] },
      { h: 'How V28 changes the work', p: [
        'V28 is now the only CMS-HCC model used for most Medicare Advantage risk scores. It has 115 payment categories, and many diagnoses that counted under V24 no longer do.',
        'Specificity matters more as a result. “Chronic kidney disease, stage 3b” maps to HCC 328. “Chronic kidney disease” with no stage maps to nothing.',
      ] },
      { h: 'What we will not do', p: [
        'We do not code from a problem list alone, from a lab value or from a medication. We also report codes that should be removed, not only codes that could be added. A review that only ever adds codes is a compliance risk for you.',
      ] },
    ],
    faqs: [
      ['Which HCC models do you code for?', 'CMS-HCC V28 for Medicare Advantage and ACO work. If you need another model, such as RxHCC or HHS-HCC, tell us in your inquiry so we can confirm before you plan around it.'],
      ['Can we test the quality first?', 'Yes. Send a small pilot batch, compare our codes with your own and decide from the results.'],
      ['How is pricing set?', 'By chart volume, chart length and turnaround. Send us those three and we will reply with a proposal.'],
    ],
    related: ['risk-adjustment-coding-services', 'medical-chart-review-services', 'medical-coding-audit-services'],
  },
  {
    slug: 'risk-adjustment-coding-services', name: 'Risk adjustment coding services', service: 'Risk adjustment coding',
    title: 'Risk Adjustment Coding Services | MMR Coding Services',
    description: 'Risk adjustment coding services: retrospective, concurrent and prospective chart review for Medicare Advantage and ACO programs, ready for the CMS 2027 rules on unlinked chart reviews.',
    h1: 'Risk adjustment coding services, before and after the visit',
    intro: 'Risk scores start again every year. We help you capture the chronic conditions your patients still have, from notes that will stand up to review.',
    sections: [
      { h: 'Three points where we can help', list: [
        ['Before the visit (prospective)', 'We review past records and list conditions the provider may want to assess at the next appointment.'],
        ['After the visit, before the claim (concurrent)', 'We check that the codes match the note while the provider can still correct the record.'],
        ['After the claim (retrospective)', 'We review past charts to find conditions that were missed and codes that should be deleted.'],
      ] },
      { h: 'What changed for 2027', p: [
        'For 2027 risk scores, CMS no longer counts diagnoses from unlinked chart review records, meaning chart reviews that are not tied to a specific encounter. There is an exception for members who switch from one Medicare Advantage organization to another. Diagnoses from audio-only visits are excluded too.',
        'In practice, each diagnosis found in a chart review needs to point back to the visit it came from. We record the date of service and provider with every code, so your team can link it.',
      ] },
      { h: 'Who this is for', p: ['Medicare Advantage provider groups, accountable care organizations, management services organizations, and risk adjustment vendors that need extra coders.'] },
    ],
    faqs: [
      ['What is the difference between risk adjustment coding and HCC coding?', 'Risk adjustment is the payment method. HCCs are the condition categories used to calculate it. HCC coding is the work of assigning the diagnosis codes that map to those categories.'],
      ['Why do chronic conditions have to be coded every year?', 'CMS calculates a new risk score each year from the diagnoses reported in the year before. A condition that is not documented and coded that year drops out of the score.'],
      ['Do you work with PACE organizations?', 'Tell us about your program first. PACE risk scores are calculated differently, and the 2027 rule on unlinked chart reviews does not apply to PACE.'],
    ],
    related: ['hcc-coding-services', 'medical-chart-review-services', 'medical-coding-audit-services'],
  },
  {
    slug: 'medical-coding-audit-services', name: 'Medical coding audit services', service: 'Coding audit',
    title: 'Medical Coding Audit Services | MMR Coding Services',
    description: 'Independent medical coding audit services for provider groups, billing companies and coding teams. Find unsupported codes, missed conditions and repeat errors before an outside auditor does.',
    h1: 'Medical coding audit services that show you what to fix',
    intro: 'We recode a sample of your charts without looking at the original codes, then compare. You see what was right, what was missed and what the record does not support.',
    sections: [
      { h: 'What the audit report shows', list: [
        ['Unsupported codes', 'Codes with no matching documentation. These carry the most risk.'],
        ['Missed codes', 'Conditions that were documented and could have been coded.'],
        ['Wrong specificity', 'Codes that are close, but miss the stage, type, side or episode in the note.'],
        ['Patterns', 'The same error by provider, coder or condition, so training goes where it is needed.'],
      ] },
      { h: 'When an audit makes sense', list: [
        ['Before you change vendors', 'Get a baseline of current quality.'],
        ['When new coders start', 'Check their work early, while habits are forming.'],
        ['Ahead of a payer or RADV audit', 'In a RADV audit, CMS checks that submitted diagnoses are supported by the medical record. It is better to find the gaps first.'],
      ] },
      { h: 'How accuracy is measured', p: ['We agree the method with you at the start: what counts as an error, how charts are sampled and who settles a disagreement. Accuracy percentages mean little without those three answers.'] },
    ],
    faqs: [
      ['How many charts do you need to audit?', 'It depends on the number of providers and coders and on what you want to learn. We suggest a sample size once we know those.'],
      ['Do you audit HCC and risk adjustment coding?', 'Yes. HCC coding is our main specialty, so it is where our audits go deepest.'],
      ['Will you recode charts we already billed?', 'We report what we find. Corrections, refunds and resubmissions are decisions for you and your compliance team.'],
    ],
    related: ['hcc-coding-services', 'medical-chart-review-services', 'icd-10-cpt-coding-services'],
  },
  {
    slug: 'medical-chart-review-services', name: 'Medical chart review services', service: 'Medical record review',
    title: 'Medical Chart Review Services for Coding | MMR Coding Services',
    description: 'Medical chart and record review services for coding and risk adjustment. We confirm which conditions the documentation supports and list the gaps for providers to clarify.',
    h1: 'Medical chart review services for coding and risk adjustment',
    intro: 'A chart can mention a condition many times and still not support a code. We review the medical record visit by visit and tell you which conditions stand, which don’t, and what is missing.',
    sections: [
      { h: 'What we look for in each record', list: [
        ['A valid visit', 'The right patient, a date of service, an accepted provider type and a signature with credentials.'],
        ['A clear diagnosis', 'The provider names the condition. Coders cannot infer it from a lab result or a drug.'],
        ['Evidence of care', 'Signs that the condition was monitored, evaluated, assessed or treated at that visit.'],
        ['Enough detail', 'Stage, severity, type and cause, where the code needs them.'],
      ] },
      { h: 'Documentation gaps, in plain words', p: [
        'For each gap we write what the note says, what is unclear and what the provider would need to document. Our questions are neutral. They never suggest a diagnosis or mention payment.',
      ] },
      { h: 'Coding reviews only', p: ['We review records for coding and risk adjustment. We do not prepare medical record summaries for lawyers, injury claims or court cases.'] },
    ],
    faqs: [
      ['What is MEAT in chart review?', 'MEAT stands for monitor, evaluate, assess and treat. It is a common industry checklist for showing that a condition was actually addressed at a visit. It is not itself a CMS rule.'],
      ['Can you work inside our EHR?', 'That is usually the simplest way. You give us limited access and the records stay in your system.'],
      ['Do you review scanned or handwritten records?', 'Tell us roughly what share of your charts are scanned or handwritten. It affects turnaround, so we include it in the proposal.'],
    ],
    related: ['risk-adjustment-coding-services', 'medical-coding-audit-services', 'hcc-coding-services'],
  },
  {
    slug: 'icd-10-cpt-coding-services', name: 'ICD-10 and CPT coding services', service: 'ICD-10-CM coding',
    title: 'ICD-10 and CPT Coding Services | MMR Coding Services',
    description: 'ICD-10-CM, CPT and HCPCS coding services for clinics, billing companies and in-house teams that need extra coding capacity or help with coding-related denials.',
    h1: 'ICD-10, CPT and HCPCS coding services',
    intro: 'Use us for a backlog, for cover while you hire, or as the coding step behind your billing service. Diagnosis and procedure codes are checked together, because payers check them together.',
    sections: [
      { h: 'What we code', list: [
        ['ICD-10-CM', 'Diagnosis codes at the highest level of detail the note supports, updated for each yearly release on October 1.'],
        ['CPT', 'Office visits and procedures, including the modifiers they need.'],
        ['HCPCS', 'Supplies, drugs and services that CPT does not cover.'],
      ] },
      { h: 'Help with coding-related denials', p: [
        'Some denials start with the code: a diagnosis that does not support the procedure, a missing modifier, or an unspecified code the payer will not accept. We review those claims, explain the cause and point out what to change so it does not repeat.',
      ] },
      { h: 'Working with billing companies', p: ['If you run a billing or revenue cycle company, we can code in the background as part of your service. You keep the client relationship.'] },
    ],
    faqs: [
      ['Which specialties do you cover?', 'Tell us your specialty and typical volume. If it is not one we can staff well, we will say so.'],
      ['Do you also submit claims?', 'No. We do the coding and the coding side of denial review. Claims and payment posting stay with you or your billing company.'],
      ['When do ICD-10-CM codes change?', 'The main update takes effect every October 1, and there can be a smaller one on April 1.'],
    ],
    related: ['medical-coding-audit-services', 'medical-coding-outsourcing-india', 'hcc-coding-services'],
  },
  {
    slug: 'medical-coding-outsourcing-india', name: 'Medical coding outsourcing to India', service: 'General medical coding',
    title: 'Medical Coding Outsourcing to India | MMR Coding Services',
    description: 'Thinking of outsourcing medical coding to India? What to check first: offshore contract rules, patient data access, quality measurement and time zones, and how MMR Coding Services works.',
    h1: 'Medical coding outsourcing to India: what to check first',
    intro: 'Outsourcing can clear a backlog and give you coders when volumes rise. It also puts patient data and your compliance record in someone else’s hands. Here is what to ask any company, including us.',
    sections: [
      { h: 'Questions to settle before you sign', list: [
        ['Do your contracts allow offshore work?', 'Some payer contracts and state Medicaid programs restrict or ban it, and Medicare Advantage organizations have to report offshore subcontractors that handle patient data. Check this first.'],
        ['Will they sign a business associate agreement?', 'It is required under HIPAA before you share protected health information with a vendor.'],
        ['Where will the records be?', 'Working inside your own system, with access you control, is safer than sending files.'],
        ['How is accuracy measured?', 'Ask for the method, not just a percentage. Then test it on your own charts.'],
        ['Who does the work?', 'Ask whether coding is passed on to another company.'],
      ] },
      { h: 'How the time difference works', p: ['India is 9.5 to 10.5 hours ahead of US Eastern time, depending on the season. Charts sent at the end of your day can be worked on overnight. Plan a fixed weekly call for questions, since the working days barely overlap.'] },
      { h: 'How we work', p: [
        'MMR Coding Services is a new company, and our team works remotely across India. We sign a business associate agreement before any patient data is shared, we prefer to work in your EHR, and we start with a pilot batch so you can judge the quality yourself.',
      ] },
    ],
    faqs: [
      ['Is it legal to outsource US medical coding to India?', 'HIPAA does not ban it, but your payer contracts or state rules might. Check those, and ask your compliance adviser, before sending any records.'],
      ['How much does it cost?', 'It depends on chart type, volume and turnaround. Ask for a price per chart or per hour, and what quality review is included.'],
      ['How do we start?', 'With a short call and a small pilot batch. You compare our coding with yours before committing to more.'],
    ],
    related: ['hcc-coding-services', 'icd-10-cpt-coding-services', 'medical-coding-audit-services'],
  },
];
