import { useEffect, useState } from 'react';
import emailjs from '@emailjs/browser';
import { QRCodeSVG } from 'qrcode.react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  Loader2,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { companyInfo } from '../../data/company';
import { servicesData } from '../../data/services';
import { useLanguage } from '../../context/LanguageContext';
import { useNetwork } from '../../context/NetworkContext';

/** All portfolio inquiries are delivered to this inbox via the EmailJS template. */
const INQUIRY_RECIPIENT = 'info@synteliumtechnologies.com';
const INQUIRY_SUBJECT = 'New Portfolio Inquiry - Syntelium Technologies';

/**
 * EmailJS configuration — the same service, template and public key used by the official
 * synteliumtechnologies.com contact form. Values come from .env; the official public
 * identifiers are used as a fallback so production builds never ship without them.
 * (The EmailJS public key is designed to be exposed in client-side code.)
 */
const EMAILJS_SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_syntelium').trim();
const EMAILJS_TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_sjv6c6p').trim();
const EMAILJS_PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'EKPZhzb_w5RR4Wukr').trim();
const isEmailConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

const EMPTY_FORM = {
  fullName: '',
  companyName: '',
  email: '',
  phone: '',
  country: '',
  service: '',
  budget: '',
  description: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[\d\s()-]{7,20}$/;

function validateForm(form) {
  const errors = {};
  if (form.fullName.trim().length < 2) errors.fullName = true;
  if (!EMAIL_PATTERN.test(form.email.trim())) errors.email = true;
  if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim())) errors.phone = true;
  if (!form.service) errors.service = true;
  if (form.description.trim().length < 20) errors.description = true;
  return errors;
}

