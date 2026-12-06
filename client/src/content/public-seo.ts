import { alternateLinks, SITE_URL, type Locale, type PublicPageId, type PublicRoute } from "./public-routes";

type PageMetadata = { title: string; description: string };

export const metadata: Record<Locale, Record<PublicPageId, PageMetadata>> = {
  en: {
    home: {
      title: "Hopstec Innovation | Custom Software & DevOps Consultancy",
      description: "Paris-based software consultancy building custom web, mobile and automation systems, and maker of 20Hecto, the nutrition and metabolic wellness app.",
    },
    contact: {
      title: "Contact Hopstec Innovation | Tell Us About Your Project",
      description: "Contact Hopstec Innovation in Paris about custom software, DevOps or workflow automation. Share your project scope, timeline and goals with the team.",
    },
    careers: {
      title: "Careers in Software and DevOps | Hopstec Innovation",
      description: "Explore software engineering, DevOps, HealthTech and connected hardware careers with Hopstec Innovation, a custom software consultancy based in Paris.",
    },
    aqua: {
      title: "Hopstec Aqua | Leak Detection and Water Shutoff",
      description: "Discover Hopstec Aqua, a connected device and app that monitor water usage, detect possible leaks and can shut off the supply when needed.",
    },
    privacy: {
      title: "Privacy Policy | Hopstec Innovation",
      description: "Read how Hopstec Innovation handles personal data on its company website and client portal, including retention, security and your privacy rights.",
    },
    terms: {
      title: "Terms of Service | Hopstec Innovation",
      description: "Read the terms for using the Hopstec Innovation website and client portal, including access, intellectual property and conditions for project services.",
    },
    talaria: {
      title: "Talaria Logistics Case Study | Hopstec Innovation",
      description: "See how Hopstec Innovation built Talaria, a production logistics dashboard that brings shipment tracking, inventory and location monitoring into one workspace.",
    },
    prestige: {
      title: "Prestige & Hopsvoir Case Study | Hopstec Innovation",
      description: "See how Hopstec Innovation connected Prestige’s mobile booking experience with Hopsvoir, the operations platform for its Cape Town car wash team.",
    },
  },
  fr: {
    home: {
      title: "Hopstec Innovation | Logiciels sur mesure et DevOps",
      description: "À Paris, Hopstec Innovation conçoit des applications web et mobiles et automatise vos opérations. Notre équipe développe aussi l’application 20Hecto.",
    },
    contact: {
      title: "Contact | Parlez de votre projet à Hopstec Innovation",
      description: "Échangez avec notre équipe parisienne sur votre projet de logiciel, de DevOps ou d’automatisation. Présentez-nous vos objectifs et votre calendrier.",
    },
    careers: {
      title: "Carrières en logiciel et DevOps | Hopstec Innovation",
      description: "Découvrez les métiers de Hopstec Innovation à Paris, du développement d’applications au DevOps, en passant par la santé numérique et les objets connectés.",
    },
    aqua: {
      title: "Hopstec Aqua | Détection des fuites et coupure d’eau",
      description: "Découvrez Hopstec Aqua, un appareil connecté qui surveille votre consommation, vous alerte en cas de fuite possible et peut couper l’arrivée d’eau.",
    },
    privacy: {
      title: "Politique de confidentialité | Hopstec Innovation",
      description: "Découvrez comment Hopstec Innovation traite les données personnelles sur son site et son espace client, comment elles sont protégées et quels sont vos droits.",
    },
    terms: {
      title: "Conditions d’utilisation | Hopstec Innovation",
      description: "Consultez les conditions d’utilisation du site et de l’espace client de Hopstec Innovation, ainsi que les règles applicables aux prestations et aux contenus.",
    },
    talaria: {
      title: "Talaria, étude de cas logistique | Hopstec Innovation",
      description: "Découvrez comment Hopstec Innovation a réuni le suivi des expéditions, des stocks et des emplacements dans Talaria, un tableau de bord en production.",
    },
    prestige: {
      title: "Prestige et Hopsvoir, étude de cas | Hopstec Innovation",
      description: "Découvrez comment Hopstec Innovation a relié la réservation sur mobile aux opérations quotidiennes du centre de lavage Prestige, au Cap, avec Hopsvoir.",
    },
  },
};

export const productCopy = {
  en: {
    positioning: "20Hecto is a nutrition and metabolic wellness app that estimates calories, nutrients and glycaemic index from a meal photo and helps people with PCOS or type 2 diabetes understand how each meal affects their blood glucose.",
    disclaimer: "20Hecto is a wellness and nutrition companion. It is not a medical device and does not provide medical advice, diagnosis, or treatment. Content and AI insights are for general informational purposes only and are not intended to diagnose, treat, cure, or prevent any disease. Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment.",
    guardian: "AI threat investigation workspace",
    aqua: "Smart water management IoT",
    imageAlt: "Hopstec Innovation — Custom software and DevOps consultancy in Paris",
  },
  fr: {
    positioning: "20Hecto est une application de nutrition et de bien-être métabolique qui estime calories, nutriments et index glycémique à partir d'une photo de repas, et aide les personnes concernées par le SOPK ou le diabète de type 2 à comprendre l'effet de chaque repas sur leur glycémie.",
    disclaimer: "20Hecto est un compagnon bien-être et nutrition. Ce n'est pas un dispositif médical et il ne fournit ni avis médical, ni diagnostic, ni traitement. Les contenus et les analyses de l'IA sont donnés à titre d'information générale et ne visent pas à diagnostiquer, traiter, guérir ou prévenir une maladie. Pour tout avis médical, diagnostic ou traitement, consultez un professionnel de santé qualifié.",
    guardian: "Espace d’investigation des menaces assisté par l’IA",
    aqua: "Solution connectée de gestion de l’eau",
    imageAlt: "Hopstec Innovation, conseil en logiciels sur mesure et DevOps à Paris",
  },
};

