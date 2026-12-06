#!/usr/bin/env python3
"""Verify the public site over HTTP without running JavaScript."""

import argparse
import re
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from urllib.error import HTTPError
from urllib.parse import urlsplit
from urllib.request import HTTPRedirectHandler, build_opener
import json


ORIGIN = "https://hopstecinnovation.com"
SITEMAP = "{http://www.sitemaps.org/schemas/sitemap/0.9}"
XHTML = "{http://www.w3.org/1999/xhtml}"
ORG = ORIGIN + "/#organization"
WEBSITE = ORIGIN + "/#website"
SOFTWARE = "https://app.20hecto.com/#software"
PAIRS = (
    ("/", "/fr", "Who we are", "Qui sommes-nous"),
    ("/contact", "/fr/contact", "Start a conversation", "Parlons de votre projet"),
    ("/careers", "/fr/carrieres", "Build software that ships", "Développez des logiciels"),
    ("/hopstec-aqua", "/fr/hopstec-aqua", "Hopstec Aqua", "Hopstec Aqua"),
    ("/privacy", "/fr/confidentialite", "Privacy Policy", "Politique de confidentialité"),
    ("/terms", "/fr/conditions", "Terms of use", "Conditions d’utilisation"),
    ("/case-studies/talaria", "/fr/etudes-de-cas/talaria", "Shipment operations", "Suivi des expéditions"),
    ("/case-studies/prestige-hopsvoir", "/fr/etudes-de-cas/prestige-hopsvoir", "Car wash bookings", "Réservation des lavages"),
)
DISCLAIMER = {
    "en": "20Hecto is a wellness and nutrition companion. It is not a medical device and does not provide medical advice, diagnosis, or treatment. Content and AI insights are for general informational purposes only and are not intended to diagnose, treat, cure, or prevent any disease. Always consult a qualified healthcare professional for medical advice, diagnosis, or treatment.",
    "fr": "20Hecto est un compagnon bien-être et nutrition. Ce n'est pas un dispositif médical et il ne fournit ni avis médical, ni diagnostic, ni traitement. Les contenus et les analyses de l'IA sont donnés à titre d'information générale et ne visent pas à diagnostiquer, traiter, guérir ou prévenir une maladie. Pour tout avis médical, diagnostic ou traitement, consultez un professionnel de santé qualifié.",
}
BOT_NAMES = ("GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot",
             "Claude-SearchBot", "PerplexityBot", "Google-Extended")


