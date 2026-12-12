'use client';
import { useMemo } from 'react';
import QRCode from 'qrcode';
import { Check } from 'lucide-react';
import { usePointerGlare } from '@/bolt/lib/hooks';

/** Real, scannable QR code rendered synchronously as crisp SVG modules (dark on white, 4-module quiet zone). */
export function QrSvg({ value, className = '', label }: { value: string; className?: string; label: string }) {
  const { path, size } = useMemo(() => {
    const qr = QRCode.create(value, { errorCorrectionLevel: 'M' });
    const n = qr.modules.size;
    const quiet = 4;
    let d = '';
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        if (qr.modules.get(x, y)) d += `M${x + quiet} ${y + quiet}h1v1h-1z`;
      }
    }
    return { path: d, size: n + quiet * 2 };
  }, [value]);

  return (
    <svg viewBox={`0 0 ${size} ${size}`} className={className} role="img" aria-label={label} shapeRendering="crispEdges">
      <rect width={size} height={size} fill="#FFFFFF" />
      <path d={path} fill="#111418" />
    </svg>
  );
}

export function LoyaltyCard({ shop, client, stamps, total = 10, reward, url }: {
  shop: string; client: string; stamps: number; total?: number; reward: string; url: string;
}) {
  const glare = usePointerGlare<HTMLDivElement>();
  const left = Math.max(0, total - stamps);

  return (
    <div className="rc-loyalty-wrap">
      <div ref={glare} className="rc-loyalty p-6 sm:p-7">
        <div className="relative flex items-start justify-between gap-4">
          <div>
            <p className="text-[10.5px] font-semibold uppercase tracking-[0.2em] text-silver/80">Carte fidélité</p>
            <p className="mt-1.5 text-[20px] font-semibold tracking-[-0.02em]">{shop}</p>
            <p className="mt-0.5 text-[12.5px] text-[#A0A8B4]">{client}</p>
          </div>
          <div className="rounded-[14px] bg-white p-1.5 shadow-[0_8px_24px_-8px_rgba(0,0,0,0.6)]">
            <QrSvg value={url} label={`QR code de la carte ${shop}`} className="h-[88px] w-[88px] sm:h-24 sm:w-24" />
          </div>
        </div>

        <div className="relative mt-7">
          <div className="flex items-baseline justify-between">
            <p className="dk-num text-[28px] font-semibold leading-none">
              {stamps}<span className="text-[15px] font-medium text-[#A0A8B4]"> / {total}</span>
            </p>
            <p className="text-[12px] text-[#A0A8B4]">{left === 0 ? 'Récompense disponible' : `Encore ${left} visite${left > 1 ? 's' : ''}`}</p>
          </div>
          <ol className="mt-4 grid grid-cols-10 gap-1.5" aria-label={`${stamps} tampons sur ${total}`}>
            {Array.from({ length: total }).map((_, i) => (
              <li
                key={i}
                className={`flex aspect-square items-center justify-center rounded-full ${
                  i < stamps
                    ? 'bg-gradient-to-b from-[#E8EDF3] to-[#A8BED6] text-[#111418] shadow-[inset_0_1px_0_rgba(255,255,255,0.8),0_2px_6px_rgba(0,0,0,0.4)]'
                    : 'border border-dashed border-white/20'
                }`}
              >
                {i < stamps && <Check className="h-3 w-3" strokeWidth={3} aria-hidden />}
              </li>
            ))}
          </ol>
          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-[12.5px]">
            <span className="text-[#A0A8B4]">Récompense</span>
            <span className="font-semibold">{reward}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
