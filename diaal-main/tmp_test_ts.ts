const TRANSLATIONS = {
  en: {
    evidenceOwnerId: 'Owner ID',
  },
  so: {
    evidenceOwnerId: 'Aqoonsiga Malki',
  },
  ar: {
    evidenceOwnerId: 'هوية المالك',
  },
};

export function getTranslation(lang: string, key: string, fallback?: string): string {
  if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
    return TRANSLATIONS[lang][key];
  }
  if (TRANSLATIONS.en[key]) {
    return TRANSLATIONS.en[key];
  }
  return fallback || key;
}