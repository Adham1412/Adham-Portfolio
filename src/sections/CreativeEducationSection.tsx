import { useEffect, useRef } from 'react';
import { ArrowUpRight, Link2, ShieldCheck, UserPlus } from 'lucide-react';
import { Reveal } from '../components/Reveal';
import { ACADEMIC_SUBJECT_IDS, BEYOND_CODE_LINKS, CREATIVE_ITEM_IDS } from '../data/personal';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

export function CreativeEducationSection() {
  const { t } = useI18n();
  const tour = useProjectTour();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (tour.phase === 'traveling' && tour.currentStep.kind === 'closing') {
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      sectionRef.current?.scrollIntoView({
        behavior: isDesktop ? 'smooth' : 'instant',
        block: 'start',
      });
    }
  }, [tour.phase, tour.currentStep]);

  return (
    <section
      id="beyond-code"
      ref={sectionRef}
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 border-t border-[var(--border-hairline)]"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 lg:gap-12">
        {/* Left: Beyond Code — Editorial Layout */}
        <Reveal
          className={`lg:col-span-7 space-y-4 sm:space-y-6 rounded-2xl transition-all duration-300 ${
            tour.isClosingHighlighted
              ? 'p-4 -m-4 ring-2 ring-[var(--accent)] bg-[var(--bg-surface)]/80 shadow-[0_0_28px_rgba(157,144,255,0.22)]'
              : ''
          }`}
        >
          <div className="space-y-1.5 sm:space-y-2">
            <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {t.creative.sectionTitle}
            </h2>
            <p className="text-xs sm:text-base font-medium leading-relaxed text-[var(--text-secondary)]">
              {t.creative.sectionSubtitle}
            </p>
            <p className="inline-flex items-start gap-2 text-xs sm:text-sm font-semibold text-[var(--accent)] pt-0.5">
              <ShieldCheck className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{t.creative.officialVerificationNote}</span>
            </p>
          </div>

          <div className="divide-y divide-[var(--border-hairline)] border-t border-b border-[var(--border-hairline)]">
            {CREATIVE_ITEM_IDS.map((id) => {
              const item = t.creative.items[id];
              const links = item.links ?? [];
              const referralLinks = item.referralLinks ?? [];

              return (
                <div
                  key={id}
                  className="py-3.5 sm:py-5 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
                >
                  <div className="sm:col-span-4">
                    <span className="text-[11px] sm:text-xs font-bold leading-snug text-[var(--accent)]">
                      {item.label}
                    </span>
                  </div>
                  <div className="sm:col-span-8 space-y-1 sm:space-y-1.5 min-w-0">
                    <h3 className="font-display text-[15px] sm:text-lg font-bold text-[var(--text-primary)] tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-medium leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>

                    {links.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1.5 sm:pt-2">
                        {links.map((link) => {
                          const url = BEYOND_CODE_LINKS[link.key].trim();

                          if (url) {
                            return (
                              <a
                                key={link.key}
                                href={url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-2.5 py-1.5 min-h-[32px] text-[11px] sm:text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shadow-xs dark:shadow-none"
                              >
                                <Link2
                                  className="w-3.5 h-3.5 text-[var(--accent)] shrink-0"
                                  aria-hidden="true"
                                />
                                <span className="text-[var(--text-muted)] font-medium">
                                  {link.prefix}:
                                </span>
                                <span>{link.label}</span>
                                <ArrowUpRight
                                  className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0"
                                  aria-hidden="true"
                                />
                              </a>
                            );
                          }

                          return (
                            <span
                              key={link.key}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-[var(--border-strong)] bg-[var(--bg-preview)] px-2.5 py-1.5 min-h-[32px] text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]"
                            >
                              <Link2
                                className="w-3.5 h-3.5 text-[var(--accent)] shrink-0"
                                aria-hidden="true"
                              />
                              <span className="text-[var(--text-muted)]">{link.prefix}:</span>
                              <span className="font-semibold text-[var(--text-primary)]">
                                {link.label}
                              </span>
                            </span>
                          );
                        })}
                      </div>
                    )}

                    {referralLinks.length > 0 && (
                      <div className="pt-2 sm:pt-2.5">
                        <div className="rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-preview)] p-2.5 sm:p-3 space-y-2">
                          {item.referralNote && (
                            <p className="text-[11px] sm:text-xs font-medium leading-relaxed text-[var(--text-secondary)]">
                              {item.referralNote}
                            </p>
                          )}
                          <div className="flex flex-wrap gap-1.5 sm:gap-2">
                            {referralLinks.map((refLink) => {
                              const refUrl = BEYOND_CODE_LINKS[refLink.key].trim();
                              if (!refUrl) return null;

                              return (
                                <a
                                  key={refLink.key}
                                  href={refUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-1.5 min-h-[30px] text-[11px] sm:text-xs font-semibold text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)] transition-colors"
                                >
                                  <UserPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                                  <span>{refLink.label}</span>
                                  <ArrowUpRight
                                    className="w-3.5 h-3.5 opacity-80 group-hover:opacity-100 transition-opacity shrink-0"
                                    aria-hidden="true"
                                  />
                                </a>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>

        {/* Right: Education */}
        <Reveal delay={0.08} className="lg:col-span-5 space-y-4 sm:space-y-6">
          <div className="space-y-1 sm:space-y-2">
            <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {t.education.sectionTitle}
            </h2>
          </div>

          <div className="rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-xs dark:shadow-none">
            <div className="space-y-1">
              <p className="text-[11px] sm:text-xs font-mono-code font-semibold text-[var(--accent)]">
                {t.education.status}
              </p>
              <h3 className="font-display text-base sm:text-xl font-extrabold text-[var(--text-primary)]">
                {t.education.university}
              </h3>
              <p className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                {t.education.faculty}
              </p>
              <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)] pt-0.5 sm:pt-1">
                {t.education.field}
              </p>
            </div>

            <div className="pt-3 sm:pt-4 border-t border-[var(--border-hairline)] space-y-2.5 sm:space-y-3">
              <h4 className="text-[11px] sm:text-xs font-bold text-[var(--text-secondary)]">
                {t.education.subjectsHeading}
              </h4>
              <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-y-1 sm:gap-y-1.5 text-xs sm:text-sm font-medium text-[var(--text-primary)]">
                {ACADEMIC_SUBJECT_IDS.map((subjectId) => (
                  <li key={subjectId} className="flex items-start gap-2">
                    <span aria-hidden="true" className="text-[var(--text-muted)]">
                      ·
                    </span>
                    <span>{t.education.subjects[subjectId]}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
