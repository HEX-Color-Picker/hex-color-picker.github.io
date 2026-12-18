export const locales = [
  { code: 'en', name: 'English', hreflang: 'en', og: 'en_US', dir: 'ltr' },
  { code: 'es', name: 'Español', hreflang: 'es', og: 'es_ES', dir: 'ltr' },
  { code: 'pt', name: 'Português', hreflang: 'pt', og: 'pt_BR', dir: 'ltr' },
  { code: 'fr', name: 'Français', hreflang: 'fr', og: 'fr_FR', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', hreflang: 'de', og: 'de_DE', dir: 'ltr' },
  { code: 'it', name: 'Italiano', hreflang: 'it', og: 'it_IT', dir: 'ltr' },
  { code: 'pl', name: 'Polski', hreflang: 'pl', og: 'pl_PL', dir: 'ltr' },
  { code: 'tr', name: 'Türkçe', hreflang: 'tr', og: 'tr_TR', dir: 'ltr' },
  { code: 'ru', name: 'Русский', hreflang: 'ru', og: 'ru_RU', dir: 'ltr' },
  { code: 'uk', name: 'Українська', hreflang: 'uk', og: 'uk_UA', dir: 'ltr' },
  { code: 'id', name: 'Bahasa Indonesia', hreflang: 'id', og: 'id_ID', dir: 'ltr' },
  { code: 'hi', name: 'हिन्दी', hreflang: 'hi', og: 'hi_IN', dir: 'ltr' },
  { code: 'ar', name: 'العربية', hreflang: 'ar', og: 'ar_AR', dir: 'rtl' },
  { code: 'zh', name: '简体中文', hreflang: 'zh-Hans', og: 'zh_CN', dir: 'ltr' },
  { code: 'ja', name: '日本語', hreflang: 'ja', og: 'ja_JP', dir: 'ltr' },
  { code: 'ko', name: '한국어', hreflang: 'ko', og: 'ko_KR', dir: 'ltr' },
] as const;

export type LocaleCode = (typeof locales)[number]['code'];
export const defaultLocale: LocaleCode = 'en';
export const localePath = (code: LocaleCode) => (code === defaultLocale ? '/' : `/${code}/`);
