import { motion } from 'framer-motion';

export function SectionHeader({ eyebrow, title, subtitle, align = 'left' }) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`mb-12 sm:mb-14 ${isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}`}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 ${isCentered ? 'justify-center' : ''}`}
      >
        <span className="h-px w-8 bg-[#5CE6FF]" />
        <span className="font-heading text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] text-[#5CE6FF]">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-heading text-3xl sm:text-4xl lg:text-[42px] font-bold leading-tight tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#94A3B8]">{subtitle}</p>
      )}
    </motion.div>
  );
}
