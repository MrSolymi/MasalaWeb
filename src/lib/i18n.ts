import { getLocale } from '#lib/paraglide/runtime.js';

export type LocalizedText = { en: string; hu: string };

export function t<T>(text: Record<'en' | 'hu', T>): T {
	return text[getLocale()] ?? text.en;
}
