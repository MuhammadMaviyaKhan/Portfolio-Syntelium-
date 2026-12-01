import { motion } from 'framer-motion';
import { Building2, Compass, Eye, Globe2, HeartHandshake, Info, Sparkles } from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { companyInfo } from '../../data/company';
import { useLanguage } from '../../context/LanguageContext';

export function AboutSection() {
  const { t, pick } = useLanguage();

  const pillars = [
    { key: 'whoWeAre', icon: Building2 },
    { key: 'mission', icon: Compass },
    { key: 'vision', icon: Eye },
    { key: 'globalApproach', icon: Globe2 },
    { key: 'innovationQuality', icon: Sparkles },
    { key: 'clientFocused', icon: HeartHandshake },
  ];

  return (
    <section id="about" className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.about.eyebrow}
          title={t.about.title}
          subtitle={t.about.subtitle}
        />

        {/* 6 Core Company Identity Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map(({ key, icon: Icon }, index) => {
            const card = t.about.cards[key];
            return (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-[#94A3B8]/15 p-6 transition-colors hover:border-[#5CE6FF]/45"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#5CE6FF]/35 text-[#5CE6FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-xl font-semibold text-white">{card.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#94A3B8]">{card.body}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Target Markets vs Actual Registration Clarity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-[#5CE6FF]/25 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#5CE6FF]">
                <Globe2 className="h-4 w-4" />
                <span>{t.about.marketsSubtitle}</span>
              </div>
              <h3 className="mt-2 font-heading text-2xl font-bold text-white">
                {t.about.marketsTitle}
              </h3>
              <div className="mt-3 flex items-start gap-2.5 rounded-xl border border-[#94A3B8]/15 p-3.5 text-xs sm:text-sm text-[#94A3B8]">
                <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#5CE6FF]" />
                <div>
                  <span className="font-semibold text-white">
                    {pick(companyInfo.registration)}:
                  </span>{' '}
                  {pick(companyInfo.officeDisclosure)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:w-[460px] shrink-0">
              {companyInfo.targetMarkets.map((market) => (
                <div
                  key={market.id}
                  className="flex items-center gap-2.5 rounded-xl border border-[#94A3B8]/20 px-3.5 py-3 transition-colors hover:border-[#5CE6FF]/50"
                >
                  <span className="font-mono text-xs font-bold text-[#5CE6FF]">{market.code}</span>
                  <span className="text-xs sm:text-sm font-medium text-white">
                    {pick(market)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
