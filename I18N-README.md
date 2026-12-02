# Multilingual i18n Implementation

Complete Next.js 15 App Router multilingual implementation using `next-intl` with support for 3 locales.

## 🌍 Supported Locales

1. **English (en)** - English - `en-US` (default)
2. **Hindi (hi)** - हिन्दी - `hi-IN`
3. **Tamil (ta)** - தமிழ் - `ta-IN`

## 📁 Project Structure

```
src/
├── i18n/
│   ├── config.ts          # Locale configuration, RTL settings
│   └── request.ts         # Server-side request handler
├── app/
│   └── [locale]/          # Locale-based routing
│       ├── layout.tsx     # Root layout with i18n, fonts, SEO
│       ├── page.tsx       # Homepage (server component)
│       ├── about/
│       │   └── page.tsx   # About page
│       └── sitemap.ts     # Locale-aware sitemap
├── components/
│   └── i18n/
│       ├── LocaleSwitcher.tsx        # Locale dropdown (client)
│       ├── Nav.tsx                   # Navigation (client)
│       ├── FooterI18n.tsx            # Footer (client)
│       └── ClientComponentExample.tsx # Demo client component
├── lib/
│   └── fonts.ts           # Noto Sans/Serif for Indic scripts
├── middleware.ts          # Locale detection & routing
messages/
├── en.json                # English translations
├── hi.json                # Hindi translations
└── ta.json                # Tamil translations
scripts/
└── check-messages.mjs     # Validates translation consistency
tests/
└── i18n.spec.ts           # Playwright E2E tests
```

## 🚀 Quick Start

### 1. Install Dependencies

```bash
npm install
```

Dependencies include:
- `next-intl@^3.26.3` - i18n framework for Next.js
- `@playwright/test@^1.49.0` - E2E testing
- Noto Sans & Noto Serif fonts (via `next/font`)

### 2. Run Development Server

```bash
npm run dev
```

Visit: `http://localhost:3000` (redirects to `/en`)

### 3. Test Different Locales

- English: `http://localhost:3000/en`
- Hindi: `http://localhost:3000/hi`
- Tamil: `http://localhost:3000/ta`

## 🔧 Development Workflows

### Adding New Translations

1. **Add keys to `messages/en.json`** (reference locale):
```json
{
  "newSection": {
    "title": "New Section",
    "description": "Description here"
  }
}
```

2. **Translate to all other locales** (`ta.json`, `hi.json`, etc.)

3. **Validate consistency**:
```bash
npm run check-messages
```

This script ensures all locales have identical key structures.

### Using Translations

#### Server Components (Recommended)
```tsx
import { getTranslations } from 'next-intl/server';

export default async function Page() {
  const t = await getTranslations('namespace');

  return <h1>{t('title')}</h1>;
}
```

#### Client Components
```tsx
'use client';
import { useTranslations } from 'next-intl';

export default function Component() {
  const t = useTranslations('namespace');

  return <h1>{t('title')}</h1>;
}
```

### Creating New Pages

All pages must be inside `app/[locale]/`:

```tsx
// app/[locale]/new-page/page.tsx
import { getTranslations, setRequestLocale } from 'next-intl/server';

export default async function NewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations('newPage');

  return <div>{t('content')}</div>;
}
```

## 🎨 Fonts & Typography

### Indic Script Support

The app uses **Noto Sans** and **Noto Serif** with full coverage for:
- Latin (English)
- Devanagari (Hindi)
- Tamil

### Font Configuration

See `src/lib/fonts.ts`:
```tsx
import { Noto_Sans, Noto_Serif } from 'next/font/google';

export const notoSans = Noto_Sans({
  subsets: ['latin', 'devanagari', 'tamil'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});
```

### CSS Variables

```css
/* Available in all components */
font-family: var(--font-noto-sans); /* body text */
font-family: var(--font-noto-serif); /* headings */
```

## 🔄 Text Direction

All supported locales (English, Hindi, Tamil) use left-to-right (LTR) text direction.

## 🔍 SEO & Metadata

### Automatic SEO Features

1. **Lang Attribute**: Each page sets correct `lang` (e.g., `ta-IN`, `ur-PK`)
2. **Dir Attribute**: RTL support for Urdu
3. **Canonical URLs**: Points to current locale version
4. **Hreflang Alternates**: All 13 locales linked for each page
5. **Sitemap**: Generated with all locale variants

