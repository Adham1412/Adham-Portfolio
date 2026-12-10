import { useEffect, useRef } from 'react';
import { Reveal } from '../components/Reveal';
import { PERSONAL_CONFIG } from '../data/personal';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

export function AboutSection() {
  const { t } = useI18n();
  const tour = useProjectTour();
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (tour.phase === 'traveling' && tour.currentStep.kind === 'intro' && sectionRef.current) {
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;
      sectionRef.current.scrollIntoView({
        behavior: isDesktop ? 'smooth' : 'instant',
        block: 'center',
      });
    }
  }, [tour.phase, tour.currentStep.kind]);

  const facts = [
    { label: t.about.facts.experienceLabel, value: t.about.facts.experienceValue },
    { label: t.about.facts.focusLabel, value: t.about.facts.focusValue },
    { label: t.about.facts.educationLabel, value: t.about.facts.educationValue },
    { label: t.about.facts.locationLabel, value: t.about.facts.locationValue },
  ];

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 border-t border-[var(--border-hairline)] transition-all duration-300 ${
        tour.isIntroHighlighted
          ? 'ring-2 ring-inset ring-[var(--accent)]/60 bg-[var(--bg-surface)]/30 rounded-2xl'
          : ''
      }`}
    >
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-12">
          <div className="lg:col-span-5 space-y-2.5 sm:space-y-4">
            <h2 className="text-[11px] sm:text-xs font-bold tracking-wide text-[var(--accent)]">
              {t.about.sectionTitle}
            </h2>
            <p className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
              {t.about.headline}
            </p>

            {/* Author lockup with real portrait (compact on phone/tablet, full 3:4 editorial portrait on desktop) */}
            <div className="flex items-center gap-3 pt-1 sm:pt-2 lg:flex-col lg:items-start lg:gap-3.5 lg:pt-3">
              <span className="relative h-10 w-10 sm:h-13 sm:w-13 lg:h-auto lg:w-full lg:max-w-[288px] lg:aspect-[3/4] rounded-lg sm:rounded-xl lg:rounded-2xl overflow-hidden border border-[var(--border-hairline)] bg-[#0A0B0F] shrink-0 shadow-sm dark:shadow-none">
                <img
                  src={PERSONAL_CONFIG.portraitUrl}
                  alt={t.a11y.authorPhotoAlt}
                  loading="lazy"
                  width={288}
                  height={384}
                  className="h-full w-full object-cover object-[50%_54%] scale-[1.3] origin-[50%_52%] lg:scale-100 lg:object-[50%_22%] grayscale contrast-[1.04]"
                />
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm lg:text-base font-bold text-[var(--text-primary)] truncate">
                  {PERSONAL_CONFIG.fullName}
                </p>
                <p className="text-[11px] sm:text-xs lg:text-sm font-medium text-[var(--text-secondary)] truncate">
                  {t.hero.label}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-5 sm:space-y-7">
            <p className="text-[13px] sm:text-lg font-medium leading-relaxed text-[var(--text-secondary)]">
              {t.about.bio}
            </p>

            <dl className="grid grid-cols-2 gap-x-4 sm:gap-x-8 gap-y-3.5 sm:gap-y-5 pt-4 sm:pt-6 border-t border-[var(--border-hairline)]">
              {facts.map((fact) => (
                <div key={fact.label} className="space-y-0.5 sm:space-y-1">
                  <dt className="text-[11px] sm:text-xs font-medium text-[var(--text-muted)]">
                    {fact.label}
                  </dt>
                  <dd className="text-xs sm:text-base font-bold text-[var(--text-primary)]">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* Capabilities & How I Help */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-8 pt-4 sm:pt-6 border-t border-[var(--border-hairline)]">
              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[var(--accent)]">
                  {t.about.capabilitiesTitle}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-primary)]">
                  {t.about.capabilities.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--accent)]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-xs font-semibold text-[var(--text-secondary)]">
                  {t.about.helpTitle}
                </h3>
                <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  {t.about.helpItems.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span aria-hidden="true" className="text-[var(--text-muted)]">
                        —
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
