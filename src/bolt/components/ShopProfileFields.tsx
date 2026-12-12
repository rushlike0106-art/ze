import type { ReactNode } from 'react';
import { CalendarDays, Clock } from 'lucide-react';
import type { OrganizationSettings } from '@/lib/types';

type ShopProfile = NonNullable<OrganizationSettings['shopProfile']>;
const DAYS = ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi', 'Dimanche'];
const SERVICES = ['Coupe', 'Barbe', 'Coupe + barbe', 'Coloration', 'Soins', 'Enfant'];

export function ShopProfileFields({ profile, onChange, children }: { profile: ShopProfile; onChange: (value: ShopProfile) => void; children?: ReactNode }) {
  const { activity, city, days, services } = profile;
  function toggle(key: 'days' | 'services', item: string) {
    const values = profile[key];
    onChange({ ...profile, [key]: values.includes(item) ? values.filter(value => value !== item) : [...values, item] });
  }
  return (
    <div className="mt-8 space-y-6">
      <div className="grid gap-4 sm:grid-cols-2">
        {children}
        <label className="block">
          <span className="text-[13px] font-medium text-ink-700 dark:text-ink-100">Activité</span>
          <select value={activity} onChange={(e) => onChange({ ...profile, activity: e.target.value })} className="mt-1.5 h-11 w-full rounded-xl border border-ink-300 bg-ink-50/50 text-ink-950 placeholder:text-ink-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-ink-300 dark:focus:bg-white/10 px-4 text-[14px] outline-none transition-colors focus:border-accent-500 focus:bg-white cursor-pointer">
            <option>Coiffeur</option>
            <option>Barbier</option>
            <option>Coiffeur & barbier</option>
            <option>Autre commerce de proximité</option>
          </select>
        </label>
        <label className="block">
          <span className="text-[13px] font-medium text-ink-700 dark:text-ink-100">Ville</span>
          <input value={city} onChange={(e) => onChange({ ...profile, city: e.target.value })} placeholder="Paris" className="mt-1.5 h-11 w-full rounded-xl border border-ink-300 bg-ink-50/50 text-ink-950 placeholder:text-ink-500 dark:border-white/15 dark:bg-white/5 dark:text-white dark:placeholder:text-ink-300 dark:focus:bg-white/10 px-4 text-[14px] outline-none transition-colors focus:border-accent-500 focus:bg-white" />
        </label>
      </div>

      <div>
        <p className="flex items-center gap-2 text-[13px] font-medium text-ink-700 dark:text-ink-100">
          <CalendarDays className="h-4 w-4 text-ink-400 dark:text-ink-300" /> Jours d’ouverture
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {Array.from(new Set([...DAYS, ...days])).map((d) => (
            <button
              type="button"
              key={d}
              onClick={() => toggle('days', d)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                days.includes(d) ? 'border-accent-600 bg-accent-600 text-white' : 'border-ink-200 text-ink-500 hover:border-ink-300 dark:border-white/15 dark:text-ink-200 dark:hover:border-white/30'
              }`}
              aria-pressed={days.includes(d)}
            >
              {d}
            </button>
          ))}
        </div>
      </div>

      <div>
        <p className="flex items-center gap-2 text-[13px] font-medium text-ink-700 dark:text-ink-100">
          <Clock className="h-4 w-4 text-ink-400 dark:text-ink-300" /> Services principaux
        </p>
        <div className="mt-2.5 flex flex-wrap gap-2">
          {Array.from(new Set([...SERVICES, ...services])).map((s) => (
            <button
              type="button"
              key={s}
              onClick={() => toggle('services', s)}
              className={`rounded-full border px-4 py-2 text-[13px] font-medium transition-all duration-200 cursor-pointer ${
                services.includes(s) ? 'border-accent-600 bg-accent-600 text-white' : 'border-ink-200 text-ink-500 hover:border-ink-300 dark:border-white/15 dark:text-ink-200 dark:hover:border-white/30'
              }`}
              aria-pressed={services.includes(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
