import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Cpu,
  Globe2,
  Headphones,
  Lock,
  MessageSquare,
  Sliders,
  TrendingUp,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { whyChooseUsData } from '../../data/whyChooseUs';
import { useLanguage } from '../../context/LanguageContext';

const WHY_ICONS = {
  Sliders,
  Cpu,
  TrendingUp,
  Lock,
  MessageSquare,
  Globe2,
  CheckCircle2,
  Headphones,
};

export function WhyChooseUsSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="why-us"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.whyUs.eyebrow}
          title={t.whyUs.title}
          subtitle={t.whyUs.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {whyChooseUsData.map((item, index) => {
            const Icon = WHY_ICONS[item.iconName] || CheckCircle2;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.04 }}
                className="rounded-2xl border border-[#94A3B8]/15 p-6 transition-colors hover:border-[#5CE6FF]/50"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#5CE6FF]/35 text-[#5CE6FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">{pick(item.title)}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">
                  {pick(item.description)}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