### Example Metadata

```tsx
// app/[locale]/layout.tsx
export async function generateMetadata({ params }) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'metadata' });

  return {
    title: t('title'),
    description: t('description'),
    alternates: {
      languages: {
        'en': 'https://example.com/en',
        'hi': 'https://example.com/hi',
        'ta': 'https://example.com/ta',
      },
    },
  };
}
```

## 🧪 Testing

### Run Playwright Tests

```bash
# Run all tests
npm test

# Run with UI
npm run test:ui

# Run in specific browser
npx playwright test --project=chromium
```

### Test Coverage

Our tests verify:
- ✅ Locale routing (`/en`, `/hi`, `/ta`)
- ✅ Translation visibility (English, Hindi, Tamil text)
- ✅ Text direction (all locales are LTR)
- ✅ Locale switcher functionality
- ✅ SEO metadata (`lang`, canonical, hreflang)
- ✅ Client component interactivity
- ✅ About page translations

### Key Test Scenarios

```typescript
// tests/i18n.spec.ts
test('should render all locales with dir="ltr"', async ({ page }) => {
  await page.goto('/en');
  const htmlElement = page.locator('html');
  await expect(htmlElement).toHaveAttribute('dir', 'ltr');
});

test('should switch from English to Tamil', async ({ page }) => {
  await page.goto('/en');
  await page.locator('button:has-text("தமிழ்")').click();
  await expect(page).toHaveURL('/ta');
});
```

## 📝 Translation Validation

### Check Message Consistency

```bash
npm run check-messages
```

**Output:**
```
🔍 Checking message files for consistency...

Found 3 locale files:
  • en.json
  • hi.json
  • ta.json

Using en as reference (124 keys)

✓ hi.json - Perfect match!
✓ ta.json - Perfect match!
✅ All message files are consistent!
```

## 🛠️ Configuration Files

### `src/i18n/config.ts`

Central configuration for:
- List of supported locales
- Default locale
- RTL locales
- Locale display names
- Full locale codes (e.g., `ta-IN`)

### `src/middleware.ts`

Handles:
- Locale detection from `Accept-Language` header
- Automatic redirects to locale-prefixed URLs
- Excludes API routes, static files, etc.

### `next.config.ts`

Integrates `next-intl` plugin:
```ts
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

export default withNextIntl(nextConfig);
```

## 🌐 Locale Switcher

### Usage

The `LocaleSwitcher` component is included in the navigation:

```tsx
import LocaleSwitcher from '@/components/i18n/LocaleSwitcher';

<LocaleSwitcher />
```

**Features:**
- Dropdown with all 3 locales (English, हिन्दी, தமிழ்)
- Native language names
- Visual indicator for current locale
- Maintains current page path when switching
- Smooth client-side navigation

## 📊 Production Build

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Static Export

All locale pages are statically generated at build time using `generateStaticParams()`:

```tsx
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
```

## 🐛 Troubleshooting

### Issue: "locale is not valid"

**Solution:** Ensure locale is in `src/i18n/config.ts` locales array.

### Issue: Missing translations

**Solution:**
1. Check `messages/{locale}.json` exists
2. Run `npm run check-messages` to find missing keys
3. Add missing translations

### Issue: Fonts not loading for Indic scripts

**Solution:**
1. Verify font subsets in `src/lib/fonts.ts` (should include 'latin', 'devanagari', 'tamil')
2. Check font variables in layout: `${notoSans.variable}`
3. Ensure Tailwind config includes `fontFamily` custom fonts

## 📚 Resources

- [next-intl Documentation](https://next-intl-docs.vercel.app/)
- [Next.js i18n Routing](https://nextjs.org/docs/app/building-your-application/routing/internationalization)
- [Google Fonts - Noto Sans](https://fonts.google.com/noto/specimen/Noto+Sans)
- [Playwright Testing](https://playwright.dev/)

## ✨ Features Summary

- ✅ 3 locales with real translations (English, Hindi, Tamil)
- ✅ Indic font coverage (Noto Sans/Serif for Devanagari & Tamil)
- ✅ Server & client component examples
- ✅ SEO optimized (metadata, alternates, sitemap)
- ✅ Locale switcher dropdown
- ✅ Translation validation script
- ✅ Comprehensive E2E tests
- ✅ Production-ready structure
- ✅ Fully typed with TypeScript

---

**Ready to scale globally! 🚀**
