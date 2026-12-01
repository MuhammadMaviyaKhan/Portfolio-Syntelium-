import {
  siC,
  siCplusplus,
  siDart,
  siDocker,
  siDotnet,
  siFirebase,
  siFlutter,
  siGooglecloud,
  siGooglegemini,
  siLangchain,
  siMake,
  siN8n,
  siPostgresql,
  siPython,
  siPytorch,
  siReact,
  siTensorflow,
  siZapier,
} from 'simple-icons';

/**
 * Official brand marks (Simple Icons, CC0) for the extended technology stack.
 * Colors are the brand colors, lightened where needed for contrast on the #030c27 background.
 */
const BRAND_ICONS = {
  python: { icon: siPython, color: '#5A9FD4' },
  c: { icon: siC, color: '#A8B9CC' },
  cplusplus: { icon: siCplusplus, color: '#659AD2' },
  dotnet: { icon: siDotnet, color: '#8A6CFF' },
  flutter: { icon: siFlutter, color: '#54C5F8' },
  dart: { icon: siDart, color: '#2CB7F6' },
  'react-native': { icon: siReact, color: '#61DAFB' },
  gemini: { icon: siGooglegemini, color: '#8E75B2' },
  langchain: { icon: siLangchain, color: '#7FC8FF' },
  tensorflow: { icon: siTensorflow, color: '#FF6F00' },
  pytorch: { icon: siPytorch, color: '#EE4C2C' },
  n8n: { icon: siN8n, color: '#FF91AC' },
  make: { icon: siMake, color: '#A259FF' },
  zapier: { icon: siZapier, color: '#FF4F00' },
  postgresql: { icon: siPostgresql, color: '#699EEB' },
  firebase: { icon: siFirebase, color: '#FFCA28' },
  docker: { icon: siDocker, color: '#2496ED' },
  'google-cloud': { icon: siGooglecloud, color: '#4285F4' },
};

/**
 * Local inline vector marks for all verified technologies.
 * Bundled directly to guarantee crisp rendering and 100% offline exhibition reliability.
 */
