import { motion } from 'framer-motion';
import { ArrowRight, Globe2, ShieldCheck, Sparkles } from 'lucide-react';
import { NeuralCanvas } from '../NeuralCanvas';
import { useLanguage } from '../../context/LanguageContext';

export function HeroSection() {
  const { t } = useLanguage();

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const pillarIcons = [ShieldCheck, Sparkles, Globe2];

  return (
    <section
      id="home"
      className="relative flex min-h-[calc(100vh-72px)] items-center overflow-hidden bg-[#030C27] py-16 sm:py-24"
    >
      {/* Subtle architectural grid lines — purely border strokes, zero background gradients */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184,0.08) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left / Main Copy */}
        <div className="lg:col-span-7">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 rounded-full border border-[#5CE6FF]/35 px-4 py-1.5"
          >
            <span className="h-2 w-2 rounded-full bg-[#5CE6FF]" />
            <span className="font-heading text-xs font-semibold uppercase tracking-[0.18em] text-[#5CE6FF]">
              {t.hero.eyebrow}
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mt-6 font-heading text-4xl font-bold leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-[58px]"
          >
            {t.hero.headline}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-[#94A3B8] sm:text-lg"
          >
            {t.hero.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.24 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <button
              type="button"
              onClick={() => scrollTo('portfolio')}
              className="inline-flex items-center gap-2 rounded-xl bg-[#4B8EFF] px-6 py-3.5 text-sm font-bold text-[#07142C] transition-opacity hover:opacity-90 cursor-pointer"
            >
              <span>{t.hero.primaryCta}</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="inline-flex items-center gap-2 rounded-xl border border-[#94A3B8]/30 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:border-[#5CE6FF] hover:text-[#5CE6FF] cursor-pointer"
            >
              <span>{t.hero.secondaryCta}</span>
            </button>
          </motion.div>

          {/* Verified Company Identity Pillars (No fabricated metrics) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="mt-11 grid gap-3 sm:grid-cols-3"
          >
            {t.hero.pillars.map((pillar, idx) => {
              const Icon = pillarIcons[idx] || ShieldCheck;
              return (
                <div
                  key={pillar}
                  className="flex items-center gap-3 rounded-xl border border-[#94A3B8]/15 px-4 py-3.5"
                >
                  <Icon className="h-5 w-5 shrink-0 text-[#5CE6FF]" />
                  <span className="text-xs sm:text-sm font-medium text-white">{pillar}</span>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Right / Interconnected Digital Node Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-square max-h-[460px] w-full overflow-hidden rounded-2xl border border-[#5CE6FF]/25 bg-[#030C27]">
            <NeuralCanvas className="absolute inset-0" />

            {/* Clean overlay HUD markers */}
            <div className="relative z-10 flex h-full flex-col justify-between p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-md border border-[#5CE6FF]/35 bg-[#030C27]/85 px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-[#5CE6FF]">
                  {t.hero.exhibitionTag}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#5CE6FF]" />
              </div>

              <div className="space-y-2.5 rounded-xl border border-[#94A3B8]/20 bg-[#030C27]/90 p-4 backdrop-blur-xs">
                <div className="flex items-center justify-between text-xs text-[#94A3B8]">
                  <span>Core Architecture</span>
                  <span className="font-mono text-[#5CE6FF]">REACT • NODE • AI</span>
                </div>
                <div className="h-px bg-[#94A3B8]/15" />
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="rounded-lg border border-[#94A3B8]/15 p-2">
                    <p className="font-heading text-xs font-semibold text-white">Software</p>
                    <p className="text-[10px] text-[#5CE6FF]">POS & Web Apps</p>
                  </div>
                  <div className="rounded-lg border border-[#94A3B8]/15 p-2">
                    <p className="font-heading text-xs font-semibold text-white">AI Systems</p>
                    <p className="text-[10px] text-[#5CE6FF]">Chat & Voice</p>
                  </div>
                  <div className="rounded-lg border border-[#94A3B8]/15 p-2">
                    <p className="font-heading text-xs font-semibold text-white">Growth</p>
                    <p className="text-[10px] text-[#5CE6FF]">SEO & Meta Ads</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
