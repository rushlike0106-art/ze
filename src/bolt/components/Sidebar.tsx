'use client';
import type { ReactNode } from 'react';
import { ChevronsLeft, Lock, MoreHorizontal, type LucideIcon } from 'lucide-react';

export type NavItem = { id: string; label: string; icon: LucideIcon; lockLabel?: string };
export type NavGroup = { title: string; items: NavItem[] };

type SidebarProps = {
  groups: NavGroup[];
  active: string;
  onSelect: (id: string) => void;
  collapsed: boolean;
  onToggleCollapse: () => void;
  open: boolean;
  onClose: () => void;
  footer?: ReactNode;
};

export function Sidebar({ groups, active, onSelect, collapsed, onToggleCollapse, open, onClose, footer }: SidebarProps) {
  return (
    <>
      <aside
        id="dk-sidebar"
        data-collapsed={collapsed}
        aria-label="Navigation de l’espace commerçant"
        className={`dk-sidebar dk-glass fixed inset-y-0 left-0 z-50 flex max-w-[85vw] flex-col overscroll-contain border-r lg:sticky lg:top-16 lg:z-30 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${
          open ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <nav className="flex flex-1 flex-col gap-5 overflow-y-auto p-3 pt-5 lg:pt-4">
          {groups.map((group) => (
            <div key={group.title}>
              <p className="dk-eyebrow dk-collapse-hide mb-1.5 px-3">{group.title}</p>
              <ul className="flex flex-col gap-0.5">
                {group.items.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onSelect(item.id)}
                      aria-current={active === item.id ? 'page' : undefined}
                      title={collapsed ? item.label : undefined}
                      className="dk-nav-item"
                    >
                      <item.icon className="dk-nav-icon h-[18px] w-[18px] shrink-0" aria-hidden />
                      <span className="dk-nav-label flex-1 truncate text-left">{item.label}</span>
                      {item.lockLabel && (
                        <span className="dk-nav-label mr-3 flex items-center gap-1 rounded-full bg-ink-950/[0.06] px-2 py-0.5 text-[10px] font-semibold text-ink-600 dark:bg-white/[0.08] dark:text-ink-300">
                          <Lock className="h-2.5 w-2.5" aria-hidden />
                          {item.lockLabel}
                        </span>
                      )}
                      {collapsed && <span className="sr-only">{item.label}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <div className="flex flex-col gap-3 p-3">
          <div className="dk-collapse-hide">{footer}</div>
          <button
            type="button"
            onClick={onToggleCollapse}
            className="dk-nav-item hidden lg:flex"
            aria-label={collapsed ? 'Déplier la navigation' : 'Replier la navigation'}
            aria-expanded={!collapsed}
            aria-controls="dk-sidebar"
          >
            <ChevronsLeft className={`h-[18px] w-[18px] shrink-0 transition-transform duration-300 ${collapsed ? 'rotate-180' : ''}`} aria-hidden />
            <span className="dk-nav-label">Replier</span>
          </button>
        </div>
      </aside>

      {open && <div className="fixed inset-0 z-40 bg-ink-950/40 backdrop-blur-[2px] lg:hidden" onClick={onClose} aria-hidden />}
    </>
  );
}

/** Bottom tab bar for phones: four primary destinations plus a “Plus” button that opens the full drawer. */
export function MobileTabBar({ items, active, onSelect, onMore }: { items: NavItem[]; active: string; onSelect: (id: string) => void; onMore: () => void }) {
  const inTabs = items.some((i) => i.id === active);
  return (
    <nav aria-label="Navigation rapide" className="dk-glass fixed inset-x-3 bottom-3 z-40 rounded-[22px] border p-1.5 shadow-[0_20px_40px_-16px_rgba(0,0,0,0.45)] lg:hidden" style={{ paddingBottom: 'max(0.375rem, env(safe-area-inset-bottom))' }}>
      <ul className="flex">
        {items.map((item) => {
          const current = active === item.id;
          return (
            <li key={item.id} className="flex-1">
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                aria-current={current ? 'page' : undefined}
                className={`flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-2xl text-[10.5px] font-medium transition-colors cursor-pointer ${
                  current ? 'bg-ink-950/[0.06] text-ink-950 dark:bg-white/[0.08] dark:text-white' : 'text-ink-600 dark:text-ink-300'
                }`}
              >
                <item.icon className={`h-5 w-5 ${current ? 'text-accent-600 dark:text-accent-400' : ''}`} aria-hidden />
                {item.label}
              </button>
            </li>
          );
        })}
        <li className="flex-1">
          <button
            type="button"
            onClick={onMore}
            aria-current={!inTabs ? 'page' : undefined}
            className={`flex min-h-12 w-full flex-col items-center justify-center gap-0.5 rounded-2xl text-[10.5px] font-medium transition-colors cursor-pointer ${
              !inTabs ? 'bg-ink-950/[0.06] text-ink-950 dark:bg-white/[0.08] dark:text-white' : 'text-ink-600 dark:text-ink-300'
            }`}
          >
            <MoreHorizontal className="h-5 w-5" aria-hidden />
            Plus
          </button>
        </li>
      </ul>
    </nav>
  );
}
