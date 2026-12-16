import { de, type Dict } from './de';
import { sq } from './sq';
import type { Lang } from './config';
export * from './config';
export type { Dict };

export const dicts: Record<Lang, Dict> = { de, sq };
export const useT = (lang: Lang) => dicts[lang];
