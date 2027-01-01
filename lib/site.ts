export const EMAIL = 'mmrcodingservices@gmail.com';
export const SITE_URL = 'https://mmrcodingservices.in';

// `page` links a service to its own page in lib/services.ts
export type Service = { name: string; text: string; includes: string; page?: string };

export const mainService = {
  name: 'HCC coding',
  text: 'Our main specialty. We review each chart for Hierarchical Condition Categories and code the chronic and serious conditions the documentation supports, so the risk score reflects how sick the patient really is.',
  includes: [
    'Review of past charts and upcoming visits',
    'CMS-HCC V28 category for every code',
    'Where each condition appears in the record',
    'Unsupported codes to remove, and questions for providers',
  ],
  page: 'hcc-coding-services',
};

export const serviceGroups: { title: string; text: string; items: Service[] }[] = [
  {
    title: 'Coding',
    text: 'Turning the provider’s notes into complete, accurate codes.',
    items: [
      { name: 'Risk adjustment coding', text: 'We capture the conditions that affect a patient’s risk score in Medicare Advantage and ACO programs, and check that chronic conditions are documented again each year.', includes: 'yearly recapture lists, date of service and provider for each diagnosis, codes to delete', page: 'risk-adjustment-coding-services' },
      { name: 'ICD-10-CM coding', text: 'Diagnosis coding at the highest level of detail the note supports, following the official guidelines and each October update.', includes: 'code selection, sequencing, side, stage and severity', page: 'icd-10-cpt-coding-services' },
      { name: 'CPT and HCPCS coding', text: 'Codes for visits, procedures, drugs and supplies, checked against the diagnosis codes so the claim is consistent.', includes: 'office visit levels, procedures, modifiers, drugs and supplies', page: 'icd-10-cpt-coding-services' },
      { name: 'General medical coding', text: 'Extra coders when your in-house team has a backlog, an open position or more charts than usual. We follow your coding policies.', includes: 'backlog clearing, overflow work, cover for staff leave', page: 'medical-coding-outsourcing-india' },
    ],
  },
  {
    title: 'Review and audit',
    text: 'Finding problems in the chart or the coding before a payer does.',
    items: [
      { name: 'Medical record review', text: 'A visit-by-visit read of the chart to confirm that each condition is clearly documented and was addressed by the provider.', includes: 'signature and date checks, support for each diagnosis, missing records', page: 'medical-chart-review-services' },
      { name: 'Coding audit', text: 'We recode a sample of charts without seeing the original codes, then compare the two and explain every difference.', includes: 'missed and unsupported codes, results by coder or provider, training advice', page: 'medical-coding-audit-services' },
      { name: 'Documentation gap analysis', text: 'We find conditions that can’t be coded fully because a detail is missing, such as the stage of kidney disease or the type of heart failure.', includes: 'gap list by provider, neutral questions to send, common patterns', page: 'medical-chart-review-services' },
      { name: 'Quality checking', text: 'A second review of finished coding before it goes to billing or a health plan, whether we coded it or your team did.', includes: 'accuracy check, consistency between coders, corrections with reasons' },
    ],
  },
  {
    title: 'Revenue cycle and team support',
    text: 'Helping the people before and after the coding step.',
    items: [
      { name: 'Denial management support', text: 'We review claims that were denied because of coding, find the cause and show how to stop it happening again.', includes: 'denial reason review, corrected codes for your team to resubmit, repeat-issue report', page: 'icd-10-cpt-coding-services' },
      { name: 'Revenue cycle support', text: 'Coding that fits between your providers and your billing team, with turnaround matched to your claim schedule.', includes: 'code review before billing, queries on unclear charts, regular status updates' },
      { name: 'Provider documentation support', text: 'Short, practical feedback that helps providers write notes that fully support the care they gave.', includes: 'examples from their own charts, tips by condition, follow-up review' },
      { name: 'Training and hiring support', text: 'For teams building their own HCC and risk adjustment skills, or looking for coders who already have them.', includes: 'HCC basics, V28 rules, practice cases, skill checks for candidates' },
    ],
  },
];

export const serviceNames = [mainService.name, ...serviceGroups.flatMap((g) => g.items.map((s) => s.name))];

export const clients = [
  { name: 'Provider groups and clinics', need: 'Practices that need accurate diagnosis coding and useful feedback on their notes.', services: 'HCC coding, ICD-10-CM coding and provider documentation support', page: 'hcc-coding-services' },
  { name: 'Risk adjustment programs', need: 'Teams responsible for capturing and recapturing chronic conditions each year.', services: 'Risk adjustment coding, medical record review and documentation gap analysis', page: 'risk-adjustment-coding-services' },
  { name: 'Billing and RCM companies', need: 'Companies that need coding and quality checks behind their own service.', services: 'Medical coding, quality checking and denial management support', page: 'icd-10-cpt-coding-services' },
  { name: 'In-house coding teams', need: 'Departments with a backlog, an audit coming up or new coders to train.', services: 'Extra coding capacity, coding audits and training support', page: 'medical-coding-audit-services' },
];

