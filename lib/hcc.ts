import data from '@/data/hcc-v28.json';

export type Hcc = { n: number; label: string; over: number[]; codes: [string, string][]; factor: number };
export const hccs = data as unknown as Hcc[];
export const hccPath = (n: number) => `/hcc-v28-codes/hcc-${n}/`;
export const mappedCodes = new Set(hccs.flatMap((h) => h.codes.map((c) => c[0]))).size;
