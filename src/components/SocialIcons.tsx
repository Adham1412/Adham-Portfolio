import { useId } from 'react';

interface IconProps {
  className?: string;
}

export function InstagramIcon({ className = 'w-5 h-5' }: IconProps) {
  const gradId = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="45%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill={`url(#${gradId})`} />
      <rect
        x="5.5"
        y="5.5"
        width="13"
        height="13"
        rx="3.8"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle
        cx="12"
        cy="12"
        r="3.2"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.7"
      />
      <circle cx="16.1" cy="7.9" r="1" fill="#FFFFFF" />
    </svg>
  );
}

export function YouTubeIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M22.54 6.42a2.78 2.78 0 0 0-1.94-1.96C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58 2.78 2.78 0 0 0 1.94 1.96C5.12 20 12 20 12 20s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-1.96A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58Z"
        fill="#FF0000"
      />
      <path d="m9.75 15.02 5.75-3.02-5.75-3.02v6.04Z" fill="#FFFFFF" />
    </svg>
  );
}

export function GitHubIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}

export function TelegramIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="10.5" fill="#26A5E4" />
      <path
        d="M16.95 7.42c.2-.92-.34-1.3-.94-1.08L5.6 10.35c-.7.28-.69.68-.12.86l2.67.83 6.18-3.9c.29-.18.56-.08.34.11l-5 4.52-.2 2.95c.29 0 .42-.13.58-.29l1.4-1.36 2.9 2.14c.53.3.92.14 1.05-.49l1.55-7.3Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function GmailIcon({ className = 'w-5 h-5' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M3 18.5V9.2l4.5 3.4V19H4.2A1.2 1.2 0 0 1 3 18.5Z" fill="#4285F4" />
      <path d="M21 18.5V9.2l-4.5 3.4V19h3.3a1.2 1.2 0 0 0 1.2-.5Z" fill="#34A853" />
      <path d="M16.5 12.6V6.2l3.1-2.3A1.5 1.5 0 0 1 21 5.1v4.1l-4.5 3.4Z" fill="#FBBC05" />
      <path
        d="M7.5 12.6V6.2L12 9.6l4.5-3.4v6.4L12 16l-4.5-3.4Z"
        fill="#EA4335"
      />
      <path d="M3 9.2V5.1a1.5 1.5 0 0 1 1.4-1.2l3.1 2.3v6.4L3 9.2Z" fill="#C5221F" />
    </svg>
  );
}
