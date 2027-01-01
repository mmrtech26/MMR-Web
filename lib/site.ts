export const EMAIL = 'mmrcodingservices@gmail.com';
export const SITE_URL = 'https://mmrcodingservices.in';

export const serviceGroups = [
  {
    title: 'Coding',
    items: [
      ['HCC coding', 'Our main specialty: conditions coded from what the chart supports'],
      ['Risk adjustment coding', 'Chronic conditions captured from the medical record'],
      ['ICD-10-CM coding', 'Diagnosis codes that follow the current guidelines'],
      ['CPT and HCPCS coding', 'Procedure and service codes'],
      ['General medical coding', 'Extra capacity for your in-house team'],
    ],
  },
  {
    title: 'Review and audit',
    items: [
      ['Medical record review', 'Is each coded condition supported in the chart?'],
      ['Coding audit', 'A second look at charts already coded'],
      ['Documentation gap analysis', 'Missing or unclear detail that blocks a code'],
      ['Quality checking', 'A review of coded work before it goes out'],
    ],
  },
  {
    title: 'Revenue cycle and team',
    items: [
      ['Denial management support', 'Coding-related denials, and how to avoid repeats'],
      ['Revenue cycle support', 'Coding that fits your wider billing workflow'],
      ['Provider documentation support', 'Plain feedback that helps providers document fully'],
      ['Training and hiring support', 'Help building HCC and risk adjustment teams'],
    ],
  },
] as const;

export const clients = [
  { name: 'Provider groups and clinics', need: 'Practices that need accurate diagnosis coding and useful feedback on their notes.', services: ['HCC coding', 'ICD-10-CM coding', 'Provider documentation support'] },
  { name: 'Risk adjustment programs', need: 'Teams responsible for capturing and recapturing chronic conditions each year.', services: ['Risk adjustment coding', 'Medical record review', 'Documentation gap analysis'] },
  { name: 'Billing and RCM companies', need: 'Companies that need coding and quality checks behind their own service.', services: ['General medical coding', 'Quality checking', 'Denial management support'] },
  { name: 'In-house coding teams', need: 'Departments with a backlog, an audit coming up or new coders to train.', services: ['General medical coding', 'Coding audit', 'Training and hiring support'] },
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
