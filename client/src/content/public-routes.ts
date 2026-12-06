export const SITE_URL = "https://hopstecinnovation.com";

export type Locale = "en" | "fr";

export const publicRoutes = {
  home: { en: "/", fr: "/fr" },
  contact: { en: "/contact", fr: "/fr/contact" },
  careers: { en: "/careers", fr: "/fr/carrieres" },
  aqua: { en: "/hopstec-aqua", fr: "/fr/hopstec-aqua" },
  privacy: { en: "/privacy", fr: "/fr/confidentialite" },
  terms: { en: "/terms", fr: "/fr/conditions" },
  talaria: { en: "/case-studies/talaria", fr: "/fr/etudes-de-cas/talaria" },
  prestige: { en: "/case-studies/prestige-hopsvoir", fr: "/fr/etudes-de-cas/prestige-hopsvoir" },
} as const;

export type PublicPageId = keyof typeof publicRoutes;
export type ClientCaseStudyId = "talaria" | "prestige";

export function isClientCaseStudy(id: string): id is ClientCaseStudyId {
  return id === "talaria" || id === "prestige";
}
export type PublicRoute = { id: PublicPageId; locale: Locale; path: string };

export const locales = ["en", "fr"] as const;
export const routes: PublicRoute[] = Object.entries(publicRoutes).flatMap(
  ([id, paths]) => locales.map(locale => ({ id: id as PublicPageId, locale, path: paths[locale] }))
);

export function matchPublicRoute(path: string) {
  return routes.find(route => route.path === (path.replace(/\/$/, "") || "/"));
}

export function alternateLinks(id: PublicPageId) {
  const { en, fr } = publicRoutes[id];
  return { en: SITE_URL + en, fr: SITE_URL + fr, "x-default": SITE_URL + en };
}

export function localizedHref(locale: Locale, href: string) {
  const [path, fragment] = href.split("#", 2);
  const id = matchPublicRoute(path)?.id;
  return path && id ? publicRoutes[id][locale] + (fragment ? "#" + fragment : "") : href;
}
