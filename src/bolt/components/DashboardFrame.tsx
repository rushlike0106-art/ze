import type { ReactNode } from 'react';
import { GlassPointer } from '@/bolt/components/GlassPointer';

export function DashboardFrame({ header, sidebar, children, footer }: { header: ReactNode; sidebar: ReactNode; children: ReactNode; footer?: ReactNode }) {
  return <div className="dk-page min-h-screen">
    <GlassPointer />
    <header className="dk-glass sticky top-0 z-40 border-b">{header}</header>
    <div className="flex">
      {sidebar}
      <main className="mx-auto w-full min-w-0 max-w-[1400px] flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-8 lg:pb-12 lg:pt-8">{children}</main>
    </div>
    {footer}
  </div>;
}

export function DashboardTitle({ children }: { children: ReactNode }) {
  return <h1 className="dk-title text-balance text-[26px] font-semibold leading-tight sm:text-[32px]">{children}</h1>;
}
