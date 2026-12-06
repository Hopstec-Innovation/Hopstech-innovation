import { LanguageSwitch, PublicLink, useLocalizedCopy, usePublicLocale } from "@/content/i18n";
import { useState, useEffect } from 'react';
import { useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from './ui/button';
import { BrandLogo } from './BrandLogo';
import { enterpriseFooter as enterpriseFooterSource } from "@/content/enterprise";
import { handleSectionLink } from '@/lib/scrollToSection';

const Navigation = () => {
  const enterpriseFooter = useLocalizedCopy(enterpriseFooterSource);
  const { t, href: localHref } = usePublicLocale();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMobileMenuOpen]);

  const navLinks = enterpriseFooter.navLinks;

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (handleSectionLink(localHref(href))) event.preventDefault();
    setIsMobileMenuOpen(false);
  };

  const isActive = (href: string) => {
    if (href.startsWith('/#')) {
      return location === localHref('/');
    }
    return location === localHref(href);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'border-b border-white/5 bg-slate-900/95 backdrop-blur-md shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between md:h-20">
          <PublicLink href="/" className="group flex items-center space-x-3 text-white transition-all hover:opacity-90">
            <div className="relative transition-all duration-300 group-hover:scale-110">
              <BrandLogo size="md" />
            </div>
            <span className="bg-clip-text text-xl font-bold text-transparent bg-gradient-to-r from-[var(--hopstec-teal)] via-cyan-300 to-blue-400">
              <span className="block max-w-[10rem] text-sm leading-tight sm:max-w-none sm:text-base md:text-xl">{t("hopstecInnovation")}</span>
            </span>
          </PublicLink>

          <div className="hidden items-center space-x-4 md:flex lg:space-x-8">
            {navLinks.map(link => (
              <PublicLink
                key={link.href}
                href={link.href}
                onClick={event => handleNavClick(event, link.href)}
                className={`text-sm font-medium transition-colors hover:text-[var(--hopstec-teal)] ${isActive(link.href) ? 'text-[var(--hopstec-teal)]' : 'text-gray-300'}`}
              >
                {link.label}
              </PublicLink>
            ))}
            <LanguageSwitch className="text-sm font-medium text-gray-300 transition-colors hover:text-[var(--hopstec-teal)]" />
            <Button asChild size="sm" className="bg-blue-600 text-white hover:bg-blue-700">
              <a href="/client-portal">{t("clientPortal")}</a>
            </Button>
          </div>

          <div className="flex items-center gap-3 md:hidden">
          <LanguageSwitch className="text-xs font-medium text-gray-300 hover:text-[var(--hopstec-teal)]" />
          <button
            className="rounded-full border border-white/10 bg-slate-900/70 p-2 text-white shadow-lg backdrop-blur-sm md:hidden"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={t("toggleMenu")}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" />
            ) : (
              <Menu className="h-6 w-6" />
            )}
          </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="pb-4 md:hidden">
            <div className="rounded-[1.75rem] border border-white/10 bg-slate-900/95 p-4 shadow-2xl backdrop-blur-xl">
              <div className="mb-4 rounded-2xl border border-[var(--hopstec-teal)]/20 bg-[var(--hopstec-teal)]/5 p-4">
                <p className="text-xs uppercase tracking-[0.24em] text-[var(--hopstec-teal)]/80">{t("hopstecInnovation")}</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">{t("parisBasedSoftwareConsultancyExplore")}</p>
              </div>
              <div className="flex flex-col gap-2">
                {navLinks.map(link => (
                  <PublicLink
                    key={link.href}
                    href={link.href}
                    onClick={event => handleNavClick(event, link.href)}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors hover:text-[var(--hopstec-teal)] ${
                      isActive(link.href) ? 'bg-[var(--hopstec-teal)]/10 text-[var(--hopstec-teal)]' : 'text-gray-300 hover:bg-slate-800/80'
                    }`}
                  >
                    {link.label}
                  </PublicLink>
                ))}
                <div className="pt-2">
                  <Button asChild size="sm" className="w-full bg-blue-600 text-white hover:bg-blue-700">
                    <a href="/client-portal">{t("clientPortal")}</a>
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
