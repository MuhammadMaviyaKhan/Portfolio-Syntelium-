import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowUpRight,
  Bot,
  Check,
  Cpu,
  Globe,
  Layers,
  LayoutTemplate,
  Megaphone,
  Mic,
  Search,
  Workflow,
  X,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { servicesData } from '../../data/services';
import { useLanguage } from '../../context/LanguageContext';

const ICON_MAP = {
  Cpu,
  Globe,
  Layers,
  Bot,
  Mic,
  LayoutTemplate,
  Search,
  Megaphone,
  Workflow,
};

export function ExpertiseSection({ onSelectService }) {
  const { t, pick } = useLanguage();
  const [activeService, setActiveService] = useState(null);

  const handleRequestSolution = (serviceTitle) => {
    setActiveService(null);
    if (onSelectService) onSelectService(serviceTitle);
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="expertise"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.expertise.eyebrow}
          title={t.expertise.title}
          subtitle={t.expertise.subtitle}
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {servicesData.map((service, index) => {
            const Icon = ICON_MAP[service.iconName] || Cpu;
            const title = pick(service.title);
            const capabilities = pick(service.capabilities);

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.04 }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-2xl border border-[#94A3B8]/15 p-6 transition-colors hover:border-[#5CE6FF]/55"
              >
                <div>
                  <div className="mb-5 flex items-center justify-between">
                    <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#5CE6FF]/35 text-[#5CE6FF] transition-colors group-hover:bg-[#5CE6FF]/10">
                      <Icon className="h-6 w-6" />
                    </div>
                    <span className="font-mono text-xs text-[#94A3B8]/60">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="font-heading text-lg font-bold text-white group-hover:text-[#5CE6FF] transition-colors">
                    {title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">
                    {pick(service.description)}
                  </p>

                  <div className="mt-5 border-t border-[#94A3B8]/15 pt-4">
                    <p className="mb-2.5 text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                      {t.expertise.capabilitiesLabel}
                    </p>
                    <ul className="space-y-1.5">
                      {capabilities.map((cap) => (
                        <li key={cap} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#5CE6FF]" />
                          <span>{cap}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveService(service)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl border border-[#5CE6FF]/40 px-4 py-2.5 text-xs font-semibold text-[#5CE6FF] transition-colors hover:bg-[#5CE6FF] hover:text-[#07142C] cursor-pointer"
                >
                  <span>{t.expertise.exploreCta}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Solution Detail Modal — Strictly #030C27 */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#030C27]/90 p-4 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={pick(activeService.title)}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-2xl border border-[#5CE6FF]/40 bg-[#030C27] p-6 sm:p-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                    {t.expertise.eyebrow}
                  </span>
                  <h3 className="mt-1 font-heading text-2xl font-bold text-white">
                    {pick(activeService.title)}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-lg border border-[#94A3B8]/25 p-2 text-[#94A3B8] hover:border-[#5CE6FF] hover:text-white cursor-pointer"
                  aria-label="Close"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                {pick(activeService.description)}
              </p>

              <div className="mt-6 rounded-xl border border-[#94A3B8]/15 p-4">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                  {t.expertise.capabilitiesLabel}
                </p>
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {pick(activeService.capabilities).map((cap) => (
                    <div key={cap} className="flex items-center gap-2 text-sm text-white">
                      <Check className="h-4 w-4 shrink-0 text-[#5CE6FF]" />
                      <span>{cap}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveService(null)}
                  className="rounded-xl border border-[#94A3B8]/25 px-4 py-2.5 text-sm font-medium text-[#94A3B8] hover:text-white cursor-pointer"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => handleRequestSolution(pick(activeService.title))}
                  className="rounded-xl bg-[#4B8EFF] px-5 py-2.5 text-sm font-bold text-[#07142C] hover:opacity-90 cursor-pointer"
                >
                  {t.caseStudy.requestSimilar}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
