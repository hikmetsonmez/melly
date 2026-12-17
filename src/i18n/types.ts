export type AppLanguage = 'en' | 'de' | 'tr';

export const APP_LANGUAGES: Array<{
  code: AppLanguage;
  shortLabel: string;
  nativeName: string;
  ariaLabel: string;
}> = [
  { code: 'en', shortLabel: 'EN', nativeName: 'English', ariaLabel: 'Switch language to English' },
  { code: 'de', shortLabel: 'DE', nativeName: 'Deutsch', ariaLabel: 'Sprache auf Deutsch wechseln' },
  { code: 'tr', shortLabel: 'TR', nativeName: 'Türkçe', ariaLabel: 'Dili Türkçe yap' },
];
