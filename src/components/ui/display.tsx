import { cn } from '@/lib/utils';
import type { CampaignStatus, CustomerStatus } from '@/lib/types';
import { CAMPAIGN_STATUS_LABELS, CUSTOMER_STATUS_LABELS } from '@/lib/types';

/** Statuts : couleur uniquement lorsqu'elle porte une information fonctionnelle. */
const statusColors: Record<CustomerStatus, string> = {
  nouveau: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  actif: 'bg-[color-mix(in_srgb,var(--positive)_12%,transparent)] text-[var(--positive)]',
  fidele: 'bg-[color-mix(in_srgb,var(--positive)_12%,transparent)] text-[var(--positive)]',
  a_risque: 'bg-[var(--surface-muted)] text-[var(--ink)]',
  inactif: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  tres_inactif: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  reactivation: 'bg-[color-mix(in_srgb,var(--positive)_12%,transparent)] text-[var(--positive)]',
};

const campaignColors: Record<CampaignStatus, string> = {
  brouillon: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  programmee: 'bg-[var(--surface-muted)] text-[var(--ink)]',
  en_cours: 'bg-[var(--surface-muted)] text-[var(--ink)]',
  terminee: 'bg-[color-mix(in_srgb,var(--positive)_12%,transparent)] text-[var(--positive)]',
  suspendue: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  annulee: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  echec: 'bg-[color-mix(in_srgb,var(--negative)_12%,transparent)] text-[var(--negative)]',
};

const badgeTones = {
  neutral: 'bg-[var(--surface-muted)] text-[var(--ink-muted)]',
  info: 'bg-[color-mix(in_srgb,var(--accent)_12%,transparent)] text-[var(--accent-deep)]',
  success: 'bg-[color-mix(in_srgb,var(--positive)_12%,transparent)] text-[var(--positive)]',
  warning: 'bg-[var(--surface-muted)] text-[var(--ink)]',
  danger: 'bg-[color-mix(in_srgb,var(--negative)_12%,transparent)] text-[var(--negative)]',
} as const;

export function Badge({ children, tone = 'neutral', className }: { children: React.ReactNode; tone?: keyof typeof badgeTones; className?: string }) {
  return <span className={cn('inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium', badgeTones[tone], className)}>{children}</span>;
}

export function CustomerStatusBadge({ status }: { status: CustomerStatus }) {
  return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', statusColors[status])}>{CUSTOMER_STATUS_LABELS[status]}</span>;
}

export function CampaignStatusBadge({ status }: { status: CampaignStatus }) {
  return <span className={cn('inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium', campaignColors[status])}>{CAMPAIGN_STATUS_LABELS[status]}</span>;
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn('skeleton rounded-lg', className)} aria-hidden="true" />;
}

export function EmptyState({ title, description, action }: { title: string; description: string; action?: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-3 px-6 py-14 text-center">
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--surface-muted)] text-[var(--accent)]">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M4 7h16M4 12h10M4 17h7" strokeLinecap="round" /></svg>
      </div>
      <h3 className="subsection-title text-[1.25rem]">{title}</h3>
      <p className="muted-text max-w-md text-sm">{description}</p>
      {action}
    </div>
  );
}

const alertTones = {
  info: 'border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)]',
  warning: 'border-[var(--line)] bg-[var(--surface-muted)] text-[var(--ink)]',
  error: 'border-[color-mix(in_srgb,var(--negative)_35%,var(--line))] bg-[color-mix(in_srgb,var(--negative)_8%,var(--surface))] text-[var(--negative)]',
  success: 'border-[color-mix(in_srgb,var(--positive)_35%,var(--line))] bg-[color-mix(in_srgb,var(--positive)_8%,var(--surface))] text-[var(--positive)]',
} as const;

export function Alert({ children, tone = 'info' }: { children: React.ReactNode; tone?: keyof typeof alertTones }) {
  return <div className={cn('rounded-[10px] border p-3.5 text-sm', alertTones[tone])}>{children}</div>;
}