export const PRODUCT_URLS = {
  twentyHecto: "https://app.20hecto.com",
  guardian: "https://hopstechguardian.com",
  aqua: "https://hopstecaqua.fr/",
};

const ORGANIZATION = SITE_URL + "/#organization";
const WEBSITE = SITE_URL + "/#website";
const LOGO = SITE_URL + "/logo.png";
const IMAGE = SITE_URL + "/og-image.png";
const organizationName = "Hopstec Innovation";

type SchemaNode = {
  "@type": "Organization" | "WebSite" | "SoftwareApplication" | "Product" | "WebPage" | "ContactPage";
  "@id": string;
  name: string;
  url: string;
} & Record<string, unknown>;

export function publicStructuredData(route: PublicRoute): string {
  const { locale, id, path } = route;
  const copy = productCopy[locale];
  const nodes: SchemaNode[] = [
    {
      "@type": "Organization",
      "@id": ORGANIZATION,
      name: organizationName,
      legalName: "HOPSTEC INNOVATION SAS",
      url: SITE_URL,
      logo: LOGO,
      address: {
        "@type": "PostalAddress",
        streetAddress: "47 rue Vivienne",
        postalCode: "75002",
        addressLocality: "Paris",
        addressCountry: "FR",
      },
      email: "info@hopstecinnovation.com",
      sameAs: ["https://github.com/Hopstec-Innovation"],
      founder: {
        "@type": "Person",
        name: "Herve Kajingu",
        sameAs: ["https://linkedin.com/in/herve-kajingu"],
      },
      memberOf: {
        "@type": "Organization",
        name: "La French Tech Grand Paris",
        url: "https://www.frenchtech-grandparis.com",
      },
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE,
      name: organizationName,
      url: SITE_URL + "/",
      inLanguage: locale,
      publisher: { "@id": ORGANIZATION },
    },
  ];

  if (id === "home") {
    nodes.push(
      {
        "@type": "SoftwareApplication",
        "@id": PRODUCT_URLS.twentyHecto + "/#software",
        name: "20Hecto",
        url: PRODUCT_URLS.twentyHecto,
        applicationCategory: "HealthApplication",
        operatingSystem: "Web, iOS, Android",
        description: copy.positioning,
        publisher: { "@id": ORGANIZATION },
      },
      {
        "@type": "SoftwareApplication",
        "@id": PRODUCT_URLS.guardian + "/#software",
        name: "Hopstec Guardian",
        url: PRODUCT_URLS.guardian,
        description: copy.guardian,
        publisher: { "@id": ORGANIZATION },
      }
    );
  }
  if (id === "home" || id === "aqua") {
    nodes.push({
      "@type": "Product",
      "@id": PRODUCT_URLS.aqua + "#product",
      name: "Hopstec Aqua",
      url: PRODUCT_URLS.aqua,
      description: copy.aqua,
      manufacturer: { "@id": ORGANIZATION },
    });
  }
  if (id !== "home") {
    nodes.push({
      "@type": id === "contact" ? "ContactPage" : "WebPage",
      "@id": SITE_URL + path + "#webpage",
      name: metadata[locale][id].title,
      url: SITE_URL + path,
      description: metadata[locale][id].description,
      inLanguage: locale,
      isPartOf: { "@id": WEBSITE },
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": nodes })
    .replace(/[<>&\u2028\u2029]/g, character =>
      "\\u" + character.charCodeAt(0).toString(16).padStart(4, "0")
    );
}

export function escapeMarkup(value: string) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]!);
}

export function publicHead(route: PublicRoute) {
  const { locale, id, path } = route;
  const { title, description } = metadata[locale][id];
  const url = SITE_URL + path;
  const alt = productCopy[locale].imageAlt;
  const alternates = Object.entries(alternateLinks(id)).map(([language, href]) =>
    `<link rel="alternate" hreflang="${language}" href="${href}" />`
  );
  const metaNames = {
    description,
    robots: "index, follow",
    "twitter:card": "summary_large_image",
    "twitter:title": title,
    "twitter:description": description,
    "twitter:image": IMAGE,
    "twitter:image:alt": alt,
  };
  const metaProperties = {
    "og:type": "website",
    "og:site_name": organizationName,
    "og:title": title,
    "og:description": description,
    "og:url": url,
    "og:image": IMAGE,
    "og:image:alt": alt,
    "og:image:type": "image/png",
    "og:image:width": "1200",
    "og:image:height": "630",
    "og:locale": locale === "fr" ? "fr_FR" : "en_GB",
    "og:locale:alternate": locale === "fr" ? "en_GB" : "fr_FR",
  };
  return [
    `<title>${escapeMarkup(title)}</title>`,
    `<link rel="canonical" href="${url}" />`,
    ...alternates,
    ...Object.entries(metaNames).map(([name, value]) => `<meta name="${name}" content="${escapeMarkup(value)}" />`),
    ...Object.entries(metaProperties).map(([property, value]) => `<meta property="${property}" content="${escapeMarkup(value)}" />`),
    `<script type="application/ld+json">${publicStructuredData(route)}</script>`,
  ].join("\n    ");
}
