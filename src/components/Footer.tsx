import { ArrowUp } from 'lucide-react';
import { PERSONAL_CONFIG } from '../data/personal';
import { useI18n } from '../i18n';
import {
  GitHubIcon,
  GmailIcon,
  InstagramIcon,
  TelegramIcon,
  YouTubeIcon,
} from './SocialIcons';

export function Footer() {
  const { t } = useI18n();
  const { email, github, telegram, instagram, youtube } = PERSONAL_CONFIG.contact;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-[var(--border-hairline)] bg-[var(--bg-header)] backdrop-blur-xl pb-20 md:pb-8 transition-colors duration-200">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs sm:text-sm text-[var(--text-secondary)]">
        <div className="flex flex-wrap items-center gap-2">
          <span className="relative h-6 w-6 rounded-full overflow-hidden border border-[var(--border-hairline)] shrink-0">
            <img
              src={PERSONAL_CONFIG.portraitUrl}
              alt={t.a11y.authorPhotoAlt}
              loading="lazy"
              width={24}
              height={24}
              className="h-full w-full object-cover object-[50%_54%] scale-[1.35] origin-[50%_52%] grayscale"
            />
          </span>
          <span className="font-bold text-[var(--text-primary)]">
            ADHAM<span className="text-[var(--accent)]">.</span>
          </span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
          <span>© 2026 {t.footer.copyright}</span>
          <span aria-hidden="true" className="text-[var(--text-muted)]">·</span>
          <span>{t.footer.location}</span>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3">
          <div className="flex items-center gap-1.5">
            {telegram && (
              <a
                href={telegram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.telegramLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors"
              >
                <TelegramIcon className="w-4 h-4" />
              </a>
            )}
            {instagram && (
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.instagramLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
            )}
            {youtube && (
              <a
                href={youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.youtubeLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors"
              >
                <YouTubeIcon className="w-4 h-4" />
              </a>
            )}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.githubLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-primary)] hover:border-[var(--border-strong)] transition-colors"
              >
                <GitHubIcon className="w-4 h-4" />
              </a>
            )}
            {email && (
              <a
                href={`mailto:${email}`}
                aria-label={t.contact.emailLabel}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] transition-colors"
              >
                <GmailIcon className="w-4 h-4" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 min-h-[36px] text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer shrink-0"
          >
            <span>{t.footer.backToTop}</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
