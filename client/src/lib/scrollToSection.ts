const HEADER_OFFSET = 80;

export function scrollToSection(sectionId: string) {
  const element = document.getElementById(sectionId);
  if (!element) return;

  const top =
    element.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;

  window.scrollTo({ top, behavior: "smooth" });
}

export function handleSectionLink(
  href: string,
  onNavigate?: () => void
): boolean {
  const match = href.match(/^(\/|\/fr)#(.+)$/);
  if (!match) return false;

  const [, home, sectionId] = match;
  const isHomePage = window.location.pathname === home;

  if (isHomePage) {
    scrollToSection(sectionId);
    onNavigate?.();
    return true;
  }

  window.location.href = href;
  onNavigate?.();
  return true;
}
