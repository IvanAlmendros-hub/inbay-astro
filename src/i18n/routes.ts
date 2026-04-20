const ES_TO_EN: Record<string, string> = {
  '/':               '/en/',
  '/nosotros':       '/en/about',
  '/visitanos':      '/en/visit-us',
  '/especialidades': '/en/specialties',
  '/buscar':         '/en/search',
}

const EN_TO_ES: Record<string, string> = Object.fromEntries(
  Object.entries(ES_TO_EN).map(([es, en]) => [en, es])
)

export function getAlternateUrl(pathname: string, targetLang: 'es' | 'en'): string {
  if (targetLang === 'en') {
    if (pathname.startsWith('/especialidades/')) {
      return pathname.replace('/especialidades/', '/en/specialties/')
    }
    return ES_TO_EN[pathname] ?? '/en/'
  } else {
    if (pathname.startsWith('/en/specialties/')) {
      return pathname.replace('/en/specialties/', '/especialidades/')
    }
    return EN_TO_ES[pathname] ?? '/'
  }
}

export function getHreflangPaths(pathname: string): { es: string; en: string } {
  if (pathname.startsWith('/en/')) {
    const esPath = EN_TO_ES[pathname] ??
      (pathname.startsWith('/en/specialties/')
        ? pathname.replace('/en/specialties/', '/especialidades/')
        : '/')
    return { es: esPath, en: pathname }
  }
  const enPath = ES_TO_EN[pathname] ??
    (pathname.startsWith('/especialidades/')
      ? pathname.replace('/especialidades/', '/en/specialties/')
      : '/en/')
  return { es: pathname, en: enPath }
}