// HCC numbers checked against the CMS 2026 Final ICD-10-CM Mappings (CMS-HCC V28).
export type Finding = { before?: string; phrase: string; after?: string; code: string; label: string; result: string; query?: boolean };
export const notes: { tab: string; findings: Finding[] }[] = [
  {
    tab: 'Diabetes and kidney',
    findings: [
      { phrase: 'Type 2 diabetes with diabetic chronic kidney disease', after: '. A1c 8.1%.', code: 'E11.22', label: 'Type 2 diabetes with diabetic CKD', result: 'HCC 37' },
      { phrase: 'CKD stage 3b', after: ', eGFR 38. Repeat labs in 3 months.', code: 'N18.32', label: 'Chronic kidney disease, stage 3b', result: 'HCC 328' },
      { before: 'Continue ', phrase: 'insulin glargine, long term', after: '.', code: 'Z79.4', label: 'Long-term use of insulin', result: 'HCC 38, already covered by HCC 37' },
      { phrase: 'Depression', after: ', stable on sertraline.', code: 'F32.A', label: 'Depression, unspecified', result: 'Ask provider: episode and severity', query: true },
    ],
  },
  {
    tab: 'Heart',
    findings: [
      { phrase: 'Chronic systolic heart failure', after: ', EF 30%. Continue carvedilol.', code: 'I50.22', label: 'Chronic systolic heart failure', result: 'HCC 226' },
      { phrase: 'Permanent atrial fibrillation', after: ', rate controlled.', code: 'I48.21', label: 'Permanent atrial fibrillation', result: 'HCC 238' },
      { before: 'Continue ', phrase: 'apixaban, long term', after: '.', code: 'Z79.01', label: 'Long-term use of anticoagulants', result: 'No HCC' },
      { phrase: 'Chronic kidney disease', after: ', eGFR 41. Avoid NSAIDs.', code: 'N18.9', label: 'CKD, unspecified', result: 'Ask provider: stage', query: true },
    ],
  },
  {
    tab: 'Lungs',
    findings: [
      { phrase: 'COPD', after: ', no flare since last visit. Continue tiotropium.', code: 'J44.9', label: 'COPD, unspecified', result: 'HCC 280' },
      { phrase: 'Chronic respiratory failure with hypoxia', after: '.', code: 'J96.11', label: 'Chronic respiratory failure with hypoxia', result: 'HCC 213' },
      { before: 'Uses ', phrase: 'home oxygen, 2 L', after: ' at all times.', code: 'Z99.81', label: 'Dependence on supplemental oxygen', result: 'No HCC' },
      { phrase: 'Weight loss', after: ', BMI 17.8. Dietitian referral.', code: 'R63.4', label: 'Abnormal weight loss', result: 'Ask provider: cause', query: true },
    ],
  },
];

export const anatomy = [
  { code: 'S52.521A', parts: [['S52', 'Fracture of the forearm'], ['5', 'Lower end of the radius'], ['2', 'Torus (buckle) fracture'], ['1', 'Right arm'], ['A', 'Active treatment, closed fracture']] },
  { code: 'E11.22', parts: [['E11', 'Type 2 diabetes'], ['2', 'With a kidney complication'], ['2', 'Chronic kidney disease']] },
  { code: 'I50.22', parts: [['I50', 'Heart failure'], ['2', 'Systolic'], ['2', 'Chronic']] },
];

export const choices = ['Code it', 'Ask the provider', "Don't code it"] as const;
export const cases: { line: string; answer: (typeof choices)[number]; why: string }[] = [
  { line: 'Possible COPD. Will order spirometry.', answer: "Don't code it", why: 'In an outpatient visit, a “possible” diagnosis is not coded as if it were confirmed. Code the symptoms until the provider confirms it.' },
  { line: 'Class 3 obesity, BMI 42.3. Discussed diet, referred to weight clinic.', answer: 'Code it', why: 'The provider named the condition, assessed it and acted on it. E66.813 applies, with Z68.41 for the BMI.' },
  { line: 'CKD, eGFR 41. Avoid NSAIDs.', answer: 'Ask the provider', why: 'The eGFR hints at a stage, but a coder cannot assign one from a lab value. The provider has to document it.' },
  { line: 'Breast cancer, mastectomy 2015. No current treatment, no evidence of disease.', answer: "Don't code it", why: 'This is a past cancer, so the active cancer code is wrong. Z85.3, personal history of breast cancer, is the one to use.' },
];
