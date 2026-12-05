import { createContext, useContext, useMemo, type ComponentProps, type ReactNode } from "react";
import { en, type MessageKey } from "./messages.en";
import { fr } from "./messages.fr";
import { localizedHref, publicRoutes, type PublicRoute } from "./public-routes";

const englishKeys = new Map<string, MessageKey>(
  (Object.keys(en) as MessageKey[]).reverse().map(key => [en[key], key])
);
const originalRoute: PublicRoute = { id: "home", locale: "en", path: "/" };
const PublicLocaleContext = createContext(originalRoute);

export function PublicLocaleProvider({ route, children }: { route: PublicRoute; children: ReactNode }) {
  return <PublicLocaleContext.Provider value={route}>{children}</PublicLocaleContext.Provider>;
}

export function usePublicLocale() {
  const route = useContext(PublicLocaleContext);
  const messages = route.locale === "fr" ? fr : en;
  return {
    ...route,
    t: (key: MessageKey) => messages[key],
    format: (key: MessageKey, values: Record<string, string | number>) =>
      messages[key].replace(/\{(\w+)\}/g, (match, name: string) => String(values[name] ?? match)),
    href: (path: string) => localizedHref(route.locale, path),
  };
}

function localize(value: unknown): unknown {
  if (typeof value === "string") {
    const key = englishKeys.get(value);
    return key ? fr[key] : value;
  }
  if (Array.isArray(value)) return value.map(localize);
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype && !("$$typeof" in value)) {
    return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, localize(item)]));
  }
  return value;
}

export function useLocalizedCopy<T>(copy: T): T {
  const { locale } = useContext(PublicLocaleContext);
  return useMemo(() => (locale === "fr" ? localize(copy) as T : copy), [copy, locale]);
}

type PublicLinkProps = Omit<ComponentProps<"a">, "href"> & { href: string };

export function PublicLink({ href, ...props }: PublicLinkProps) {
  const route = useContext(PublicLocaleContext);
  return <a href={localizedHref(route.locale, href)} {...props} />;
}

export function LanguageSwitch({ className }: { className?: string }) {
  const { id, locale } = useContext(PublicLocaleContext);
  const other = locale === "en" ? "fr" : "en";
  return (
    <a className={className} href={publicRoutes[id][other]} lang={other} hrefLang={other}>
      {other === "fr" ? en.francais : en.english}
    </a>
  );
}
