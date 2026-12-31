import { ui, defaultLang, showDefaultLang } from "@/i18n/ui";

export function getLangFromUrl(url: URL) {
  const [, lang] = url.pathname.split("/");
  if (lang in ui) return lang as keyof typeof ui;
  return defaultLang;
}

type Lang = keyof typeof ui;
type Translations = (typeof ui)[typeof defaultLang];

export function useTranslations(lang: Lang) {
  return function t<K extends keyof Translations>(key: K): Translations[K] {
    const localized = ui[lang] as Partial<Record<keyof Translations, unknown>>;
    return (localized[key] ?? ui[defaultLang][key]) as Translations[K];
  };
}
export function useTranslatedPath(lang: keyof typeof ui) {
  return function translatePath(path: string, l: string = lang) {
    return !showDefaultLang && l === defaultLang ? path : `/${l}${path}`;
  };
}
