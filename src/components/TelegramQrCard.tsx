interface TelegramQrCardProps {
  src: string;
  alt: string;
  className?: string;
}

export function TelegramQrCard({ src, alt, className = '' }: TelegramQrCardProps) {
  return (
    <div
      className={`relative aspect-[346/384] overflow-hidden rounded-xl bg-white border border-[var(--border-hairline)] ${className}`}
    >
      <img
        src={src}
        alt={alt}
        width={498}
        height={848}
        loading="lazy"
        decoding="async"
        className="absolute -left-[21.97%] -top-[53.39%] h-[220.83%] w-[143.93%] max-w-none select-none"
      />
    </div>
  );
}
