import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { EXPERTISE_ITEMS } from '../data/technologies';
import { useI18n } from '../i18n';

export function ExpertiseSection() {
  const { t } = useI18n();

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 border-t border-[var(--border-hairline)]">
      <Reveal>
        <div className="max-w-2xl space-y-1 sm:space-y-2 mb-5 sm:mb-8">
          <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {t.expertise.sectionTitle}
          </h2>
          <p className="text-xs sm:text-base font-medium text-[var(--text-secondary)]">
            {t.expertise.sectionSubtitle}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-5">
        {EXPERTISE_ITEMS.map((item, idx) => {
          const copy = t.expertise.items[item.id];
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.35,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -2 }}
              className="rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3.5 sm:p-6 space-y-1.5 sm:space-y-2.5 transition-colors duration-150 hover:border-[var(--border-strong)] shadow-xs dark:shadow-none"
            >
              <span className="block font-mono-code text-[11px] sm:text-xs font-semibold text-[var(--accent)]">
                {item.index}.
              </span>
              <h3 className="font-display text-sm sm:text-lg font-bold text-[var(--text-primary)]">
                {copy.title}
              </h3>
              <p className="text-xs sm:text-sm font-medium leading-relaxed text-[var(--text-secondary)]">
                {copy.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
