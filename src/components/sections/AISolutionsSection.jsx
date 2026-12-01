import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Bot,
  Cpu,
  Headphones,
  Mic,
  Play,
  Sparkles,
  Workflow,
  Zap,
} from 'lucide-react';
import { SectionHeader } from '../SectionHeader';
import { useLanguage } from '../../context/LanguageContext';

const AI_ICONS = {
  chatbots: Bot,
  voice: Mic,
  bpa: Zap,
  support: Headphones,
  workflow: Workflow,
  integration: Cpu,
};

export function AISolutionsSection() {
  const { t } = useLanguage();
  const [selectedScenarioIdx, setSelectedScenarioIdx] = useState(0);
  const scenarios = t.ai.scenarios;
  const currentScenario = scenarios[selectedScenarioIdx] || scenarios[0];

  return (
    <section
      id="ai-solutions"
      className="border-t border-[#94A3B8]/15 bg-[#030C27] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow={t.ai.eyebrow}
          title={t.ai.title}
          subtitle={t.ai.subtitle}
        />

        {/* 6 AI Capabilities */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.ai.capabilities.map((cap, index) => {
            const Icon = AI_ICONS[cap.id] || Bot;
            return (
              <motion.div
                key={cap.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="rounded-2xl border border-[#94A3B8]/15 p-6 transition-colors hover:border-[#5CE6FF]/50"
              >
                <div className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#5CE6FF]/35 text-[#5CE6FF]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-heading text-lg font-bold text-white">{cap.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#94A3B8]">{cap.desc}</p>
              </motion.div>
            );
          })}
        </div>

        {/* Conceptual Interactive Demo Panel (100% Offline Capable) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="mt-12 rounded-2xl border border-[#5CE6FF]/35 p-6 sm:p-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#94A3B8]/15 pb-5">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#5CE6FF]/40 px-3 py-1 text-xs font-semibold text-[#5CE6FF]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>{t.ai.demoBadge}</span>
              </span>
              <h3 className="mt-3 font-heading text-xl sm:text-2xl font-bold text-white">
                {t.ai.interactiveTitle}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#94A3B8]">
                {t.ai.interactiveSubtitle}
              </p>
            </div>
          </div>

          <div className="mt-6 grid gap-6 lg:grid-cols-12">
            {/* Scenario Selector */}
            <div className="space-y-3 lg:col-span-4">
              {scenarios.map((scenario, idx) => {
                const active = idx === selectedScenarioIdx;
                return (
                  <button
                    key={scenario.id}
                    type="button"
                    onClick={() => setSelectedScenarioIdx(idx)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3.5 text-start text-sm font-semibold transition-colors cursor-pointer ${
                      active
                        ? 'border-[#5CE6FF] bg-[#5CE6FF]/10 text-white'
                        : 'border-[#94A3B8]/20 text-[#94A3B8] hover:border-[#5CE6FF]/45 hover:text-white'
                    }`}
                  >
                    <span>{scenario.label}</span>
                    <Play className={`h-4 w-4 shrink-0 ${active ? 'text-[#5CE6FF]' : 'opacity-40'}`} />
                  </button>
                );
              })}
            </div>

            {/* Simulated Pipeline & Output */}
            <div className="rounded-xl border border-[#94A3B8]/20 p-5 lg:col-span-8">
              <div className="mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                  Sample Input
                </p>
                <p className="mt-1.5 rounded-lg border border-[#94A3B8]/15 px-4 py-3 text-sm text-white">
                  “{currentScenario.prompt}”
                </p>
              </div>

              <div className="mb-4">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                  Conceptual Processing Pipeline
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2">
                  {currentScenario.pipeline.map((step, i) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="rounded-lg border border-[#5CE6FF]/30 px-3 py-1 text-xs font-medium text-white">
                        {i + 1}. {step}
                      </span>
                      {i < currentScenario.pipeline.length - 1 && (
                        <span className="text-xs text-[#5CE6FF]">→</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                  Conceptual Demo Output
                </p>
                <p className="mt-1.5 rounded-lg border border-[#5CE6FF]/30 px-4 py-3.5 text-sm leading-relaxed text-[#94A3B8]">
                  {currentScenario.response}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
