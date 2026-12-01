import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Compass,
  LifeBuoy,
  Map,
  PenTool,
  Rocket,
  ShieldCheck,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { processSteps } from '../../data/process';
import { useLanguage } from '../../context/LanguageContext';

const STEP_ICONS = {
  Compass,
  Map,
  PenTool,
  Code2,
  ShieldCheck,
  Rocket,
  LifeBuoy,
};

export function ProcessSection() {
  const { t, pick } = useLanguage();
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = processSteps[activeIndex] || processSteps[0];
  const CurrentIcon = STEP_ICONS[currentStep.iconName] || Compass;

  return (
    <section
      id="process"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        {/* Animated Horizontal Timeline */}
        <div className="relative overflow-x-auto pb-4">
          <div className="relative flex min-w-[760px] items-start justify-between gap-3">
            {/* Horizontal Connector Line */}
            <div
              aria-hidden="true"
              className="absolute top-7 right-8 left-8 h-px bg-[#94A3B8]/20"
            />

            {processSteps.map((step, index) => {
              const Icon = STEP_ICONS[step.iconName] || Compass;
              const isActive = index === activeIndex;

              return (
                <motion.button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="relative z-10 flex flex-1 flex-col items-center text-center group cursor-pointer px-1"
                >
                  <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl border bg-[#030C27] transition-colors ${
                      isActive
                        ? 'border-[#5CE6FF] text-[#5CE6FF]'
                        : 'border-[#94A3B8]/25 text-[#94A3B8] group-hover:border-[#5CE6FF]/60 group-hover:text-white'
                    }`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>

                  <span
                    className={`mt-3 font-mono text-xs font-bold ${
                      isActive ? 'text-[#5CE6FF]' : 'text-[#94A3B8]/70'
                    }`}
                  >
                    {step.number}
                  </span>

                  <span
                    className={`mt-1 font-heading text-xs sm:text-sm font-semibold leading-snug ${
                      isActive ? 'text-white' : 'text-[#94A3B8]'
                    }`}
                  >
                    {pick(step.title)}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Active Stage Detail Card */}
        <motion.div
          key={currentStep.number}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-6 rounded-2xl border border-[#5CE6FF]/35 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#5CE6FF]/40 text-[#5CE6FF]">
                <CurrentIcon className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#5CE6FF]">
                  Stage {currentStep.number}
                </span>
                <h3 className="mt-1 font-heading text-xl sm:text-2xl font-bold text-white">
                  {pick(currentStep.title)}
                </h3>
                <p className="mt-2 max-w-2xl text-sm sm:text-base leading-relaxed text-[#94A3B8]">
                  {pick(currentStep.description)}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#94A3B8]/20 px-4 py-3 shrink-0">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                {t.process.deliverableLabel}
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                {pick(currentStep.deliverable)}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
