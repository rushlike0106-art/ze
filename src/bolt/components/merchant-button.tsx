import Link from 'next/link';
import type { ButtonProps } from '@/components/ui/button';
import { boltButtonStyle, type BoltButtonVariant } from '@/bolt/components/button-style';
import { cn } from '@/lib/utils';

const variants: Record<NonNullable<ButtonProps['variant']>, BoltButtonVariant> = {
  primary: 'dark', accent: 'primary', electric: 'primary', secondary: 'outline', outline: 'outline', ghost: 'ghost', danger: 'dark', link: 'ghost',
};

export function Button({ href, loading, className, variant, size, children, disabled, ...props }: ButtonProps) {
  const classes = cn(boltButtonStyle(variants[variant ?? 'primary'], size === 'lg' ? 'lg' : 'md'),
    size === 'sm' && 'px-3 py-2 text-xs', size === 'icon' && 'h-10 w-10 p-0',
    variant === 'danger' && 'bg-rose-700 hover:bg-rose-800', variant === 'link' && 'px-0 text-accent-600 underline',
    variant === 'ghost' && 'dark:text-white dark:hover:bg-white/10', className);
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
