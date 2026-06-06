import { getRequestConfig } from 'next-intl/server';
import { defaultLocale } from './config';

export default getRequestConfig(async ({ requestLocale }) => {
  const locale = (await requestLocale) ?? defaultLocale;

  const messages = (await import(`../../locales/${locale}/common.json`)).default;

  return { locale, messages };
});
