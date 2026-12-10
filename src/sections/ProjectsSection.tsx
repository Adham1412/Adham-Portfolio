import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'motion/react';
import { ProjectModal } from '../components/ProjectModal';
import { ProjectPreview } from '../components/ProjectPreview';
import { Reveal } from '../components/Reveal';
import { PROJECTS, type ProjectCategory, type ProjectId, type ProjectItem } from '../data/projects';
import { useProjectTour } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';

type FilterTab = 'all' | ProjectCategory;

const FILTER_TABS: FilterTab[] = ['all', 'ai', 'web', 'telegram', 'concepts'];

export function ProjectsSection() {
  const { t } = useI18n();
  const tour = useProjectTour();
  const [filter, setFilter] = useState<FilterTab>('all');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const carouselRafRef = useRef<number>(0);
  const desktopCardRefs = useRef<Partial<Record<ProjectId, HTMLElement | null>>>({});
  const mobileCardRefs = useRef<Partial<Record<ProjectId, HTMLElement | null>>>({});

  const filteredProjects = useMemo(() => {
    if (filter === 'all') return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  const isAllTab = filter === 'all';
  const showcaseProjects = isAllTab ? filteredProjects.slice(0, 5) : filteredProjects;
  const archiveProjects = isAllTab ? filteredProjects.slice(5) : [];

  useEffect(() => {
    return tour.registerNavigateHandler((step) => {
      if (step.kind === 'project') {
        setFilter('all');
      }
      setSelectedProject(null);
    });
  }, [tour.registerNavigateHandler]);

  useEffect(() => {
    if (
      tour.phase !== 'traveling' ||
      tour.currentStep.kind !== 'project' ||
      !tour.currentProject ||
      filter !== 'all'
    ) {
      return;
    }

    const project = tour.currentProject;
    const raf = window.requestAnimationFrame(() => {
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      const isDesktop = window.matchMedia('(min-width: 768px)').matches;

      if (isDesktop) {
        const cardEl = desktopCardRefs.current[project.id];
        if (cardEl) {
          cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        } else {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      } else {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'instant', block: 'start' });
        const mobileCard = mobileCardRefs.current[project.id];
        if (mobileCard && carouselRef.current) {
          const container = carouselRef.current;
          const targetLeft =
            mobileCard.offsetLeft - Math.max(0, (container.clientWidth - mobileCard.offsetWidth) / 2);
          container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'instant' });
          if (idx >= 0) setActiveSlide(idx);
        }
      }
    });

    return () => window.cancelAnimationFrame(raf);
  }, [tour.phase, tour.currentStep, tour.currentProject, filter]);

  const handleOpenProject = (project: ProjectItem) => {
    if (tour.isActive) {
      const idx = PROJECTS.findIndex((p) => p.id === project.id);
      if (idx >= 0) {
        tour.jumpToProject(idx);
        return;
      }
    }
    setSelectedProject(project);
  };

  const modalProject =
    tour.phase === 'presenting' && tour.currentStep.kind === 'project'
      ? tour.currentProject
      : tour.phase === 'traveling' ||
          (tour.phase === 'presenting' && tour.currentStep.kind !== 'project')
        ? null
        : selectedProject;

  const handleCloseModal = () => {
    if (tour.isActive) {
      tour.stopTour();
    }
    setSelectedProject(null);
  };

  const handleFilterChange = (tab: FilterTab) => {
    setFilter(tab);
    setActiveSlide(0);
    if (carouselRef.current) {
      carouselRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    return () => {
      if (carouselRafRef.current) {
        window.cancelAnimationFrame(carouselRafRef.current);
      }
    };
  }, []);

  const handleCarouselScroll = () => {
    if (carouselRafRef.current) return;
    carouselRafRef.current = window.requestAnimationFrame(() => {
      carouselRafRef.current = 0;
      const el = carouselRef.current;
      if (!el) return;
      const firstCard = el.firstElementChild as HTMLElement | null;
      const step = firstCard ? firstCard.offsetWidth + 12 : 260;
      const idx = Math.round(el.scrollLeft / step);
      const clamped = Math.max(0, Math.min(filteredProjects.length - 1, idx));
      setActiveSlide((prev) => (prev === clamped ? prev : clamped));
    });
  };

  const scrollMobileBy = (direction: -1 | 1) => {
    const el = carouselRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    const step = firstCard ? firstCard.offsetWidth + 12 : 260;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  return (
    <section
      id="projects"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-16 border-t border-[var(--border-hairline)]"
    >
      {/* Header + Filter Controls */}
      <Reveal>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 lg:gap-8 mb-6 sm:mb-8">
          <div className="space-y-1 sm:space-y-2 lg:max-w-md">
            <h2 className="font-display text-lg sm:text-3xl font-extrabold tracking-tight text-[var(--text-primary)]">
              {t.projects.sectionTitle}
            </h2>
            <p className="text-xs sm:text-[15px] font-medium text-[var(--text-secondary)]">
              {t.projects.sectionSubtitle}
            </p>
          </div>

          {/* Interactive Filter Tabs (unclipped wrap on desktop, swipeable on mobile) */}
          <div
            role="tablist"
            aria-label={t.projects.sectionTitle}
            className="flex items-center md:flex-wrap gap-1.5 overflow-x-auto md:overflow-visible no-scrollbar pb-0.5 -mx-1 px-1 shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = filter === tab;
              const label = tab === 'all' ? t.projects.allTab : t.projects.categories[tab];
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleFilterChange(tab)}
                  className={`relative px-2.5 py-1.5 min-h-[32px] sm:px-3.5 sm:py-2 sm:min-h-[40px] rounded-lg text-[11px] sm:text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[var(--accent-fg)]'
                      : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border border-[var(--border-hairline)] hover:text-[var(--text-primary)] hover:border-[var(--border-strong)]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projects-filter-pill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </Reveal>

      {/* MOBILE ONLY (< md): Horizontal swipeable snap-carousel (sideways, compact & clear) */}
      <div className="md:hidden">
        <div
          ref={carouselRef}
          onScroll={handleCarouselScroll}
          className="flex overflow-x-auto snap-x snap-mandatory gap-3 pb-2 -mx-4 px-4 no-scrollbar"
        >
          {filteredProjects.map((project) => {
            const copy = t.projects.items[project.id];
            const statusLabel = t.projects.statuses[project.status];
            const hasRealMedia = Boolean(
              project.screenshotUrl || (project.screenshots && project.screenshots.length > 0)
            );
            const isTourTargeted = tour.activeHighlightProjectId === project.id;
            return (
              <article
                key={project.id}
                ref={(el) => {
                  mobileCardRefs.current[project.id] = el;
                }}
                className={`w-[78vw] max-w-[276px] shrink-0 snap-start flex flex-col justify-between rounded-xl border bg-[var(--bg-surface)] p-3.5 space-y-3 transition-[border-color,box-shadow] duration-200 ${
                  isTourTargeted
                    ? 'border-[var(--accent)] ring-2 ring-[var(--accent)] shadow-[0_0_24px_rgba(157,144,255,0.28)]'
                    : 'border-[var(--border-hairline)]'
                }`}
              >
                <div className="space-y-2.5">
                  <div className={hasRealMedia ? 'rounded-lg' : 'h-24 overflow-hidden rounded-lg'}>
                    <ProjectPreview
                      variant={project.previewVariant}
                      title={project.title}
                      screenshotUrl={project.screenshotUrl}
                      screenshotWidth={project.screenshotWidth}
                      screenshotHeight={project.screenshotHeight}
                      screenshotAspectClass={project.screenshotAspectClass}
                      screenshotBgClass={project.screenshotBgClass}
                      screenshots={project.screenshots}
                      qrCodeUrl={project.qrCodeUrl}
                      onOpenDetails={() => handleOpenProject(project)}
                      openDetailsLabel={`${t.a11y.openProjectDetails}: ${project.title}`}
                      label={
                        hasRealMedia
                          ? t.projects.liveScreenshotLabel
                          : t.projects.designPreviewLabel
                      }
                      compact
                    />
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--text-secondary)] truncate">
                      <span className="font-mono-code text-[var(--accent)]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{statusLabel}</span>
                    </div>

                    <h3 className="text-sm font-bold tracking-tight text-[var(--text-primary)] truncate">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-xs leading-relaxed text-[var(--text-secondary)] line-clamp-2 min-h-[2.4rem]">
                      {copy.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="pt-2.5 border-t border-[var(--border-hairline)]">
                  <div className="flex items-center justify-between gap-2">
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-md bg-[var(--bg-elevated)] border border-[var(--border-hairline)] px-2.5 py-1.5 min-h-[32px] text-[11px] font-medium text-[var(--text-primary)] truncate"
                      >
                        <span className="truncate">{project.liveLabel ?? project.liveUrl}</span>
                        <ArrowUpRight className="w-3 h-3 text-[var(--accent)] shrink-0" />
                      </a>
                    ) : (
                      <span className="text-[11px] text-[var(--text-muted)] truncate">
                        {copy.categoryLabel}
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      className="inline-flex items-center gap-0.5 rounded-md px-2 py-1.5 min-h-[32px] text-[11px] font-semibold text-[var(--accent)] shrink-0 cursor-pointer"
                    >
                      <span>{t.projects.details.overview}</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile Carousel Controls & Counter */}
        {filteredProjects.length > 1 && (
          <div className="mt-2.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 flex-1">
              <span className="font-mono-code text-[11px] text-[var(--text-secondary)] shrink-0">
                {String(activeSlide + 1).padStart(2, '0')} /{' '}
                {String(filteredProjects.length).padStart(2, '0')}
              </span>
              <div className="h-1 flex-1 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
                <div
                  className="h-full rounded-full bg-[var(--accent)] transition-transform duration-200 origin-left"
                  style={{
                    transform: `scaleX(${(activeSlide + 1) / filteredProjects.length})`,
                  }}
                />
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollMobileBy(-1)}
                disabled={activeSlide === 0}
                aria-label="Previous project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollMobileBy(1)}
                disabled={activeSlide >= filteredProjects.length - 1}
                aria-label="Next project"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>

      {/* DESKTOP (>= md): Preserved Asymmetric Showcase Grid */}
      <div className="hidden md:grid md:grid-cols-2 gap-5">
        {showcaseProjects.map((project, idx) => {
          const copy = t.projects.items[project.id];
          const statusLabel = t.projects.statuses[project.status];
          const isWideFeatured = isAllTab && idx === 0;
          const isTourTargeted = tour.activeHighlightProjectId === project.id;

          return (
            <motion.article
              key={project.id}
              ref={(el) => {
                desktopCardRefs.current[project.id] = el;
              }}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{
                duration: 0.36,
                delay: Math.min(idx * 0.05, 0.2),
                ease: [0.16, 1, 0.3, 1],
              }}
              whileHover={{ y: -2 }}
              className={`group flex flex-col justify-between rounded-2xl border bg-[var(--bg-surface)] p-6 transition-[border-color,box-shadow] duration-200 shadow-xs dark:shadow-none ${
                isTourTargeted
                  ? 'border-[var(--accent)] ring-2 ring-[var(--accent)] shadow-[0_0_30px_rgba(157,144,255,0.28)]'
                  : 'border-[var(--border-hairline)] hover:border-[var(--border-strong)]'
              } ${isWideFeatured ? 'md:col-span-2' : ''}`}
            >
              <div
                className={
                  isWideFeatured
                    ? 'grid grid-cols-1 lg:grid-cols-12 gap-7 items-center'
                    : 'flex flex-col gap-4'
                }
              >
                <div className={isWideFeatured ? 'lg:col-span-6' : ''}>
                  <ProjectPreview
                    variant={project.previewVariant}
                    title={project.title}
                    screenshotUrl={project.screenshotUrl}
                    screenshotWidth={project.screenshotWidth}
                    screenshotHeight={project.screenshotHeight}
                    screenshotAspectClass={project.screenshotAspectClass}
                    screenshotBgClass={project.screenshotBgClass}
                    screenshots={project.screenshots}
                    qrCodeUrl={project.qrCodeUrl}
                    onOpenDetails={() => handleOpenProject(project)}
                    openDetailsLabel={`${t.a11y.openProjectDetails}: ${project.title}`}
                    label={
                      project.screenshotUrl || project.screenshots?.length
                        ? t.projects.liveScreenshotLabel
                        : t.projects.designPreviewLabel
                    }
                  />
                </div>

                <div
                  className={`flex flex-col justify-between gap-3 ${
                    isWideFeatured ? 'lg:col-span-6' : ''
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                      <span className="font-mono-code text-[var(--accent)]">
                        {project.index}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{copy.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[var(--text-primary)]">{statusLabel}</span>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="text-left hover:text-[var(--accent)] transition-colors cursor-pointer"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
                      {copy.shortDescription}
                    </p>

                    {project.hasImplementedVsPlanned && copy.implemented && copy.planned && (
                      <div className="pt-1 text-xs text-[var(--text-secondary)] space-y-1">
                        <p>
                          <span className="text-[var(--text-primary)] font-medium">
                            {t.projects.details.implemented}:
                          </span>{' '}
                          {copy.implemented.join(', ')}
                        </p>
                        <p>
                          <span className="font-medium">{t.projects.details.planned}:</span>{' '}
                          {copy.planned.join(', ')}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-[var(--border-hairline)] flex flex-wrap items-center justify-between gap-3">
                    <span className="text-xs text-[var(--text-muted)]">
                      {copy.categoryLabel}
                    </span>

                    <div className="flex items-center gap-2 shrink-0">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] px-3 py-2 min-h-[40px] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                        >
                          <span>{project.liveLabel ?? project.liveUrl}</span>
                          <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleOpenProject(project)}
                        className="inline-flex items-center gap-1 rounded-lg px-2.5 py-2 min-h-[40px] text-xs font-semibold text-[var(--accent)] hover:bg-[var(--bg-elevated)] transition-colors whitespace-nowrap cursor-pointer"
                      >
                        <span>{t.projects.details.overview}</span>
                        <ChevronRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* DESKTOP (>= md): Compact Interactive Project Archive Index (06 - 08) */}
      {isAllTab && archiveProjects.length > 0 && (
        <Reveal delay={0.08} className="hidden md:block">
          <div className="mt-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] divide-y divide-[var(--border-hairline)] shadow-xs dark:shadow-none">
            {archiveProjects.map((project) => {
              const copy = t.projects.items[project.id];
              const statusLabel = t.projects.statuses[project.status];
              const isTourTargeted = tour.activeHighlightProjectId === project.id;
              return (
                <div
                  key={project.id}
                  ref={(el) => {
                    desktopCardRefs.current[project.id] = el;
                  }}
                  className={`group w-full px-6 py-4 min-h-[64px] flex items-center justify-between gap-4 transition-all duration-200 ${
                    isTourTargeted
                      ? 'bg-[var(--bg-elevated)] ring-2 ring-inset ring-[var(--accent)]'
                      : 'hover:bg-[var(--bg-elevated)]/60'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleOpenProject(project)}
                    className="flex-1 min-w-0 flex items-center gap-4 text-left cursor-pointer"
                  >
                    {project.screenshotUrl && (
                      <div
                        className={`w-20 shrink-0 overflow-hidden rounded-lg border border-[var(--border-hairline)] ${
                          project.screenshotBgClass ?? 'bg-[var(--bg-elevated)]'
                        }`}
                      >
                        <div className={`${project.screenshotAspectClass ?? 'aspect-[16/10]'} w-full`}>
                          <img
                            src={project.screenshotUrl}
                            alt={project.title}
                            width={project.screenshotWidth}
                            height={project.screenshotHeight}
                            loading="lazy"
                            decoding="async"
                            className="block h-full w-full object-contain"
                          />
                        </div>
                      </div>
                    )}

                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-secondary)]">
                        <span className="font-mono-code text-[var(--accent)]">
                          {project.index}
                        </span>
                        <span className="font-semibold text-base text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{statusLabel}</span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] line-clamp-1">
                        {copy.shortDescription}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2.5 shrink-0">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-hairline)] px-3 py-1.5 min-h-[36px] text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors whitespace-nowrap"
                      >
                        <span>{project.liveLabel ?? project.liveUrl}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--accent)]" />
                      </a>
                    )}
                    <button
                      type="button"
                      onClick={() => handleOpenProject(project)}
                      aria-label={`${t.a11y.openProjectDetails}: ${project.title}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-[var(--text-secondary)] hover:text-[var(--accent)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </Reveal>
      )}

      <ProjectModal
        project={modalProject}
        onClose={handleCloseModal}
      />
    </section>
  );
}
