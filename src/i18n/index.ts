import es from './es'
import en from './en'

export type Lang = 'es' | 'en'

const dict = { es, en } as const

export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/')
  return first === 'en' ? 'en' : 'es'
}

export function useTranslations(lang: Lang) {
  const d = dict[lang] as Record<string, string>
  const fallback = dict['es'] as Record<string, string>
  return (key: string): string => d[key] ?? fallback[key] ?? key
}
