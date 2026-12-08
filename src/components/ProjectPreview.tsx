import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { ProjectItem, ProjectScreenshot } from '../data/projects';
import { TelegramQrCard } from './TelegramQrCard';

interface GalleryEntry extends ProjectScreenshot {
  isQr?: boolean;
}

interface ProjectPreviewProps {
  variant: ProjectItem['previewVariant'];
  title: string;
  label: string;
  screenshotUrl?: string;
  screenshotWidth?: number;
  screenshotHeight?: number;
  screenshotAspectClass?: string;
  screenshotBgClass?: string;
  screenshots?: ProjectScreenshot[];
  qrCodeUrl?: string;
  showThumbnails?: boolean;
  onOpenDetails?: () => void;
  openDetailsLabel?: string;
  compact?: boolean;
  forcedSlideIndex?: number;
}

export function ProjectPreview({
  variant,
  title,
  label,
  screenshotUrl,
  screenshotWidth = 1877,
  screenshotHeight = 995,
  screenshotAspectClass = 'aspect-[1877/995]',
  screenshotBgClass = 'bg-white',
  screenshots,
  qrCodeUrl,
  showThumbnails = false,
  onOpenDetails,
  openDetailsLabel,
  compact = false,
  forcedSlideIndex,
}: ProjectPreviewProps) {
  const baseGallery: GalleryEntry[] =
    screenshots && screenshots.length > 0
      ? screenshots
      : screenshotUrl
        ? [
            {
              url: screenshotUrl,
              width: screenshotWidth,
              height: screenshotHeight,
              aspectClass: screenshotAspectClass,
              bgClass: screenshotBgClass,
            },
          ]
        : [];

  const gallery: GalleryEntry[] =
    !showThumbnails && qrCodeUrl && baseGallery.length > 0
      ? [
          ...baseGallery,
          {
            url: qrCodeUrl,
            width: 498,
            height: 848,
            aspectClass: baseGallery[0].aspectClass,
            bgClass: baseGallery[0].bgClass,
            isQr: true,
          },
        ]
      : baseGallery;

  const [activeIdx, setActiveIdx] = useState(0);
  const firstUrl = gallery[0]?.url ?? '';

  useEffect(() => {
    setActiveIdx(0);
  }, [firstUrl]);

  useEffect(() => {
    if (typeof forcedSlideIndex === 'number' && gallery.length > 1) {
      setActiveIdx(Math.max(0, Math.min(gallery.length - 1, forcedSlideIndex)));
    }
  }, [forcedSlideIndex, gallery.length]);

  if (gallery.length > 0) {
    const safeIdx = Math.min(activeIdx, gallery.length - 1);
    const activeShot = gallery[safeIdx];

    const frame = activeShot.isQr ? (
      <div
        className={`relative w-full overflow-hidden rounded-lg sm:rounded-xl border border-[var(--border-hairline)] ${
          activeShot.bgClass ?? 'bg-[var(--bg-elevated)]'
        }`}
      >
        <div className={`${activeShot.aspectClass} w-full flex items-center justify-center p-2 sm:p-3`}>
          <TelegramQrCard
            src={activeShot.url}
            alt={`${title} QR`}
            className="w-[36%] sm:w-[32%] shadow-md"
          />
        </div>
      </div>
    ) : (
      <div
        className={`relative w-full overflow-hidden rounded-lg sm:rounded-xl border border-[var(--border-hairline)] ${
          activeShot.bgClass ?? 'bg-white'
        }`}
      >
        <div className={`${activeShot.aspectClass} w-full flex items-center justify-center`}>
          <img
            src={activeShot.url}
            alt={`${title} — ${label}${gallery.length > 1 ? ` (${safeIdx + 1}/${gallery.length})` : ''}`}
            width={activeShot.width}
            height={activeShot.height}
            loading="eager"
            decoding="async"
            className="block h-full w-full object-contain"
          />
        </div>
      </div>
    );

    return (
      <div className="w-full">
        {onOpenDetails ? (
          <button
            type="button"
            onClick={onOpenDetails}
            aria-label={openDetailsLabel ?? title}
            className="block w-full text-left cursor-pointer rounded-lg sm:rounded-xl"
          >
            {frame}
          </button>
        ) : (
          frame
        )}

        {gallery.length > 1 && showThumbnails && (
          <div
            className={`mt-2.5 grid gap-2 ${
              gallery.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {gallery.map((shot, idx) => {
              const isSelected = idx === safeIdx;
              return (
                <button
                  key={shot.url}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`${title} — ${idx + 1}/${gallery.length}`}
                  aria-pressed={isSelected}
                  className={`relative overflow-hidden rounded-lg border transition-all cursor-pointer ${
                    shot.bgClass ?? 'bg-white'
                  } ${
                    isSelected
                      ? 'border-[var(--accent)] ring-2 ring-[var(--accent)]/35'
                      : 'border-[var(--border-hairline)] opacity-70 hover:opacity-100'
                  }`}
                >
                  <div className={`${shot.aspectClass} w-full`}>
                    <img
                      src={shot.url}
                      alt={`${title} ${idx + 1}`}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                      className="block h-full w-full object-contain"
                    />
                  </div>
                </button>
              );
            })}
          </div>
        )}

        {gallery.length > 1 && !showThumbnails && (
          <div className="mt-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 flex-1">
              {gallery.map((shot, idx) => (
                <button
                  key={shot.url}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  aria-label={`${title} ${idx + 1}/${gallery.length}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === safeIdx
                      ? 'w-5 bg-[var(--accent)]'
                      : 'w-2 bg-[var(--border-strong)] hover:bg-[var(--text-muted)]'
                  }`}
                />
              ))}
              <span className="ml-1 font-mono-code text-[11px] text-[var(--text-secondary)]">
                {safeIdx + 1}/{gallery.length}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setActiveIdx((prev) => (prev - 1 + gallery.length) % gallery.length)
                }
                aria-label={`${title} previous screenshot`}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setActiveIdx((prev) => (prev + 1) % gallery.length)}
                aria-label={`${title} next screenshot`}
                className="flex h-7 w-7 items-center justify-center rounded-md border border-[var(--border-hairline)] bg-[var(--bg-elevated)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  const diagramFrame = (
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-preview)] transition-colors duration-200 ${
        compact ? 'h-24 sm:h-auto sm:aspect-[16/9]' : 'h-36 sm:h-48'
      }`}
    >
      {/* Subtle blueprint dot grid */}
      <svg aria-hidden="true" className="absolute inset-0 h-full w-full opacity-[0.26]">
        <defs>
          <pattern
            id={`dots-${variant}-${compact ? 'sm' : 'lg'}`}
            width="16"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <circle cx="1.5" cy="1.5" r="0.8" fill="var(--text-muted)" />
          </pattern>
        </defs>
        <rect
          width="100%"
          height="100%"
          fill={`url(#dots-${variant}-${compact ? 'sm' : 'lg'})`}
        />
      </svg>

      {/* Architectural Diagram Motif */}
      <div className="relative z-10 flex h-full w-full items-center justify-center p-4 transition-transform duration-300 group-hover:scale-[1.02]">
        {variant === 'neural' && (
          <svg viewBox="0 0 280 120" className="w-full max-w-[260px] h-auto" aria-hidden="true">
            <rect
              x="12"
              y="20"
              width="70"
              height="80"
              rx="6"
              fill="var(--bg-preview-card)"
              stroke="var(--border-hairline)"
            />
            <line x1="22" y1="38" x2="66" y2="38" stroke="var(--accent)" strokeWidth="2" />
            <line x1="22" y1="52" x2="72" y2="52" stroke="var(--text-muted)" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="22" y1="64" x2="58" y2="64" stroke="var(--text-muted)" strokeOpacity="0.3" strokeWidth="2" />
            <circle cx="140" cy="60" r="22" fill="var(--bg-elevated)" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="140" cy="60" r="6" fill="var(--accent)" />
            <path d="M82 60 H118 M162 60 H198" stroke="var(--accent)" strokeDasharray="3 3" strokeWidth="1.2" />
            <rect
              x="198"
              y="26"
              width="70"
              height="28"
              rx="6"
              fill="var(--bg-preview-card)"
              stroke="var(--border-hairline)"
            />
            <rect
              x="198"
              y="66"
              width="70"
              height="28"
              rx="6"
              fill="var(--bg-preview-card)"
              stroke="var(--border-hairline)"
            />
            <line x1="210" y1="40" x2="252" y2="40" stroke="var(--text-secondary)" strokeOpacity="0.5" strokeWidth="2" />
            <line x1="210" y1="80" x2="244" y2="80" stroke="var(--accent)" strokeWidth="2" />
          </svg>
        )}

        {variant === 'pipeline' && (
          <svg viewBox="0 0 260 110" className="w-full max-w-[240px] h-auto" aria-hidden="true">
            <rect x="16" y="38" width="48" height="34" rx="6" fill="var(--bg-preview-card)" stroke="var(--border-hairline)" />
            <rect x="106" y="38" width="48" height="34" rx="6" fill="var(--bg-elevated)" stroke="var(--accent)" />
            <rect x="196" y="38" width="48" height="34" rx="6" fill="var(--bg-preview-card)" stroke="var(--border-hairline)" />
            <path d="M64 55 H106 M154 55 H196" stroke="var(--accent)" strokeWidth="1.5" />
            <circle cx="40" cy="55" r="4" fill="var(--text-secondary)" />
            <circle cx="130" cy="55" r="5" fill="var(--accent)" />
            <circle cx="220" cy="55" r="4" fill="var(--text-primary)" />
          </svg>
        )}

        {variant === 'storefront' && (
          <svg viewBox="0 0 260 120" className="w-full max-w-[235px] h-auto" aria-hidden="true">
            <rect x="20" y="16" width="220" height="88" rx="8" fill="var(--bg-preview-card)" stroke="var(--border-hairline)" />
            <line x1="20" y1="36" x2="240" y2="36" stroke="var(--border-hairline)" />
            <rect x="34" y="48" width="56" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
            <rect x="102" y="48" width="56" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--accent)" strokeOpacity="0.65" />
            <rect x="170" y="48" width="56" height="44" rx="5" fill="var(--bg-elevated)" stroke="var(--border-hairline)" />
            <circle cx="222" cy="26" r="4" fill="var(--accent)" />
          </svg>
        )}

        {(variant === 'currency' ||
          variant === 'media' ||
          variant === 'jobs' ||
          variant === 'ledger' ||
          variant === 'document') && (
          <svg viewBox="0 0 260 120" className="w-full max-w-[230px] h-auto" aria-hidden="true">
            <rect x="28" y="20" width="204" height="80" rx="8" fill="var(--bg-preview-card)" stroke="var(--border-hairline)" />
            <line x1="46" y1="44" x2="136" y2="44" stroke="var(--accent)" strokeWidth="2.5" />
            <line x1="46" y1="62" x2="196" y2="62" stroke="var(--text-secondary)" strokeOpacity="0.4" strokeWidth="2" />
            <line x1="46" y1="78" x2="164" y2="78" stroke="var(--text-muted)" strokeOpacity="0.3" strokeWidth="2" />
            <circle cx="204" cy="44" r="7" fill="none" stroke="var(--accent)" strokeWidth="1.5" />
          </svg>
        )}
      </div>

      {/* Unboxed quiet architectural preview caption */}
      <div className="pointer-events-none absolute bottom-2.5 left-3 right-3 z-20 flex items-center justify-between text-[11px] text-[var(--text-secondary)]">
        <span className="font-mono-code truncate">{title}</span>
        <span className="shrink-0 ml-2 text-[var(--text-muted)]">{label}</span>
      </div>
    </div>
  );

  if (onOpenDetails) {
    return (
      <button
        type="button"
        onClick={onOpenDetails}
        aria-label={openDetailsLabel ?? title}
        className="block w-full text-left cursor-pointer rounded-xl"
      >
        {diagramFrame}
      </button>
    );
  }

  return diagramFrame;
}
