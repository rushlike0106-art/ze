import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/** Action principale = contraste fort, actions secondaires = discrètes. */
const buttonVariants = cva(
  'inline-flex min-h-11 items-center justify-center gap-2 rounded-[10px] px-5 text-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-offset-2',
  {
    variants: {
      variant: {
        primary: 'bg-[var(--ink)] text-[var(--canvas)] hover:opacity-90',
        accent: 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-deep)]',
        // Alias conservé pour les écrans existants.
        electric: 'bg-[var(--accent)] text-[var(--accent-contrast)] hover:bg-[var(--accent-deep)]',
        secondary: 'bg-[var(--surface-muted)] text-[var(--ink)] hover:opacity-85',
        outline: 'border border-[var(--line)] bg-transparent text-[var(--ink)] hover:bg-[var(--surface-muted)]',
        ghost: 'text-[var(--ink)] hover:bg-[var(--surface-muted)]',
        danger: 'bg-[var(--negative)] text-white hover:opacity-90',
        link: 'underline underline-offset-4 text-[var(--accent)] hover:text-[var(--accent-deep)] px-0',
      },
      size: {
        sm: 'min-h-9 px-3 text-xs',
        md: 'min-h-11 px-5 text-sm',
        lg: 'min-h-12 px-7 text-[0.95rem]',
        icon: 'h-10 w-10 px-0',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  href?: string;
  loading?: boolean;
}

export function Button({ href, loading, className, variant, size, children, disabled, ...props }: ButtonProps) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (href) {
    // Les attributs de lien (aria-label, onClick, target…) doivent être transmis
    // au <a> généré par Link, sinon l'accessibilité et les actions sont perdues.
    const anchorProps = { ...props } as React.AnchorHTMLAttributes<HTMLAnchorElement> & { type?: string };
    delete anchorProps.type;
    return <Link href={href} className={classes} aria-busy={loading || undefined} {...anchorProps}>{children}</Link>;
  }
  return (
    <button className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...props}>
      {loading && <span className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden="true" />}
      {children}
    </button>
  );
}
