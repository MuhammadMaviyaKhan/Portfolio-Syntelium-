import { createContext, useContext } from 'react';
import { translations } from '../data/translations';

/**
 * English-only copy provider.
 * `t` exposes the portfolio copy and `pick` reads the English value from data objects
 * shaped like { en: '...' } (or returns plain strings unchanged).
 */
const LanguageContext = createContext(null);

const t = translations.en;

const pick = (localizedObj) => {
  if (!localizedObj) return '';
  if (typeof localizedObj === 'string') return localizedObj;
  return localizedObj.en || '';
};

const value = { t, pick };

export function LanguageProvider({ children }) {
  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used inside LanguageProvider');
  return ctx;
}
