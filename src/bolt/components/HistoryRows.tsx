import { QrCode, Star, Send, UsersRound, Receipt, History } from 'lucide-react';

export function HistoryRows({ rows }: { rows: {id: string; icon: string; text: string; date: string; tag: string}[] }) {
  return (
    <div className="divide-y divide-ink-100 dark:divide-white/10">
      {rows.map((h) => {
        const icons: Record<string, typeof QrCode> = { qr: QrCode, star: Star, mail: Send, users: UsersRound, card: Receipt };
        const Icon = icons[h.icon] || History;
        return (
          <div key={h.id} className="dk-hover-row flex items-center gap-4 px-5 py-3.5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-100 text-ink-600 dark:bg-white/10 dark:text-ink-200">
              <Icon className="h-4 w-4" />
            </span>
            <p className="flex-1 text-[13.5px] text-ink-800 dark:text-ink-100">{h.text}</p>
            <span className="hidden text-[12px] text-ink-600 dark:text-ink-300 sm:block">{h.date}</span>
            <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-[11px] font-medium text-ink-500 dark:bg-white/10 dark:text-ink-300">{h.tag}</span>
          </div>
        );
      })}
    </div>
  );
}
