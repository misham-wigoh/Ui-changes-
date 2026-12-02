// src/i18n/routing.ts
import {defineRouting} from 'next-intl/routing';

export const routing = defineRouting({
  locales: ['en','ta','hi','te','de'],
  defaultLocale: 'en',
  localePrefix: 'never',
  domains: [
    // PROD
    { domain: 'aimarketingtechnology.com', defaultLocale: 'en', locales: ['en'] },
    { domain: 'ta.aimarketingtechnology.com', defaultLocale: 'ta', locales: ['ta'] },
    { domain: 'hi.aimarketingtechnology.com', defaultLocale: 'hi', locales: ['hi'] },
    { domain: 'te.aimarketingtechnology.com', defaultLocale: 'te', locales: ['te'] },
    { domain: 'de.aimarketingtechnology.com', defaultLocale: 'de', locales: ['de'] },

    // LOCAL (localhost subdomains)
    { domain: 'lvh.me', defaultLocale: 'en', locales: ['en'] },
    { domain: 'ta.lvh.me', defaultLocale: 'ta', locales: ['ta'] },
    { domain: 'hi.lvh.me', defaultLocale: 'hi', locales: ['hi'] },
    { domain: 'te.lvh.me', defaultLocale: 'te', locales: ['te'] },
    { domain: 'de.lvh.me', defaultLocale: 'de', locales: ['de'] }
  ]
});
