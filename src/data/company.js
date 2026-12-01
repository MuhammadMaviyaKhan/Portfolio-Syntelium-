/**
 * Editable Company Information Configuration
 * Update brand assets, contact details, registration info, target markets, and verified social URLs here.
 */
export const companyInfo = {
  name: 'Syntelium Technologies',
  portfolioDomain: 'https://portfolio.synteliumtechnologies.com',
  website: import.meta.env.VITE_COMPANY_WEBSITE || 'https://synteliumtechnologies.com',
  email: import.meta.env.VITE_COMPANY_EMAIL || 'info@synteliumtechnologies.com',
  // Official WhatsApp business number (+92 328 2039549)
  whatsappNumber: (import.meta.env.VITE_WHATSAPP_NUMBER || '923282039549').replace(/\D/g, ''),
  get whatsappUrl() {
    return `https://wa.me/${this.whatsappNumber}`;
  },
  whatsappDisplay: '+92 328 2039549',
  logoPath: '/assets/brand/syntelium-logo.png',
  companyProfilePdfPath: '/assets/docs/Syntelium-Technologies-Company-Profile.pdf',

  registration: {
    en: 'USA Registered Company',
  },
  officeDisclosure: {
    en: 'Registered in the United States with distributed engineering and delivery operations. The regions listed below represent our active international target markets rather than physical branch offices.',
  },

  targetMarkets: [
    { id: 'us', code: 'US', en: 'United States' },
    { id: 'uk', code: 'GB', en: 'United Kingdom' },
    { id: 'uae', code: 'AE', en: 'United Arab Emirates' },
    { id: 'sa', code: 'SA', en: 'Saudi Arabia' },
    { id: 'om', code: 'OM', en: 'Oman' },
    { id: 'pk', code: 'PK', en: 'Pakistan' },
  ],

  /**
   * Add only verified official URLs. Leave empty string ('') for any channel not yet active;
   * unconfigured links are clearly handled without dead '#' links.
   */
  socialLinks: [
    {
      id: 'website',
      label: 'Official Website',
      url: 'https://synteliumtechnologies.com',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      url: '', // Set verified URL when ready, e.g. https://www.linkedin.com/company/syntelium-technologies
    },
    {
      id: 'github',
      label: 'GitHub',
      url: '', // Set verified URL when ready
    },
    {
      id: 'instagram',
      label: 'Instagram',
      url: '', // Set verified URL when ready
    },
  ],

  exhibitionContext: {
    en: 'Dubai International Technology Exhibition Edition',
  },
};
