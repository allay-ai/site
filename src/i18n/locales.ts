// The languages of the front page. English lives at /, every other language at
// /<code>/. The wiki and the legal pages are English only.
//
// To add a language: add its code here, write src/i18n/<code>.tsx after en.tsx
// (the Copy type keeps it complete), and register it in src/i18n/index.ts.
// src/data/pages.ts then gives it a route, a head, and hreflang links.

export const locales = ['en', 'ru', 'es'] as const

export type Locale = (typeof locales)[number]

export const defaultLocale: Locale = 'en'

/** Each language's own name, for the switcher. */
export const localeNames: Record<Locale, string> = {
  en: 'English',
  ru: 'Русский',
  es: 'Español',
}

export function homePath(locale: Locale): string {
  return locale === defaultLocale ? '/' : `/${locale}/`
}

/** The gallery of every screenshot and recording, in each front page's language. */
export function galleryPath(locale: Locale): string {
  return `${homePath(locale)}gallery/`
}

/**
 * The pay page of a claim code from /allay link, in a language. Its own address is
 * allay.chat/pay/<code>/, which the backend hands out; /ru/pay/<code>/ and
 * /es/pay/<code>/ are the same page in the other languages. Without a code it is
 * the empty page the Worker serves for every code.
 */
export function payPath(locale: Locale, claim?: string): string {
  return `${homePath(locale)}pay/${claim ? `${encodeURIComponent(claim)}/` : ''}`
}

/** The claim code of a pay page's path, '' for /pay/ itself, or null for any other path. */
export function payClaimOf(pathname: string): string | null {
  const match = pathname.match(/^\/(?:(?:ru|es)\/)?pay\/(?:([^/]+)\/?)?$/)
  return match ? decodeURIComponent(match[1] ?? '') : null
}

/** The language a path belongs to: its first segment when that is a known code. */
export function localeOf(pathname: string): Locale {
  const first = pathname.split('/')[1]
  return (locales as readonly string[]).includes(first) ? (first as Locale) : defaultLocale
}