class NoRedirect(HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


def fetch(base, path):
    try:
        response = build_opener(NoRedirect).open(base + path, timeout=20)
    except HTTPError as error:
        response = error
    with response:
        return response.status, response.headers, response.read()


class Page(HTMLParser):
    def __init__(self, content):
        super().__init__(convert_charrefs=True)
        self.lang = ""
        self.canonicals = []
        self.alternates = []
        self.meta = {}
        self.title = ""
        self.schema = []
        self.links = set()
        self.h1_count = 0
        self.blocks = []
        self.paragraphs = []
        self.main = False
        self.ignored = False
        self.capture = ""
        self.buffer = []
        self.feed(content.decode("utf-8"))

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "main":
            self.main = True
        if tag == "h1":
            self.h1_count += 1
        if tag == "a" and attrs.get("href"):
            self.links.add(attrs["href"])
        if tag == "meta":
            self.meta[attrs.get("name") or attrs.get("property")] = attrs.get("content")
        if tag == "link" and attrs.get("rel") == "canonical":
            self.canonicals.append(attrs.get("href"))
        if tag == "link" and attrs.get("hreflang"):
            self.alternates.append((attrs["hreflang"], attrs.get("href")))
        if tag == "title" or (self.main and tag in {"p", "h1", "h2", "h3", "li", "blockquote"}):
            self.capture, self.buffer = tag, []
        if tag in {"style", "script"}:
            self.ignored = True
            if attrs.get("type") == "application/ld+json":
                self.capture, self.buffer = "script", []

    def handle_endtag(self, tag):
        if tag == "main":
            self.main = False
        if tag in {"style", "script"}:
            self.ignored = False
        if tag != self.capture:
            return
        value = "".join(self.buffer).strip()
        if tag == "title":
            self.title = value
        elif tag == "script":
            document = json.loads(value)
            self.schema.extend(document.get("@graph", [document]))
        elif value:
            self.blocks.append(value)
            if tag == "p":
                self.paragraphs.append(value)
        self.capture, self.buffer = "", []

    def handle_data(self, data):
        if self.capture and (not self.ignored or self.capture == "script"):
            self.buffer.append(data)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("base", nargs="?", default=ORIGIN)
    base = parser.parse_args().base.rstrip("/")
    failures = []

    def check(condition, location, message):
        if not condition:
            failures.append(f"{location}: {message}")

    status, _, xml = fetch(base, "/sitemap.xml")
    check(status == 200, "/sitemap.xml", f"HTTP {status}")
    sitemap = {}
    for entry in ET.fromstring(xml).findall(SITEMAP + "url"):
        url = entry.findtext(SITEMAP + "loc")
        check(url not in sitemap, "/sitemap.xml", f"duplicate URL {url}")
        sitemap[url] = [(link.get("hreflang"), link.get("href")) for link in entry.findall(XHTML + "link")]
        check(re.fullmatch(r"\d{4}-\d{2}-\d{2}", entry.findtext(SITEMAP + "lastmod", "")),
              url, "missing or invalid lastmod")

    expected = {}
    for en, fr, en_text, fr_text in PAIRS:
        alternates = {("en", ORIGIN + en), ("fr", ORIGIN + fr), ("x-default", ORIGIN + en)}
        expected[ORIGIN + en] = ("en", en_text, alternates)
        expected[ORIGIN + fr] = ("fr", fr_text, alternates)
    check(sitemap.keys() == expected.keys(), "/sitemap.xml", "URL set differs from public routes")

    titles, descriptions, pages = set(), set(), {}
    for url in sorted(sitemap.keys() | expected.keys()):
        path = urlsplit(url).path or "/"
        status, _, content = fetch(base, path)
        check(status == 200, path, f"HTTP {status}")
        try:
            page = Page(content)
        except (ValueError, TypeError) as error:
            check(False, path, f"invalid HTML or JSON-LD ({error})")
            continue
        pages[path] = page
        locale, heading, alternates = expected.get(url, ("en", None, set()))
        check(page.canonicals == [url], path, "expected exactly one self-canonical")
        check(page.h1_count == 1, path, f"found {page.h1_count} H1 elements")
        check(heading and any(heading.casefold() in block.casefold() for block in page.blocks)
              and any(len(p) >= 50 for p in page.paragraphs), path, "missing main body content")
        desc = page.meta.get("description") or ""
        check(30 <= len(page.title) <= 60 and page.title not in titles, path, "invalid or duplicate title")
        check(120 <= len(desc) <= 160 and desc not in descriptions, path, "invalid or duplicate description")
        titles.add(page.title)
        descriptions.add(desc)
        check(len(page.alternates) == 3 and set(page.alternates) == alternates and
              set(sitemap.get(url, ())) == alternates and len(sitemap.get(url, ())) == 3,
              path, "hreflang differs from the reciprocal sitemap set")
        check(page.lang == locale, path, f"expected html lang={locale}")
        for key, value in {
            "og:title": page.title, "og:description": desc, "og:url": url,
            "og:locale": "fr_FR" if locale == "fr" else "en_GB",
            "og:locale:alternate": "en_GB" if locale == "fr" else "fr_FR",
            "twitter:card": "summary_large_image",
        }.items():
            check(page.meta.get(key) == value, path, f"incorrect {key}")
        check(all(page.meta.get(key) for key in ("og:image", "og:image:alt")), path, "missing OG image or alt")
        nodes = {(item.get("@type"), item.get("@id")) for item in page.schema}
        check({("Organization", ORG), ("WebSite", WEBSITE)} <= nodes, path, "missing Organization or WebSite ID")
        if path in {"/", "/fr"}:
            check(("SoftwareApplication", SOFTWARE) in nodes, path, "missing 20Hecto SoftwareApplication ID")
            check(DISCLAIMER[locale] in page.paragraphs, path, "exact 20Hecto disclaimer missing")
            case_prefix = "/fr/etudes-de-cas" if locale == "fr" else "/case-studies"
            for case in ("talaria", "prestige-hopsvoir"):
                check(f"{case_prefix}/{case}" in page.links, path, f"missing link to {case} case study")
        else:
            kind = "ContactPage" if path.endswith("/contact") else "WebPage"
            check((kind, url + "#webpage") in nodes, path, f"missing {kind} ID")
        for block in page.blocks:
            check(not ("20hecto" in block.casefold() and re.search(r"\b(?:precision|patients?|clinical)\b", block, re.I)),
                  path, f"outdated 20Hecto wording in {block[:120]!r}")
        check(not re.search(rb"aqua\s*pulse|\bAP-100\b", content, re.I), path, "legacy water product branding")
        if path.endswith("/hopstec-aqua"):
            for href in ("https://hopstecaqua.fr/shop/", "https://hopstecaqua.fr/#app", "mailto:contact@hopstecaqua.fr"):
                check(href in page.links, path, f"missing official product link {href}")
            check(not re.search(rb"\bEUR(?:89|129)\b|(?:89|129)\s*(?:&nbsp;|\xc2\xa0)?\xe2\x82\xac", content),
                  path, "obsolete fixed package price")
        if path.endswith("/prestige-hopsvoir"):
            for href in ("https://prestigebyekhaya.com/", "https://hopsvoir.com/"):
                check(href in page.links, path, f"missing project link {href}")

    for en, fr, en_text, fr_text in PAIRS:
        if en not in pages or fr not in pages:
            continue
        en_blocks = pages[en].blocks
        fr_blocks = pages[fr].blocks
        if en_text != fr_text:
            check(not any(fr_text.casefold() in p.casefold() for p in en_blocks), en, "French route copy leaked")
            check(not any(en_text.casefold() in p.casefold() for p in fr_blocks), fr, "English route copy leaked")
        shared_address = "Hopstec Innovation, 47 Rue Vivienne, 75002 Paris, France."
        common = (set(p for p in pages[en].paragraphs if len(p.split()) >= 8) & set(pages[fr].paragraphs)) - {shared_address}
        check(not common, fr, "paragraphs duplicated from English")

    status, headers, _ = fetch(base, "/aquapulse")
    check(status == 301 and headers.get("Location") in ("/hopstec-aqua", ORIGIN + "/hopstec-aqua"),
          "/aquapulse", "missing 301 to /hopstec-aqua")
    status, headers, _ = fetch(base, "/client-portal")
    check(status == 200 and "noindex" in headers.get("X-Robots-Tag", "").lower(),
          "/client-portal", "missing noindex response header")
    _, _, robots = fetch(base, "/robots.txt")
    for bot in BOT_NAMES:
        block = next((g for g in robots.decode().split("\n\n") if f"User-agent: {bot}" in g), "")
        check("Allow: /" in block and "Disallow: /client-portal" in block, "/robots.txt", f"invalid {bot} rules")
    status, headers, llms = fetch(base, "/llms.txt")
    check(status == 200 and "text/plain" in headers.get("Content-Type", "") and
          all(value.encode() in llms for value in ("20Hecto", "Hopstec Aqua", "Hopstec Guardian", DISCLAIMER["en"])),
          "/llms.txt", "missing generated reference content")

    if failures:
        print("\n".join(failures))
        raise SystemExit(f"{len(failures)} checks failed across {len(pages)} HTML responses.")
    print(f"Verified {len(pages)} public pages, the legacy redirect, robots.txt and llms.txt.")


if __name__ == "__main__":
    main()
