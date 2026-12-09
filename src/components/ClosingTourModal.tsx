import { useEffect, useMemo, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ArrowUpRight, Link2, ShieldCheck, UserPlus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { BEYOND_CODE_LINKS, PERSONAL_CONFIG } from '../data/personal';
import { useProjectTour, type TourStage } from '../hooks/useProjectTour';
import { useI18n } from '../i18n';
import { LiveSubtitleText } from './LiveSubtitleText';
import {
  GitHubIcon,
  GmailIcon,
  InstagramIcon,
  TelegramIcon,
  YouTubeIcon,
} from './SocialIcons';
import { TourDock } from './TourDock';

export function ClosingTourModal() {
  const { t } = useI18n();
  const tour = useProjectTour();

  const platformsRef = useRef<HTMLDivElement | null>(null);
  const officialRef = useRef<HTMLDivElement | null>(null);
  const referralsRef = useRef<HTMLDivElement | null>(null);
  const socialsRef = useRef<HTMLDivElement | null>(null);

  const isOpen = tour.phase === 'presenting' && tour.currentStep.kind === 'closing';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') tour.stopTour();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, tour.stopTour]);

  useEffect(() => {
    if (!isOpen) return;

    const targetMap: Record<TourStage, HTMLDivElement | null> = {
      media: platformsRef.current,
      overview: officialRef.current,
      details: referralsRef.current,
      links: socialsRef.current,
    };

    const target = targetMap[tour.stage];
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [isOpen, tour.stage]);

  const track =
    tour.currentStep.kind === 'closing'
      ? tour.currentStep.track
      : tour.steps[tour.steps.length - 1].track;

  const nextCue = useMemo(() => {
    if (!tour.activeCue) return null;
    const idx = track.cues.findIndex((c) => c.startSec === tour.activeCue?.startSec);
    if (idx >= 0 && idx + 1 < track.cues.length) {
      return track.cues[idx + 1];
    }
    return null;
  }, [track.cues, tour.activeCue]);

  const stageLabelMap: Record<TourStage, string> = {
    media: t.tour.closingStagePlatforms,
    overview: t.tour.closingStageOfficial,
    details: t.tour.closingStageReferrals,
    links: t.tour.closingStageSocials,
  };

  const { email, github, telegram, instagram, youtube } = PERSONAL_CONFIG.contact;

  const platformProfiles = [
    ...(t.creative.items.digitalSales.links ?? []),
    ...(t.creative.items.academicServices.links ?? []),
  ];

  const referralItems = [
    ...(t.creative.items.digitalSales.referralLinks ?? []),
    ...(t.creative.items.academicServices.referralLinks ?? []),
  ];

  let activeReferralIdx = -1;
  if (isOpen && tour.stage === 'details' && referralItems.length > 0) {
    const start = track.stageTiming.detailsStart;
    const span = Math.max(1, track.stageTiming.linksStart - start);
    const ratio = Math.max(0, Math.min(0.999, (tour.currentTime - start) / span));
    activeReferralIdx = Math.floor(ratio * referralItems.length);
  }

  const socialChannels = [
    telegram
      ? {
          id: 'telegram',
          label: t.contact.telegramLabel,
          handle: '@adham04_1412',
          href: telegram,
          icon: <TelegramIcon className="w-5 h-5 shrink-0" />,
        }
      : null,
    instagram
      ? {
          id: 'instagram',
          label: t.contact.instagramLabel,
          handle: '@ochilov_adham_',
          href: instagram,
          icon: <InstagramIcon className="w-5 h-5 shrink-0" />,
        }
      : null,
    youtube
      ? {
          id: 'youtube',
          label: t.contact.youtubeLabel,
          handle: '@ochilov_adham',
          href: youtube,
          icon: <YouTubeIcon className="w-5 h-5 shrink-0" />,
        }
      : null,
    github
      ? {
          id: 'github',
          label: t.contact.githubLabel,
          handle: 'Adham1412',
          href: github,
          icon: <GitHubIcon className="w-5 h-5 shrink-0 text-[var(--text-primary)]" />,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-6"
          onClick={tour.stopTour}
          role="dialog"
          aria-modal="true"
          aria-labelledby="closing-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-2xl max-h-[92dvh] flex flex-col overflow-hidden rounded-t-3xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
          >
            {/* Pinned Compact Header with Always-Visible Close Button */}
            <div className="shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 pt-2 pb-3 sm:px-6 sm:py-4">
              <div className="sm:hidden pb-2 flex justify-center" aria-hidden="true">
                <span className="h-1 w-10 rounded-full bg-[var(--border-strong)]" />
              </div>

              <div className="flex items-center justify-between gap-3">
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px] sm:text-xs text-[var(--text-secondary)]">
                    <span className="font-mono-code text-[var(--accent)]">09</span>
                    <span aria-hidden="true">·</span>
                    <span>{t.tour.closingBadge}</span>
                    <span aria-hidden="true">·</span>
                    <span className="text-[var(--text-primary)] font-medium">
                      SOFF.UZ · DocLab · AllData
                    </span>
                  </div>
                  <h3
                    id="closing-modal-title"
                    className="text-lg sm:text-2xl font-bold tracking-tight text-[var(--text-primary)] truncate"
                  >
                    {t.tour.closingTitle}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={tour.stopTour}
                  aria-label={t.a11y.closeModal}
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Pinned Non-Scrolling Live Subtitles Dock */}
            {tour.showSubtitles && tour.activeCue && (
              <div
                aria-live="polite"
                className="shrink-0 border-b border-[var(--border-hairline)] bg-[var(--bg-elevated)]/90 px-4 py-2.5 sm:px-6 sm:py-3"
              >
                <div className="flex items-center justify-between gap-2 text-[11px] mb-1">
                  <span className="font-semibold tracking-wide text-[var(--text-secondary)]">
                    {stageLabelMap[tour.stage]}
                  </span>
                  <span className="font-medium text-[var(--accent)]">
                    {t.tour.liveExplanation}
                  </span>
                </div>

                <LiveSubtitleText
                  cueKeyPrefix="closing"
                  activeCue={tour.activeCue}
                  nextCue={nextCue}
                  currentTime={tour.currentTime}
                />
              </div>
            )}

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              {/* Stage 1: Official Platforms Overview & Profile Links */}
              <div
                ref={platformsRef}
                className={`rounded-xl border p-4 space-y-3 transition-all duration-300 ${
                  tour.stage === 'media'
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)]/70 ring-1 ring-[var(--accent)]/40'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/30'
                }`}
              >
                <div className="space-y-1">
                  <h4 className="text-xs font-bold tracking-wide text-[var(--accent)]">
                    {t.creative.sectionTitle}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                    {t.creative.sectionSubtitle}
                  </p>
                </div>

                <div className="flex flex-wrap gap-2">
                  {platformProfiles.map((link) => {
                    const url = BEYOND_CODE_LINKS[link.key].trim();
                    if (!url) return null;
                    return (
                      <a
                        key={link.key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3 py-2 min-h-[38px] text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
                      >
                        <Link2 className="w-3.5 h-3.5 text-[var(--accent)] shrink-0" />
                        <span className="text-[var(--text-muted)] font-medium">
                          {link.prefix}:
                        </span>
                        <span>{link.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Stage 2: Official Activity & Soliq App Verification */}
              <div
                ref={officialRef}
                className={`rounded-xl border p-4 space-y-1.5 transition-all duration-300 ${
                  tour.stage === 'overview'
                    ? 'border-[var(--accent)] bg-[var(--accent)]/10 ring-1 ring-[var(--accent)]/45'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/35'
                }`}
              >
                <div className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{t.creative.officialBadge}</span>
                </div>
                <p className="text-xs sm:text-sm leading-relaxed text-[var(--text-primary)]">
                  {t.creative.officialVerificationNote}
                </p>
              </div>

              {/* Stage 3: Supportive Referral Links */}
              <div
                ref={referralsRef}
                className={`rounded-xl border p-4 space-y-3 transition-all duration-300 ${
                  tour.stage === 'details'
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)]/65 ring-1 ring-[var(--accent)]/40'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/25'
                }`}
              >
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-[var(--text-secondary)]">
                  {t.creative.items.academicServices.referralNote}
                </p>

                <div className="flex flex-wrap gap-2">
                  {referralItems.map((refLink, idx) => {
                    const url = BEYOND_CODE_LINKS[refLink.key].trim();
                    if (!url) return null;
                    const isHighlighted = activeReferralIdx === idx;
                    return (
                      <a
                        key={refLink.key}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`group inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 min-h-[42px] text-xs font-semibold transition-all duration-200 ${
                          isHighlighted
                            ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] shadow-sm'
                            : 'border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-fg)]'
                        }`}
                      >
                        <UserPlus className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{refLink.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" aria-hidden="true" />
                      </a>
                    );
                  })}
                </div>
              </div>

              {/* Stage 4: Social Networks & Direct Email */}
              <div
                ref={socialsRef}
                className={`rounded-xl border p-4 space-y-3 transition-all duration-300 ${
                  tour.stage === 'links'
                    ? 'border-[var(--accent)] bg-[var(--bg-elevated)]/70 ring-2 ring-[var(--accent)]/60'
                    : 'border-[var(--border-hairline)] bg-[var(--bg-elevated)]/25'
                }`}
              >
                <h4 className="text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                  {t.tour.socialChannelsHeading}
                </h4>

                <div className="grid grid-cols-2 gap-2.5">
                  {socialChannels.map((item) => (
                    <a
                      key={item.id}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 hover:border-[var(--accent)] transition-colors flex flex-col justify-between gap-1.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {item.icon}
                          <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                            {item.label}
                          </span>
                        </div>
                        <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                      </div>
                      <span className="font-mono-code text-[11px] text-[var(--text-secondary)] truncate">
                        {item.handle}
                      </span>
                    </a>
                  ))}
                </div>

                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="group rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 flex items-center justify-between gap-3 hover:border-[var(--accent)] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <GmailIcon className="w-5 h-5 shrink-0" />
                      <div className="min-w-0">
                        <span className="block text-[10px] text-[var(--text-muted)]">
                          {t.contact.emailLabel}
                        </span>
                        <span className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] group-hover:text-[var(--accent)] transition-colors truncate block">
                          {email}
                        </span>
                      </div>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[var(--text-muted)] group-hover:text-[var(--accent)] shrink-0" />
                  </a>
                )}
              </div>
            </div>

            <TourDock stepBadge="09/09" stageLabel={stageLabelMap[tour.stage]} />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
