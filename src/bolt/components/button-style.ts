export type BoltButtonVariant =
  | 'primary'
  | 'dark'
  | 'ghost'
  | 'outline'
  | 'white'
  | 'signature-dark'
  | 'signature-outline'
  | 'carbon'
  | 'glass';

/** Liquid Luxury 7.0 — boutons carbone et vitrés (styles dans globals.css). */
export function signatureButton(variant: 'carbon' | 'glass', size: 'sm' | 'md' | 'lg' = 'md') {
  const base =
    'inline-flex shrink-0 select-none items-center justify-center gap-2 rounded-full font-medium tracking-[-0.01em] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4A6A8C]';
  const sizes = { sm: 'h-10 px-4 text-[13.5px]', md: 'h-11 px-5 text-[14px]', lg: 'h-12 px-7 text-[15px]' }[size];
  const look = variant === 'carbon' ? 'btn-carbon' : 'lg lg-clear lg-interactive text-[#111113]';
  return `${base} ${sizes} ${look}`;
}

export function boltButtonStyle(variant: BoltButtonVariant = 'primary', size: 'md' | 'lg' = 'md') {
  const base =
    'relative inline-flex items-center justify-center gap-2 font-medium rounded-full transition-all duration-300 ease-out active:scale-[.97] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-600 disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer';
  const sizes = size === 'lg' ? 'px-7 py-3.5 text-[15px]' : 'px-5 py-2.5 text-sm';
  const variants: Record<BoltButtonVariant, string> = {
    primary:
      'bg-accent-600 text-white shadow-[0_8px_24px_-6px_rgba(74,106,140,.45)] hover:bg-accent-500 hover:shadow-[0_12px_32px_-6px_rgba(74,106,140,.55)] hover:-translate-y-0.5',
    dark: 'btn-titanium',
    ghost: 'btn-ghost',
    outline: 'btn-glass',
    white: 'btn-titanium',
    'signature-dark': 'bg-[#111113] text-white hover:bg-[#111113]/90 hover:-translate-y-0.5 shadow-[0_2px_8px_rgba(17,17,19,0.12)]',
    'signature-outline': 'border border-[#111113]/12 bg-white/90 text-[#111113] hover:border-[#111113]/20 hover:bg-white hover:-translate-y-0.5 shadow-[0_1px_3px_rgba(17,17,19,0.08)]',
    carbon: 'btn-carbon',
    glass: 'lg lg-clear lg-interactive text-[#111113]',
  };
  return [base, sizes, variants[variant]].join(' ');
}
