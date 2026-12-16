export type Lang = 'de' | 'sq';
export const langs: Lang[] = ['de', 'sq'];

// Seitenpfade je Sprache. Platzhalter {slug} für Detailseiten.
export const routes = {
  home: { de: '/', sq: '/sq/' },
  leistungen: { de: '/leistungen/', sq: '/sq/sherbimet/' },
  leistung: { de: '/leistungen/{slug}/', sq: '/sq/sherbimet/{slug}/' },
  privat: { de: '/privat/', sq: '/sq/per-shtepi/' },
  gewerbe: { de: '/gewerbe/', sq: '/sq/per-biznese/' },
  kosten: { de: '/smart-home-kosten/', sq: '/sq/kostot-smart-home/' },
  leverkusen: { de: '/smart-home-leverkusen/', sq: '/sq/smart-home-leverkusen/' },
  ueber: { de: '/ueber-uns/', sq: '/sq/rreth-nesh/' },
  kontakt: { de: '/kontakt/', sq: '/sq/kontakt/' },
  wissen: { de: '/wissen/', sq: '/sq/njohuri/' },
  artikel: { de: '/wissen/{slug}/', sq: '/sq/njohuri/{slug}/' },
  impressum: { de: '/impressum/', sq: '/sq/impressum/' },
  datenschutz: { de: '/datenschutz/', sq: '/sq/privatesia/' },
} as const;
export type RouteKey = keyof typeof routes;

export const path = (lang: Lang, key: RouteKey, slug = '') => routes[key][lang].replace('{slug}', slug);

export const other = (lang: Lang): Lang => (lang === 'de' ? 'sq' : 'de');