export function TechLogo({ id, className = 'h-7 w-7' }) {
  const brand = BRAND_ICONS[id];
  if (brand) {
    return (
      <svg viewBox="0 0 24 24" className={className} role="img" aria-label={brand.icon.title}>
        <path d={brand.icon.path} fill={brand.color} />
      </svg>
    );
  }

  switch (id) {
    case 'csharp':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M16 3.5l10.8 6.25v12.5L16 28.5 5.2 22.25V9.75L16 3.5z" stroke="#A179DC" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16.5 12.2a4.6 4.6 0 1 0 0 7.6" stroke="#A179DC" strokeWidth="2" strokeLinecap="round" />
          <path d="M20.2 13.2v5.6M22.8 13.2v5.6M18.9 14.8h5.2M18.9 17.2h5.2" stroke="#A179DC" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'java':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M8 17h14v4.5c0 3-2.7 5.5-6 5.5h-2c-3.3 0-6-2.5-6-5.5V17z" stroke="#F89820" strokeWidth="2" strokeLinejoin="round" />
          <path d="M22 18.5h1.8a2.6 2.6 0 0 1 0 5.2H21.5" stroke="#F89820" strokeWidth="2" strokeLinecap="round" />
          <path d="M13 4.5c-1.6 1.6 1.6 3 0 4.6M17 6c-1.6 1.6 1.6 3 0 4.6M15 9.5c-1.2 1.2 1.2 2.2 0 3.4" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 29h20" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'openai':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" role="img" aria-label="OpenAI">
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <rect
              key={angle}
              x="12.6"
              y="4"
              width="6.8"
              height="14"
              rx="3.4"
              transform={`rotate(${angle} 16 16)`}
              stroke="#F9FAFC"
              strokeWidth="1.6"
            />
          ))}
        </svg>
      );
    case 'aws':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none" role="img" aria-label="AWS">
          <text x="16" y="17" textAnchor="middle" fontFamily="'DM Sans', sans-serif" fontWeight="700" fontSize="11" fill="#F9FAFC">
            aws
          </text>
          <path d="M6.5 21.5c5.6 3.4 13.4 3.4 19 0" stroke="#FF9900" strokeWidth="2" strokeLinecap="round" />
          <path d="M23 20.2l2.8 1.1-1 2.7" stroke="#FF9900" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'html5':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M5 4h22l-2 22-9 2.5L7 26 5 4z" stroke="#E34F26" strokeWidth="2" />
          <path d="M10 10h12l-.5 4H14l.3 3.5h6.9L20.5 23l-4.5 1.3-4.5-1.3-.3-3" stroke="#E34F26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'css3':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M5 4h22l-2 22-9 2.5L7 26 5 4z" stroke="#1572B6" strokeWidth="2" />
          <path d="M10 10h12l-1 4.5H13l-.3 3h8l-.8 5.2-3.9 1.3-3.9-1.3-.3-2.5" stroke="#1572B6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'javascript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="#F7DF1E" strokeWidth="2" />
          <path d="M14 14v7c0 1.7-1 2.6-2.5 2.6-1 0-1.8-.4-2.3-1.1" stroke="#F7DF1E" strokeWidth="2" strokeLinecap="round" />
          <path d="M22.5 15.5c-.5-.9-1.4-1.4-2.5-1.4-1.4 0-2.4.8-2.4 2 0 1.3 1 1.8 2.5 2.3 1.5.5 2.5 1 2.5 2.5 0 1.5-1.2 2.5-2.9 2.5-1.4 0-2.5-.6-3.1-1.6" stroke="#F7DF1E" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'typescript':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="4" y="4" width="24" height="24" rx="4" stroke="#3178C6" strokeWidth="2" />
          <path d="M9 14h7M12.5 14v9.5" stroke="#3178C6" strokeWidth="2" strokeLinecap="round" />
          <path d="M23 15.6c-.5-.8-1.3-1.2-2.3-1.2-1.3 0-2.2.7-2.2 1.8 0 1.2.9 1.7 2.3 2.1 1.4.5 2.3 1 2.3 2.3 0 1.4-1.1 2.3-2.7 2.3-1.3 0-2.3-.5-2.9-1.4" stroke="#3178C6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'react':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="2.4" fill="#61DAFB" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" stroke="#61DAFB" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(60 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
          <ellipse cx="16" cy="16" rx="12" ry="4.8" transform="rotate(120 16 16)" stroke="#61DAFB" strokeWidth="1.8" />
        </svg>
      );
    case 'nodejs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M16 3.5L26.5 9.6v12.8L16 28.5 5.5 22.4V9.6L16 3.5z" stroke="#339933" strokeWidth="2" strokeLinejoin="round" />
          <path d="M13 20V12l6 8v-8" stroke="#339933" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'expressjs':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="3" y="6" width="26" height="20" rx="4" stroke="#94A3B8" strokeWidth="1.8" />
          <path d="M8.5 19.5c0-3 2-5 4.2-5 2 0 3.3 1.4 3.3 3.5H8.8c.2 1.6 1.5 2.7 3.4 2.7 1.1 0 2-.3 2.8-.9M19 14.5l5 7M24 14.5l-5 7" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mongodb':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M16 4c4.2 4.5 6.5 8.8 6.5 13.3 0 4.6-2.8 8-6.5 9.7-3.7-1.7-6.5-5.1-6.5-9.7C9.5 12.8 11.8 8.5 16 4z" stroke="#47A248" strokeWidth="2" strokeLinejoin="round" />
          <path d="M16 10v19" stroke="#47A248" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'php':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <ellipse cx="16" cy="16" rx="13" ry="8.5" stroke="#8892BF" strokeWidth="2" />
          <path d="M8.5 20v-7h2.2c1.2 0 1.9.7 1.9 1.8s-.7 1.8-1.9 1.8H8.5M15 20v-9M15 15h2.2c1 0 1.7.7 1.7 1.7V20M21.5 20v-7h2.2c1.2 0 1.9.7 1.9 1.8s-.7 1.8-1.9 1.8h-2.2" stroke="#8892BF" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'mysql':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <ellipse cx="16" cy="8.5" rx="9.5" ry="3.5" stroke="#5CE6FF" strokeWidth="1.8" />
          <path d="M6.5 8.5v15c0 1.9 4.2 3.5 9.5 3.5s9.5-1.6 9.5-3.5v-15" stroke="#5CE6FF" strokeWidth="1.8" />
          <path d="M6.5 16c0 1.9 4.2 3.5 9.5 3.5s9.5-1.6 9.5-3.5" stroke="#5CE6FF" strokeWidth="1.8" />
        </svg>
      );
    case 'wordpress':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="16" cy="16" r="11.5" stroke="#38BDF8" strokeWidth="2" />
          <path d="M8.5 12l4.2 11 3.3-8.5 3.3 8.5 4.2-11" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case 'tailwind':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M16 8c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C18.08 15.27 19.77 17 23.5 17c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C21.42 9.73 19.73 8 16 8zM8.5 17c-4 0-6.5 2-7.5 6 1.5-2 3.25-2.75 5.25-2.25 1.14.28 1.96 1.11 2.86 2.03C10.58 24.27 12.27 26 16 26c4 0 6.5-2 7.5-6-1.5 2-3.25 2.75-5.25 2.25-1.14-.28-1.96-1.11-2.86-2.03C13.92 18.73 12.23 17 8.5 17z" stroke="#06B6D4" strokeWidth="1.7" strokeLinejoin="round" />
        </svg>
      );
    case 'github':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <path d="M16 4.5C9.65 4.5 4.5 9.65 4.5 16c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.25.45-2.28 1.19-3.08-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.8 1.19 1.83 1.19 3.08 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56A11.5 11.5 0 0 0 27.5 16C27.5 9.65 22.35 4.5 16 4.5z" stroke="#FFFFFF" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
      );
    case 'rest-apis':
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <circle cx="7" cy="16" r="3" stroke="#5CE6FF" strokeWidth="1.8" />
          <circle cx="25" cy="9" r="3" stroke="#5CE6FF" strokeWidth="1.8" />
          <circle cx="25" cy="23" r="3" stroke="#5CE6FF" strokeWidth="1.8" />
          <path d="M9.8 14.8l12.4-4.6M9.8 17.2l12.4 4.6" stroke="#5CE6FF" strokeWidth="1.8" />
        </svg>
      );
    case 'ai-integrations':
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} fill="none">
          <rect x="8" y="8" width="16" height="16" rx="3" stroke="#5CE6FF" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="3" stroke="#5CE6FF" strokeWidth="1.8" />
          <path d="M12 4v4M20 4v4M12 24v4M20 24v4M4 12h4M4 20h4M24 12h4M24 20h4" stroke="#5CE6FF" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
  }
}
