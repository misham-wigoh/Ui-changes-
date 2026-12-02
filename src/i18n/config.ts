/**
 * i18n Configuration
 *
 * This file defines all supported locales, default locale, and RTL settings.
 * Supported: English (en), Hindi (hi), Tamil (ta)
 */

export type Locale =
  | 'en'  // English
  | 'hi'  // Hindi
  | 'ta'  // Tamil
  | 'de'; // German

export const locales: Locale[] = [
  'en', // English (default)
  'hi', // Hindi
  'ta', // Tamil
  'de', // German
];

export const defaultLocale: Locale = 'en';

/**
 * Locale display names in their native language
 */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  hi: 'हिन्दी',         // Hindi
  ta: 'தமிழ்',          // Tamil
  de: 'Deutsch',        // German
};

/**
 * RTL (Right-to-Left) languages
 */
export const rtlLocales: Locale[] = [];

/**
 * Check if a locale is RTL
 */
export function isRTL(locale: Locale): boolean {
  return rtlLocales.includes(locale);
}

/**
 * Get text direction for a locale
 */
export function getDirection(locale: Locale): 'ltr' | 'rtl' {
  return isRTL(locale) ? 'rtl' : 'ltr';
}

/**
 * Locale metadata for SEO
 */
export const localeMetadata: Record<Locale, {
  code: string;
  name: string;
  nativeName: string;
  territory?: string;
}> = {
  en: { code: 'en-US', name: 'English', nativeName: 'English', territory: 'US' },
  hi: { code: 'hi-IN', name: 'Hindi', nativeName: 'हिन्दी', territory: 'IN' },
  ta: { code: 'ta-IN', name: 'Tamil', nativeName: 'தமிழ்', territory: 'IN' },
  de: { code: 'de-DE', name: 'German', nativeName: 'Deutsch', territory: 'DE' },
};

/**
 * Get full locale code (e.g., 'ta-IN')
 */
export function getFullLocaleCode(locale: Locale): string {
  return localeMetadata[locale].code;
}
