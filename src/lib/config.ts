import { SiteConfig, LocaleConfig } from '@/types'

export const siteConfig: SiteConfig = {
  title: 'Content Hub',
  description: 'A modern blog and CMS built with Next.js',
  url: 'https://content-hub.vercel.app',
  author: 'Content Hub Team',
  locales: [
    { code: 'en', name: 'English', flag: '🇺🇸', default: true },
    { code: 'en-us', name: 'English (US)', flag: '🇺🇸' },
    { code: 'en-ko', name: 'English (Korean)', flag: '🇰🇷' },
    { code: 'ko', name: '한국어', flag: '🇰🇷' },
  ],
  defaultLocale: 'en',
}

export const getLocaleConfig = (locale: string): LocaleConfig => {
  return siteConfig.locales.find(l => l.code === locale) || siteConfig.locales[0]!
}

export const getSupportedLocales = (): string[] => {
  return siteConfig.locales.map(l => l.code)
}
