'use client';
import { Avatar } from './ui';

export function TeamRows({ members }: { members: {id: string; name: string; initials: string; role: string; access: string}[] }) {
  return (
    <div className="divide-y divide-ink-100 dark:divide-white/10">
      {members.map((m, i) => (
        <div key={m.id} className="dk-hover-row flex items-center gap-4 px-5 py-4">
          <Avatar initials={m.initials} tone={i} />
          <div className="flex-1">
            <p className="text-[14px] font-medium text-ink-950 dark:text-white">{m.name}</p>
            <p className="text-[12.5px] text-ink-600 dark:text-ink-300">{m.role}</p>
          </div>
          <span className="rounded-full bg-ink-100 px-3 py-1 text-[12px] font-medium text-ink-600 dark:bg-white/10 dark:text-ink-200">{m.access}</span>
        </div>
      ))}
    </div>
  );
}
