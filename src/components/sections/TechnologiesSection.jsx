import { motion } from 'framer-motion';
import { SectionHeader } from '../SectionHeader';
import { TechLogo } from '../TechLogo';
import { technologiesData } from '../../data/technologies';
import { useLanguage } from '../../context/LanguageContext';

export function TechnologiesSection() {
  const { t, pick } = useLanguage();

  return (
    <section
      id="technologies"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.technologies.eyebrow}
          title={t.technologies.title}
          subtitle={t.technologies.subtitle}
        />

        {/* Technology Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {technologiesData.map((tech, index) => (
            <motion.div
              key={tech.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index, 14) * 0.025 }}
              whileHover={{ y: -3 }}
              className="group flex flex-col items-start gap-3 rounded-2xl border border-[#94A3B8]/15 p-4 text-start transition-colors hover:border-[#5CE6FF]/45"
            >
              <div className="flex w-full items-center justify-between">
                <TechLogo id={tech.id} className="h-8 w-8" />
                <span className="h-1.5 w-1.5 rounded-full bg-[#5CE6FF] opacity-70" />
              </div>
              <div>
                <p className="font-heading text-sm font-bold text-white">{tech.name}</p>
                <p className="mt-0.5 text-[11px] text-[#94A3B8]">{pick(tech.category)}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
