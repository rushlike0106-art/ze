import Link from 'next/link';
import { cn } from '@/lib/utils';

/** Logo officiel Signature ReClient AI — plaque arrondie noire/blanche selon thème, glyphe R inversé, « AI » dégradé animé. */
export function Logo({
  compact = false,
  dark = false,
  className = '',
}: {
  compact?: boolean;
  dark?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      className={cn(
        'rc-logo group inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap rounded-full focus-visible:outline-offset-4',
        className,
      )}
      aria-label="ReClient AI — accueil"
    >
      <span className={cn('rc-logo-mark shrink-0', dark && 'is-light')}>
        <svg
          viewBox="0 0 24 24"
          className={cn('relative z-10', dark ? 'text-[#0C0D10]' : 'text-white')}
          fill="currentColor"
          style={{ width: 17, height: 17 }}
          aria-hidden="true"
        >
          <path d="M6 19V5h6.2a4.7 4.7 0 0 1 2.3 8.8L18 19h-3.5l-3-3.7H9.2V19H6zm3.2-6.2h3.4a2 2 0 0 0 0-4H9.2v4z" />
        </svg>
      </span>
      {!compact && (
        <span
          className={cn(
            'dk-title whitespace-nowrap text-[17px] font-semibold tracking-[-0.025em]',
            dark ? 'text-white' : 'text-[#0C0D10]',
          )}
        >
          ReClient<span className={cn('rc-logo-ai', dark && 'is-dark')}> AI</span>
        </span>
      )}
    </Link>
  );
}