export function ContactSection({ preselectedService = '' }) {
  const { t, pick } = useLanguage();
  const { isOnline } = useNetwork();

  const [form, setForm] = useState({ ...EMPTY_FORM, service: preselectedService || '' });

  useEffect(() => {
    if (preselectedService) {
      setForm((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const [status, setStatus] = useState({ type: 'idle', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState({});


  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }
  };

  const fieldClass = (name, base) =>
    `${base} ${fieldErrors[name] ? 'border-[#F87171]' : 'border-[#94A3B8]/25'}`;

  const renderFieldError = (name) =>
    fieldErrors[name] ? (
      <p id={`${name}-error`} className="mt-1.5 text-[11px] text-[#F87171]">
        {t.contact.form.fieldErrors[name]}
      </p>
    ) : null;

  const buildSummaryText = () => {
    return [
      `Name: ${form.fullName.trim()}`,
      `Company: ${form.companyName.trim() || 'Not provided'}`,
      `Email: ${form.email.trim()}`,
      `Phone: ${form.phone.trim() || 'Not provided'}`,
      `Country: ${form.country.trim() || 'Not provided'}`,
      `Required Service: ${form.service}`,
      `Estimated Budget: ${form.budget || 'To Be Discussed'}`,
      '',
      'Project Description:',
      form.description.trim(),
    ].join('\n');
  };

  /** WhatsApp message: professional greeting plus only the inquiry details the visitor has filled in. */
  const buildWhatsappMessage = () => {
    const details = [
      ['Name', form.fullName],
      ['Company', form.companyName],
      ['Email', form.email],
      ['Phone', form.phone],
      ['Country', form.country],
      ['Required Service', form.service],
      ['Estimated Budget', form.budget],
      ['Project Description', form.description],
    ]
      .map(([label, value]) => [label, String(value || '').trim()])
      .filter(([, value]) => value);

    const lines = [
      'Hello Syntelium Technologies,',
      '',
      'I found your portfolio and would like to schedule a consultation to discuss a project.',
    ];
    if (details.length > 0) {
      lines.push('', 'Inquiry details:', ...details.map(([label, value]) => `${label}: ${value}`));
    }
    lines.push('', 'Thank you. I look forward to your response.');
    return lines.join('\n');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const errors = validateForm(form);
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus({ type: 'error', message: t.contact.form.validationError });
      const firstInvalid = e.currentTarget.querySelector(`[name="${Object.keys(errors)[0]}"]`);
      firstInvalid?.focus();
      return;
    }

    if (!isEmailConfigured) {
      if (import.meta.env.DEV) {
        console.error('[emailjs] Missing VITE_EMAILJS_SERVICE_ID / TEMPLATE_ID / PUBLIC_KEY.');
      }
      setStatus({ type: 'error', message: t.contact.form.unavailableError });
      return;
    }

    if (!isOnline) {
      setStatus({ type: 'error', message: t.contact.form.offlineError });
      return;
    }

    setSubmitting(true);
    setStatus({ type: 'idle', message: '' });

    const fromName = form.fullName.trim();
    const fromEmail = form.email.trim();
    const phone = form.phone.trim() || 'Not provided';
    const company = form.companyName.trim() || 'Not provided';
    const country = form.country.trim() || 'Not provided';
    const budget = form.budget || 'To Be Discussed';
    const description = form.description.trim();
    const pageUrl = typeof window !== 'undefined' ? window.location.href : companyInfo.portfolioDomain;
    const submittedAt = new Date().toLocaleString('en-US', { dateStyle: 'full', timeStyle: 'short' });
    const summary = [buildSummaryText(), '', `Page: ${pageUrl}`, `Submitted: ${submittedAt}`].join('\n');

    // Parameter names match the official Syntelium Technologies EmailJS template
    // (from_name, from_email, phone, service, message, page_url, company, submitted_at, ...).
    // `message` carries every field so the email is complete even if the template only renders {{message}}.
    const templateParams = {
      to_email: INQUIRY_RECIPIENT,
      to_name: 'Syntelium Technologies',
      subject: INQUIRY_SUBJECT,
      from_name: fromName,
      from_email: fromEmail,
      reply_to: fromEmail,
      phone,
      company,
      company_name: company,
      country,
      service: form.service,
      required_service: form.service,
      estimated_budget: budget,
      budget,
      message: summary,
      project_details: description,
      page_url: pageUrl,
      submitted_at: submittedAt,
      source: 'Exhibition Portfolio',
      // Aliases for templates built with EmailJS's other common variable names.
      name: fromName,
      email: fromEmail,
      user_name: fromName,
      user_email: fromEmail,
    };

    try {
      const response = await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY,
      });

      // Only confirm success after EmailJS reports successful delivery (HTTP 200).
      if (response?.status !== 200) {
        const unexpected = new Error('Unexpected EmailJS response');
        unexpected.status = response?.status;
        throw unexpected;
      }

      setStatus({ type: 'success', message: t.contact.form.successMessage });
      setFieldErrors({});
      setForm(EMPTY_FORM);
    } catch (error) {
      if (import.meta.env.DEV) {
        console.error('[emailjs] send failed', { status: error?.status, text: error?.text });
      }
      const offline = !navigator.onLine || error?.status === 0;
      setStatus({
        type: 'error',
        message: offline ? t.contact.form.offlineError : t.contact.form.sendError,
      });
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappHref = `${companyInfo.whatsappUrl}?text=${encodeURIComponent(buildWhatsappMessage())}`;

  const mailtoHref = `mailto:${companyInfo.email}?subject=${encodeURIComponent(
    `Project Inquiry — ${form.service || 'Syntelium Technologies'}`
  )}&body=${encodeURIComponent(buildSummaryText())}`;

  const activeSocials = companyInfo.socialLinks.filter((s) => Boolean(s.url));

  return (
    <section
      id="contact"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.contact.eyebrow}
          title={t.contact.title}
          subtitle={t.contact.subtitle}
        />

        <div className="grid gap-10 lg:grid-cols-12">
          {/* Inquiry Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="rounded-2xl border border-[#94A3B8]/20 p-6 sm:p-8 lg:col-span-7"
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.fullName} *
                </label>
                <input
                  type="text"
                  name="fullName"
                  required
                  value={form.fullName}
                  onChange={handleChange}
                  autoComplete="name"
                  aria-invalid={Boolean(fieldErrors.fullName)}
                  aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined}
                  className={fieldClass('fullName', 'w-full rounded-xl border bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none')}
                />
                {renderFieldError('fullName')}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.companyName}
                </label>
                <input
                  type="text"
                  name="companyName"
                  value={form.companyName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#94A3B8]/25 bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.email} *
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  value={form.email}
                  onChange={handleChange}
                  autoComplete="email"
                  aria-invalid={Boolean(fieldErrors.email)}
                  aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                  className={fieldClass('email', 'w-full rounded-xl border bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none')}
                />
                {renderFieldError('email')}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.phone}
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  autoComplete="tel"
                  aria-invalid={Boolean(fieldErrors.phone)}
                  aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
                  className={fieldClass('phone', 'w-full rounded-xl border bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none')}
                />
                {renderFieldError('phone')}
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.country}
                </label>
                <input
                  type="text"
                  name="country"
                  value={form.country}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#94A3B8]/25 bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.service} *
                </label>
                <select
                  name="service"
                  required
                  value={form.service}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.service)}
                  aria-describedby={fieldErrors.service ? 'service-error' : undefined}
                  className={fieldClass('service', 'w-full rounded-xl border bg-[#030C27] px-4 py-3 text-sm text-white focus:border-[#5CE6FF] focus:outline-none')}
                >
                  <option value="">-- {t.contact.form.service} --</option>
                  {servicesData.map((s) => {
                    const label = pick(s.title);
                    return (
                      <option key={s.id} value={label}>
                        {label}
                      </option>
                    );
                  })}
                </select>
                {renderFieldError('service')}
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.budget}
                </label>
                <select
                  name="budget"
                  value={form.budget}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#94A3B8]/25 bg-[#030C27] px-4 py-3 text-sm text-white focus:border-[#5CE6FF] focus:outline-none"
                >
                  {t.contact.form.budgetOptions.map((opt, idx) => (
                    <option key={opt} value={idx === 0 ? '' : opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1.5 block text-xs font-semibold text-[#94A3B8]">
                  {t.contact.form.description} *
                </label>
                <textarea
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={handleChange}
                  aria-invalid={Boolean(fieldErrors.description)}
                  aria-describedby={fieldErrors.description ? 'description-error' : undefined}
                  className={fieldClass('description', 'w-full rounded-xl border bg-[#030C27] px-4 py-3 text-sm text-white placeholder-[#94A3B8]/40 focus:border-[#5CE6FF] focus:outline-none')}
                />
                {renderFieldError('description')}
              </div>
            </div>

            {status.type !== 'idle' && (
              <div
                role={status.type === 'error' ? 'alert' : 'status'}
                aria-live="polite"
                className={`mt-5 flex items-start gap-2.5 rounded-xl border p-4 text-sm ${
                  status.type === 'success'
                    ? 'border-[#5CE6FF] text-[#5CE6FF]'
                    : status.type === 'info'
                    ? 'border-[#5CE6FF]/50 text-[#94A3B8]'
                    : 'border-[#F87171]/60 text-white'
                }`}
              >
                {status.type === 'success' ? (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                ) : (
                  <AlertCircle
                    className={`mt-0.5 h-4 w-4 shrink-0 ${
                      status.type === 'error' ? 'text-[#F87171]' : 'text-[#5CE6FF]'
                    }`}
                  />
                )}
                <span>{status.message}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              aria-busy={submitting}
              className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#4B8EFF] px-6 py-3.5 text-sm font-bold text-[#07142C] transition-opacity hover:opacity-90 disabled:opacity-60 disabled:cursor-wait cursor-pointer"
            >
              {submitting ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              <span>{submitting ? t.contact.form.sending : t.contact.form.submit}</span>
            </button>
          </form>

          {/* Direct Channels & QR Code */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#94A3B8]/20 p-6">
              <h3 className="font-heading text-lg font-bold text-white">
                {t.contact.directChannels}
              </h3>

              <div className="mt-5 grid gap-3">
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-xl border border-[#5CE6FF]/45 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#5CE6FF]/10"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <MessageCircle className="h-4 w-4 text-[#5CE6FF]" />
                    <span>{t.contact.whatsappBtn}</span>
                  </span>
                  <span className="text-xs text-[#94A3B8] whitespace-nowrap">
                    {companyInfo.whatsappDisplay}
                  </span>
                </a>

                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-between rounded-xl border border-[#94A3B8]/20 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#5CE6FF]"
                >
                  <span className="inline-flex min-w-0 items-center gap-2.5">
                    <Mail className="h-4 w-4 text-[#5CE6FF]" />
                    <span className="min-w-0 break-all">
                      {t.contact.emailBtn}: {companyInfo.email}
                    </span>
                  </span>
                  <ExternalLink className="h-4 w-4 text-[#5CE6FF]" />
                </a>

                <a
                  href={companyInfo.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-between rounded-xl border border-[#94A3B8]/20 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#5CE6FF]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <ExternalLink className="h-4 w-4 text-[#5CE6FF]" />
                    <span>{t.contact.websiteBtn}</span>
                  </span>
                  <span className="text-xs text-[#94A3B8]">synteliumtechnologies.com</span>
                </a>

                {/* Shown only when the original company profile PDF exists in public/assets/docs/ */}
                {__COMPANY_PROFILE_AVAILABLE__ && (
                  <a
                    href={companyInfo.companyProfilePdfPath}
                    download="Syntelium-Technologies-Company-Profile.pdf"
                    type="application/pdf"
                    className="inline-flex items-center justify-between rounded-xl border border-[#5CE6FF]/45 px-4 py-3 text-sm font-semibold text-[#5CE6FF] transition-colors hover:bg-[#5CE6FF] hover:text-[#07142C] cursor-pointer"
                  >
                    <span className="inline-flex items-center gap-2.5">
                      <Download className="h-4 w-4" />
                      <span>{t.contact.profileBtn}</span>
                    </span>
                  </a>
                )}
              </div>
            </div>

            {/* QR Code Card — Links directly to official website */}
            <div className="flex items-center gap-5 rounded-2xl border border-[#5CE6FF]/30 p-6">
              <div className="rounded-xl border border-[#5CE6FF]/40 bg-[#030C27] p-3 shrink-0">
                <QRCodeSVG
                  value={companyInfo.website}
                  size={104}
                  bgColor="#030C27"
                  fgColor="#FFFFFF"
                  level="M"
                />
              </div>
              <div className="min-w-0">
                <h4 className="font-heading text-base font-bold text-white">
                  {t.contact.qrTitle}
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-[#94A3B8]">
                  {t.contact.qrCaption}
                </p>
                <p className="mt-2 break-all font-mono text-xs text-[#5CE6FF]">{companyInfo.website}</p>
              </div>
            </div>

            {/* Verified Social Media Links */}
            <div className="rounded-2xl border border-[#94A3B8]/20 p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                {t.contact.socialTitle}
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {activeSocials.map((social) => (
                  <a
                    key={social.id}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[#94A3B8]/25 px-3 py-1.5 text-xs font-medium text-white hover:border-[#5CE6FF] hover:text-[#5CE6FF]"
                  >
                    <span>{social.label}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
