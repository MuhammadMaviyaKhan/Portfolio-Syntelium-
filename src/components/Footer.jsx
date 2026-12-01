import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ExternalLink, Mail, Presentation, Wifi, WifiOff } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { companyInfo } from '../data/company';
import { useLanguage } from '../context/LanguageContext';
import { useNetwork } from '../context/NetworkContext';

export function Footer() {
  const { t, pick } = useLanguage();
  const { isOnline } = useNetwork();
  const location = useLocation();
  const navigate = useNavigate();

  const jumpTo = (sectionId) => {
    if (location.pathname !== '/') {
      navigate(`/#${sectionId}`);
      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="border-t border-[#94A3B8]/15 bg-[#030C27] pt-14 pb-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <BrandLogo />
            <p className="mt-4 text-sm leading-relaxed text-[#94A3B8]">{t.footer.tagline}</p>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#5CE6FF]/30 px-3 py-1 text-xs text-[#5CE6FF]">
              {isOnline ? <Wifi className="h-3.5 w-3.5" /> : <WifiOff className="h-3.5 w-3.5" />}
              <span>{isOnline ? t.nav.onlineBadge : t.nav.offlineBadge}</span>
            </div>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#94A3B8]">
              {[
                ['about', t.nav.about],
                ['expertise', t.nav.expertise],
                ['portfolio', t.nav.portfolio],
                ['technologies', t.nav.technologies],
                ['process', t.nav.process],
                ['contact', t.nav.contact],
              ].map(([id, label]) => (
                <li key={id}>
                  <button
                    type="button"
                    onClick={() => jumpTo(id)}
                    className="transition-colors hover:text-[#5CE6FF] cursor-pointer"
                  >
                    {label}
                  </button>
                </li>
              ))}
              <li>
                <Link
                  to="/presentation"
                  className="inline-flex items-center gap-1.5 text-[#5CE6FF] hover:underline"
                >
                  <Presentation className="h-3.5 w-3.5" />
                  <span>{t.nav.presentationMode}</span>
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white">
              {t.footer.contact}
            </h3>
            <div className="mt-4 space-y-3 text-sm text-[#94A3B8]">
              <p className="text-xs font-medium text-[#5CE6FF]">{pick(companyInfo.registration)}</p>
              <a
                href={`mailto:${companyInfo.email}`}
                className="flex items-center gap-2 transition-colors hover:text-[#5CE6FF]"
              >
                <Mail className="h-4 w-4 text-[#5CE6FF]" />
                <span>{companyInfo.email}</span>
              </a>
              <a
                href={companyInfo.website}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#5CE6FF]"
              >
                <ExternalLink className="h-4 w-4 text-[#5CE6FF]" />
                <span>synteliumtechnologies.com</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#94A3B8]/15 pt-6 text-xs text-[#94A3B8]/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {t.footer.rights}
          </p>
          <p>{t.footer.exhibitionNote}</p>
        </div>
      </div>
    </footer>
  );
}
