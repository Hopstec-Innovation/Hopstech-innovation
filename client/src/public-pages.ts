import { lazy } from "react";
import type { PublicPageId } from "./content/public-routes";

const loadCaseStudy = () => import("./pages/CaseStudyPage");
const CaseStudyPage = lazy(loadCaseStudy);

export const loadPublicPage = {
  home: () => import("./pages/HomePage"),
  contact: () => import("./pages/ContactPage"),
  careers: () => import("./pages/CareersPage"),
  aqua: () => import("./pages/HopstecAquaPage"),
  privacy: () => import("./pages/PrivacyPage"),
  terms: () => import("./pages/TermsPage"),
  talaria: loadCaseStudy,
  prestige: loadCaseStudy,
} satisfies Record<PublicPageId, () => Promise<{ default: React.ComponentType }>>;

export const lazyPublicPages = {
  home: lazy(loadPublicPage.home),
  contact: lazy(loadPublicPage.contact),
  careers: lazy(loadPublicPage.careers),
  aqua: lazy(loadPublicPage.aqua),
  privacy: lazy(loadPublicPage.privacy),
  terms: lazy(loadPublicPage.terms),
  talaria: CaseStudyPage,
  prestige: CaseStudyPage,
};
