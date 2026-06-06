export const locales = ['am', 'en', 'om', 'ti'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'am';
