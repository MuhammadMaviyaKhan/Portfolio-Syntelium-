import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Presentation, WifiOff, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { useLanguage } from '../context/LanguageContext';
import { useNetwork } from '../context/NetworkContext';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { t } = useLanguage();
  const { isOnline } = useNetwork();
  const location = useLocation();
  const navigate = useNavigate();

  const navItems = [
    { id: 'home', label: t.nav.home },
    { id: 'about', label: t.nav.about },
    { id: 'expertise', label: t.nav.expertise },
    { id: 'portfolio', label: t.nav.portfolio },
    { id: 'technologies', label: t.nav.technologies },
    { id: 'process', label: t.nav.process },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleSectionNav = (sectionId) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else if (sectionId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#94A3B8]/15 bg-[#030C27]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => handleSectionNav('home')}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5CE6FF] rounded-lg"
        >
          <BrandLogo />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Main navigation">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleSectionNav(item.id)}
              className="text-xs xl:text-sm font-medium text-[#94A3B8] transition-colors hover:text-[#5CE6FF] whitespace-nowrap cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="hidden md:flex items-center gap-2">
          {!isOnline && (
            <span
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#5CE6FF]/35 px-2.5 py-1.5 text-xs font-medium text-[#5CE6FF]"
              title={t.nav.offlineBadge}
            >
              <WifiOff className="h-3.5 w-3.5" />
              <span className="hidden xl:inline">{t.nav.offlineBadge}</span>
            </span>
          )}

          <Link
            to="/presentation"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#5CE6FF]/50 px-3 py-2 text-xs font-semibold text-[#5CE6FF] transition-colors hover:bg-[#5CE6FF]/10 whitespace-nowrap"
          >
            <Presentation className="h-3.5 w-3.5" />
            <span>{t.nav.presentationMode}</span>
          </Link>

          <button
            type="button"
            onClick={() => handleSectionNav('contact')}
            className="rounded-lg bg-[#4B8EFF] px-3.5 py-2 text-xs font-bold text-[#07142C] transition-opacity hover:opacity-90 whitespace-nowrap cursor-pointer"
          >
            {t.nav.letsTalk}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#94A3B8]/25 text-white hover:border-[#5CE6FF] cursor-pointer"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer — Strictly #030C27 */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#94A3B8]/15 bg-[#030C27] px-4 pb-6 pt-4 sm:px-6">
          <div className="flex flex-col gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSectionNav(item.id)}
                className="rounded-lg px-3 py-2.5 text-start text-sm font-medium text-[#94A3B8] transition-colors hover:bg-[#5CE6FF]/10 hover:text-white cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="mt-4 flex flex-col gap-2.5 border-t border-[#94A3B8]/15 pt-4">
            <Link
              to="/presentation"
              onClick={() => setMobileOpen(false)}
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-[#5CE6FF]/50 px-4 py-2.5 text-sm font-semibold text-[#5CE6FF]"
            >
              <Presentation className="h-4 w-4" />
              <span>{t.nav.presentationMode}</span>
            </Link>
            <button
              type="button"
              onClick={() => handleSectionNav('contact')}
              className="rounded-lg bg-[#4B8EFF] px-4 py-2.5 text-sm font-bold text-[#07142C] cursor-pointer"
            >
              {t.nav.letsTalk}
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
