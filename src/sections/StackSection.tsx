import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import { TECH_STACK } from '../data/technologies';
import { useI18n } from '../i18n';

export function StackSection() {
  const { t } = useI18n();

  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 border-t border-[var(--border-hairline)]">
      <Reveal>
        <div className="max-w-2xl space-y-1 sm:space-y-2 mb-5 sm:mb-8">
          <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
            {t.stack.sectionTitle}
          </h2>
          <p className="text-xs sm:text-base font-medium text-[var(--text-secondary)]">
            {t.stack.sectionSubtitle}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {TECH_STACK.map((group, idx) => (
          <motion.div
            key={group.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.34,
              delay: idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="min-w-0 rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 flex flex-col gap-3 shadow-xs dark:shadow-none"
          >
            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[var(--border-hairline)]">
              <h3 className="text-xs sm:text-sm font-bold tracking-tight text-[var(--text-primary)] truncate">
                {t.stack.categories[group.id]}
              </h3>
              <span className="font-mono-code text-[11px] font-semibold text-[var(--accent)] shrink-0">
                {String(idx + 1).padStart(2, '0')}
              </span>
            </div>

            <ul className="flex flex-wrap gap-1.5 sm:gap-2 min-w-0">
              {group.items.map((tech) => (
                <li
                  key={tech}
                  className="inline-flex items-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] sm:text-[13px] font-medium leading-tight text-[var(--text-primary)] max-w-full"
                >
                  {tech}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
