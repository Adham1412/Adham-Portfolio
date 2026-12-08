import { useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail, Send } from 'lucide-react';
import { motion } from 'motion/react';
import { Reveal } from '../components/Reveal';
import {
  GitHubIcon,
  GmailIcon,
  InstagramIcon,
  TelegramIcon,
  YouTubeIcon,
} from '../components/SocialIcons';
import { PERSONAL_CONFIG } from '../data/personal';
import { useI18n } from '../i18n';

export function ContactSection() {
  const { t } = useI18n();
  const { email, github, telegram, instagram, youtube } = PERSONAL_CONFIG.contact;

  const hasEmail = Boolean(email.trim());

  const [emailCopied, setEmailCopied] = useState(false);
  const [selectedTopicIdx, setSelectedTopicIdx] = useState(0);
  const [senderName, setSenderName] = useState('');
  const [messageText, setMessageText] = useState('');
  const [briefCopied, setBriefCopied] = useState(false);

  const selectedTopic = t.contact.brief.topics[selectedTopicIdx] ?? t.contact.brief.topics[0];

  const handleCopyEmail = async () => {
    if (!hasEmail) return;
    try {
      await navigator.clipboard.writeText(email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const formattedBrief = [
    `${t.contact.brief.topicLabel}: ${selectedTopic}`,
    senderName.trim() ? `${t.contact.brief.namePlaceholder}: ${senderName.trim()}` : null,
    messageText.trim() ? `\n${messageText.trim()}` : null,
  ]
    .filter(Boolean)
    .join('\n');

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(formattedBrief);
      setBriefCopied(true);
      setTimeout(() => setBriefCopied(false), 2000);
    } catch {
      // Clipboard fallback unavailable
    }
  };

  const mailtoHref = hasEmail
    ? `mailto:${email}?subject=${encodeURIComponent(selectedTopic)}&body=${encodeURIComponent(
        formattedBrief
      )}`
    : undefined;

  const socialChannels = [
    telegram
      ? {
          id: 'telegram',
          label: t.contact.telegramLabel,
          handle: '@adham04_1412',
          href: telegram,
          icon: <TelegramIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />,
        }
      : null,
    instagram
      ? {
          id: 'instagram',
          label: t.contact.instagramLabel,
          handle: '@ochilov_adham_',
          href: instagram,
          icon: <InstagramIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />,
        }
      : null,
    youtube
      ? {
          id: 'youtube',
          label: t.contact.youtubeLabel,
          handle: '@ochilov_adham',
          href: youtube,
          icon: <YouTubeIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0" />,
        }
      : null,
    github
      ? {
          id: 'github',
          label: t.contact.githubLabel,
          handle: 'Adham1412',
          href: github,
          icon: <GitHubIcon className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-[var(--text-primary)]" />,
        }
      : null,
  ].filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section
      id="contact"
      className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-18 border-t border-[var(--border-hairline)]"
    >
      <Reveal>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 lg:gap-12 items-start">
          {/* Left: Headline & Authentic Social / Direct Channels */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-6">
            <div className="space-y-2 sm:space-y-3">
              <h2 className="font-display text-xl sm:text-4xl font-extrabold tracking-tight text-[var(--text-primary)] [text-wrap:balance]">
                {t.contact.headline}
              </h2>
              <p className="text-xs sm:text-lg font-medium leading-relaxed text-[var(--text-secondary)] max-w-lg">
                {t.contact.description}
              </p>
            </div>

            <div className="space-y-2.5 sm:space-y-3 pt-1 sm:pt-2">
              <h3 className="text-[11px] sm:text-xs font-semibold tracking-wide text-[var(--text-secondary)]">
                {t.contact.channelsTitle}
              </h3>

              {/* Social Network Cards Grid (2x2 across mobile and desktop) */}
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {socialChannels.map((item) => (
                  <a
                    key={item.id}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group min-w-0 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 sm:p-3.5 hover:border-[var(--border-strong)] transition-colors shadow-xs dark:shadow-none flex flex-col justify-between gap-2"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {item.icon}
                        <span className="text-xs sm:text-sm font-bold text-[var(--text-primary)] truncate">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[var(--text-muted)] group-hover:text-[var(--accent)] transition-colors shrink-0" />
                    </div>
                    <span className="font-mono-code text-[11px] sm:text-xs text-[var(--text-secondary)] truncate">
                      {item.handle}
                    </span>
                  </a>
                ))}
              </div>

              {/* Direct Email Row */}
              {hasEmail && (
                <div className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2.5 shadow-xs dark:shadow-none">
                  <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <GmailIcon className="w-5 h-5 sm:w-6 sm:h-6 shrink-0" />
                    <div className="min-w-0">
                      <span className="block text-[10px] sm:text-xs text-[var(--text-muted)]">
                        {t.contact.emailLabel}
                      </span>
                      <a
                        href={`mailto:${email}`}
                        className="text-xs sm:text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors truncate block"
                      >
                        {email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={t.a11y.copyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-elevated)] px-2.5 py-1.5 min-h-[34px] sm:px-3 sm:py-2 sm:min-h-[38px] text-[11px] sm:text-xs font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors shrink-0 cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[var(--accent)]" />
                        <span>{t.contact.emailCopied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[var(--text-secondary)]" />
                        <span>{t.contact.copyEmailBtn}</span>
                      </>
                    )}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Right: Static Interactive Brief Composer */}
          <div className="lg:col-span-6 rounded-xl sm:rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-6 space-y-4 sm:space-y-5 shadow-xs dark:shadow-none">
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-sm sm:text-lg font-semibold text-[var(--text-primary)]">
                {t.contact.brief.title}
              </h3>
              <Send className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--accent)]" aria-hidden="true" />
            </div>

            <div className="space-y-1.5 sm:space-y-2">
              <span className="block text-[11px] sm:text-xs font-medium text-[var(--text-secondary)]">
                {t.contact.brief.topicLabel}
              </span>
              <div className="flex flex-wrap gap-1.5 sm:gap-2">
                {t.contact.brief.topics.map((topic, idx) => {
                  const isSelected = selectedTopicIdx === idx;
                  return (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => setSelectedTopicIdx(idx)}
                      aria-pressed={isSelected}
                      className={`relative px-2.5 py-1.5 min-h-[32px] sm:px-3 sm:py-2 sm:min-h-[40px] rounded-lg text-[11px] sm:text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                        isSelected
                          ? 'text-[var(--accent-fg)] font-semibold'
                          : 'bg-[var(--bg-preview)] border border-[var(--border-hairline)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      {isSelected && (
                        <motion.span
                          layoutId="contact-topic-pill"
                          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                          className="absolute inset-0 rounded-lg bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                      )}
                      <span className="relative z-10">{topic}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="space-y-2.5 sm:space-y-3">
              <input
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder={t.contact.brief.namePlaceholder}
                aria-label={t.contact.brief.namePlaceholder}
                className="w-full rounded-lg sm:rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-preview)] px-3 py-2 min-h-[38px] sm:px-3.5 sm:py-2.5 sm:min-h-[44px] text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none transition-colors"
              />
              <textarea
                rows={3}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder={t.contact.brief.messagePlaceholder}
                aria-label={t.contact.brief.messagePlaceholder}
                className="w-full rounded-lg sm:rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-preview)] px-3 py-2 sm:px-3.5 sm:py-2.5 text-xs sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-[var(--accent)] focus:outline-none resize-none transition-colors"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5 sm:pt-1">
              <motion.button
                type="button"
                whileTap={{ scale: 0.98 }}
                onClick={handleCopyBrief}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl bg-[var(--accent)] px-3.5 py-2 min-h-[36px] sm:px-4 sm:py-2.5 sm:min-h-[44px] text-xs sm:text-sm font-semibold text-[var(--accent-fg)] hover:bg-[var(--accent-hover)] transition-colors cursor-pointer"
              >
                {briefCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>{t.contact.brief.copiedBrief}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    <span>{t.contact.brief.copyBrief}</span>
                  </>
                )}
              </motion.button>

              {mailtoHref && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-lg sm:rounded-xl border border-[var(--border-strong)] bg-[var(--bg-elevated)] px-3.5 py-2 min-h-[36px] sm:px-4 sm:py-2.5 sm:min-h-[44px] text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[var(--text-secondary)]" />
                  <span>{t.contact.brief.sendEmail}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
