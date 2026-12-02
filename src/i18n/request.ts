import { getRequestConfig } from 'next-intl/server';
import { routing } from './routing';

export default getRequestConfig(async ({requestLocale}) => {
  let resolvedLocale = await requestLocale;

  if (!resolvedLocale || !(routing.locales as readonly string[]).includes(resolvedLocale)) {
    resolvedLocale = routing.defaultLocale;
  }

  let messages;
  try {
    messages = (await import(`@/messages/${resolvedLocale}.json`)).default;
  } catch {
    messages = (await import('@/messages/en.json')).default;
  }

  return {
    locale: resolvedLocale,
    messages,
    timeZone: 'Asia/Kolkata'
  };
});

