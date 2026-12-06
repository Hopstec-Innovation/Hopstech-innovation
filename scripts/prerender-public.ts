import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { createServer, type Manifest } from "vite";
import { alternateLinks, publicRoutes, routes, SITE_URL, type PublicPageId } from "../client/src/content/public-routes";
import { escapeMarkup, publicHead, productCopy, PRODUCT_URLS } from "../client/src/content/public-seo";

const dist = resolve("dist/public");
const sourceFiles: Record<PublicPageId, string> = {
  home: "HomePage",
  contact: "ContactPage",
  careers: "CareersPage",
  aqua: "HopstecAquaPage",
  privacy: "PrivacyPage",
  terms: "TermsPage",
  talaria: "CaseStudyPage",
  prestige: "CaseStudyPage",
};
const lastModified: Record<PublicPageId, string> = {
  home: "2026-12-06",
  contact: "2026-12-05",
  careers: "2026-12-05",
  aqua: "2026-12-06",
  privacy: "2026-12-05",
  terms: "2026-12-05",
  talaria: "2026-12-06",
  prestige: "2026-12-06",
};

function routeStyles(manifest: Manifest, page: PublicPageId) {
  const styles = new Set<string>();
  const visited = new Set<string>();
  function collect(key: string) {
    if (visited.has(key)) return;
    visited.add(key);
    const entry = manifest[key];
    if (!entry) throw new Error(`Missing Vite manifest entry ${key}`);
    entry.css?.forEach(file => styles.add(file));
    entry.imports?.forEach(collect);
  }
  collect(`src/pages/${sourceFiles[page]}.tsx`);
  return [...styles].map(file => `<link rel="stylesheet" href="/${file}" />`).join("\n    ");
}

function sitemap() {
  const entries = routes.map(route => [
    "  <url>",
    `    <loc>${SITE_URL}${route.path}</loc>`,
    `    <lastmod>${lastModified[route.id]}</lastmod>`,
    ...Object.entries(alternateLinks(route.id)).map(([locale, href]) =>
      `    <xhtml:link rel="alternate" hreflang="${locale}" href="${href}" />`
    ),
    "  </url>",
  ].join("\n"));
  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...entries,
    "</urlset>",
    "",
  ].join("\n");
}

const template = await readFile(resolve(dist, "index.html"), "utf8");
const manifest: Manifest = JSON.parse(await readFile(resolve(dist, ".vite/manifest.json"), "utf8"));
const vite = await createServer({
  mode: "production",
  appType: "custom",
  server: { middlewareMode: true, ws: false, hmr: false, watch: null },
});

try {
  const { renderPublicPage } = await vite.ssrLoadModule("/src/prerender.tsx") as
    typeof import("../client/src/prerender");
  const { enterpriseAbout, enterpriseServices, enterpriseFooter } = await vite.ssrLoadModule("/src/content/enterprise.ts") as
    typeof import("../client/src/content/enterprise");
  const { getClientCaseStudy } = await vite.ssrLoadModule("/src/content/client-case-studies.ts") as
    typeof import("../client/src/content/client-case-studies");

  await writeFile(
    resolve(dist, "spa.html"),
    template.replace('name="robots" content="index, follow"', 'name="robots" content="noindex, follow"')
  );
  for (const route of routes) {
    const markup = await renderPublicPage(route);
    const html = template
      .replace('<html lang="en">', `<html lang="${route.locale}" class="dark">`)
      .replace(/<!-- SEO:START -->[\s\S]*?<!-- SEO:END -->/, () =>
        publicHead(route) + "\n    " + routeStyles(manifest, route.id) +
        '\n    <noscript><style>main [style*="opacity:0"], main [style*="opacity: 0"]{opacity:1!important;transform:none!important}</style></noscript>'
      )
      .replace('<div id="root"></div>', () =>
        `<div id="root" data-prerendered-path="${escapeMarkup(route.path)}">${markup}</div>`
      );
    if (!html.includes("data-prerendered-path") || !html.includes('rel="alternate"')) {
      throw new Error(`Prerender placeholders missing for ${route.path}`);
    }
    const file = resolve(dist, route.path === "/" ? "index.html" : `.${route.path}.html`);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const llms = [
    "# Hopstec Innovation",
    "",
    `> ${enterpriseAbout.paragraphs[1]}`,
    "",
    "## Services",
    "",
    ...enterpriseServices.items.map(item => `- ${item.title}: ${item.body}`),
    "",
    "## Products",
    "",
    `- [20Hecto](${PRODUCT_URLS.twentyHecto}): ${productCopy.en.positioning} ${productCopy.en.disclaimer}`,
    `- [Hopstec Guardian](${PRODUCT_URLS.guardian}): ${productCopy.en.guardian}.`,
    `- [Hopstec Aqua](${PRODUCT_URLS.aqua}): ${productCopy.en.aqua}.`,
    "",
    "## Client case studies",
    "",
    ...(["talaria", "prestige"] as const).map(id => {
      const { name, project } = getClientCaseStudy(id);
      return `- [${name}](${SITE_URL}${publicRoutes[id].en}): ${project.summary}`;
    }),
    "",
    "## Contact",
    "",
    `- Address: ${enterpriseFooter.address}`,
    `- Email: ${enterpriseFooter.email}`,
    `- Contact: ${SITE_URL}/contact`,
    "",
  ].join("\n");
  await writeFile(resolve(dist, "sitemap.xml"), sitemap());
  await writeFile(resolve(dist, "llms.txt"), llms);
} finally {
  await vite.close();
}
