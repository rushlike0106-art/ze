'use client';
import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useRouter as useNextRouter } from 'next/navigation';
import { useRouter } from '@/bolt/lib/router';
import { useActiveSection } from '@/bolt/lib/hooks';
import { signatureButton } from '@/bolt/components/button-style';

export function Logo({ dark = false, followTheme = false, onClick }: { dark?: boolean; followTheme?: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rc-logo group flex shrink-0 cursor-pointer items-center gap-2.5 whitespace-nowrap"
      aria-label="ReClient AI — accueil"
    >
      <span className={`rc-logo-mark ${dark ? 'is-light' : ''}`}>
        <svg viewBox="0 0 24 24" className={`relative z-10 ${dark ? 'text-[#0C0D10]' : 'text-white'}`} fill="currentColor" style={{ width: 17, height: 17 }}>
          <path d="M6 19V5h6.2a4.7 4.7 0 0 1 2.3 8.8L18 19h-3.5l-3-3.7H9.2V19H6zm3.2-6.2h3.4a2 2 0 0 0 0-4H9.2v4z" />
        </svg>
      </span>
      <span className={`dk-title whitespace-nowrap text-[17px] font-semibold tracking-[-0.025em] ${dark ? 'text-white' : 'text-[#0C0D10]'} ${followTheme ? 'dark:text-white' : ''}`}>
        ReClient<span className={`rc-logo-ai ${dark ? 'is-dark' : ''}`}> AI</span>
      </span>
    </button>
  );
}

const SECTION_IDS = ['experience', 'produit', 'tarifs', 'faq'] as const;

const NAV_LINKS = [
  { id: 'experience', label: 'Expérience', anchor: '#experience' },
  { id: 'produit', label: 'Produit', anchor: '#produit' },
  { id: 'tarifs', label: 'Tarifs', anchor: '#tarifs' },
  { id: 'faq', label: 'Questions', anchor: '#faq' },
];

export default function Navbar() {
  const { navigate } = useRouter();
  const router = useNextRouter();
  const { pathname } = useLocation();
  const navRef = useRef<HTMLElement | null>(null);
  const [open, setOpen] = useState(false);
  const activeId = useActiveSection(SECTION_IDS);

  // Densité optique, resserrement (rayon 24→18px) et reflet directionnel suivant le pointeur (0 re-render).
  useEffect(() => {
    const el = navRef.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      el.style.setProperty('--hdr', Math.min(1, window.scrollY / 140).toFixed(3));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });

    const finePointer =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let glareRaf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(glareRaf);
      glareRaf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${(((e.clientX - r.left) / r.width) * 100).toFixed(1)}%`);
        el.style.setProperty('--my', `${(((e.clientY - r.top) / r.height) * 100).toFixed(1)}%`);
      });
    };
    const onEnter = () => el.style.setProperty('--glare-a', '0.65');
    const onLeave = () => el.style.setProperty('--glare-a', '0');

    if (finePointer) {
      el.addEventListener('pointermove', onMove);
      el.addEventListener('pointerenter', onEnter);
      el.addEventListener('pointerleave', onLeave);
    }

    return () => {
      cancelAnimationFrame(raf);
      cancelAnimationFrame(glareRaf);
      window.removeEventListener('scroll', onScroll);
      if (finePointer) {
        el.removeEventListener('pointermove', onMove);
        el.removeEventListener('pointerenter', onEnter);
        el.removeEventListener('pointerleave', onLeave);
      }
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  const goAnchor = (anchor: string) => {
    setOpen(false);
    if (pathname !== '/') {
      router.push('/' + anchor);
      return;
    }
    const target = document.querySelector(anchor);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      router.push('/' + anchor);
    }
  };

  const go = (name: 'login' | 'dashboard' | 'signup') => {
    setOpen(false);
    navigate({ name });
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-5 sm:pt-4">
      {/* Arrière-plan flouté cinématographique du menu mobile */}
      <div
        aria-hidden
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-30 bg-[#0A0C10]/20 backdrop-blur-md transition-opacity duration-300 ease-[cubic-bezier(0.22,0.61,0.36,1)] lg:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      />
      <nav
        ref={navRef}
        className="lg lg-header lg-enter pointer-events-auto relative z-40 flex w-full max-w-6xl items-center justify-between gap-3 pl-4 pr-2 sm:gap-4 sm:pl-5 sm:pr-2.5 lg:gap-6"
        aria-label="Navigation principale"
      >
        {/* Zone 1 : Wordmark unique */}
        <Logo
          onClick={() => {
            setOpen(false);
            if (pathname === '/') {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            } else {
              navigate({ name: 'landing' });
            }
          }}
        />

        {/* Zone 2 : 4 liens épurés avec soulignement argenté animé */}
        <div className="hidden items-center gap-6 lg:flex">
          {NAV_LINKS.map((l) => {
            const isActive = activeId === l.id;
            return (
              <a
                key={l.anchor}
                href={'/' + l.anchor}
                onClick={(e) => {
                  e.preventDefault();
                  goAnchor(l.anchor);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`lg-nav-link relative whitespace-nowrap shrink-0 py-1.5 text-[13.5px] font-medium transition-colors duration-200 ${
                  isActive ? 'is-active text-[#0C0D10]' : 'text-[#585F6B] hover:text-[#0C0D10]'
                }`}
              >
                {l.label}
              </a>
            );
          })}
        </div>

        {/* Zone 3 : Se connecter, Voir la démo & S’inscrire */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href="/connexion"
            onClick={(e) => {
              e.preventDefault();
              go('login');
            }}
            className="whitespace-nowrap shrink-0 rounded-full px-3.5 py-2 text-[13.5px] font-medium text-[#525966] transition-colors duration-200 hover:bg-white/60 hover:text-[#0A0C10]"
          >
            Se connecter
          </a>
          <a
            href="/demo"
            onClick={(e) => {
              e.preventDefault();
              go('dashboard');
            }}
            className={`${signatureButton('glass', 'sm')} whitespace-nowrap shrink-0`}
          >
            Voir la démo
          </a>
          <a
            href="/inscription"
            onClick={(e) => {
              e.preventDefault();
              go('signup');
            }}
            className={`${signatureButton('carbon', 'sm')} whitespace-nowrap shrink-0`}
          >
            S’inscrire
          </a>
        </div>

        <button
          type="button"
          className="lg lg-clear lg-interactive flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full text-[#0C0D10] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2451E0] lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Fermer le menu' : 'Ouvrir le menu'}
          aria-expanded={open}
          aria-controls="menu-mobile"
        >
          <span className={`rc-burger ${open ? 'is-open' : ''}`} aria-hidden>
            <span />
            <span />
            <span />
          </span>
        </button>
      </nav>

      <nav
        id="menu-mobile"
        aria-label="Navigation mobile"
        aria-hidden={!open}
        className={`lg lg-frosted pointer-events-auto fixed inset-x-3 top-[calc(max(0.75rem,env(safe-area-inset-top))+64px)] z-40 origin-top rounded-[28px] p-3 shadow-[0_28px_70px_-24px_rgba(10,16,32,0.34)] transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] sm:inset-x-5 lg:hidden ${
          open ? 'translate-y-0 scale-100 opacity-100' : 'invisible pointer-events-none -translate-y-3 scale-[0.96] opacity-0'
        }`}
      >
        <ul className="flex flex-col">
          {NAV_LINKS.map((l, i) => {
            const isActive = activeId === l.id;
            return (
              <li
                key={l.anchor}
                className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'}`}
                style={{ transitionDelay: open ? `${55 + i * 45}ms` : '0ms' }}
              >
                <a
                  href={'/' + l.anchor}
                  tabIndex={open ? 0 : -1}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    goAnchor(l.anchor);
                  }}
                  className={`flex h-12 items-center justify-between rounded-2xl px-4 text-[16px] font-medium transition-colors ${
                    isActive ? 'bg-[#0A0C10]/[0.06] text-[#0A0C10]' : 'text-[#0C0D10] hover:bg-white/70'
                  }`}
                >
                  <span>{l.label}</span>
                  {isActive && <span className="h-1.5 w-1.5 rounded-full bg-[#2451E0]" aria-hidden />}
                </a>
              </li>
            );
          })}
        </ul>
        <div
          className={`my-2.5 h-px bg-[#0C0D10]/[0.07] transition-opacity duration-300 ${open ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: open ? '220ms' : '0ms' }}
        />
        <div
          className={`grid grid-cols-2 gap-2 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
          style={{ transitionDelay: open ? '245ms' : '0ms' }}
        >
          <a
            href="/demo"
            tabIndex={open ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              go('dashboard');
            }}
            className={`${signatureButton('glass', 'md')} min-h-[46px] w-full whitespace-nowrap`}
          >
            Voir la démo
          </a>
          <a
            href="/inscription"
            tabIndex={open ? 0 : -1}
            onClick={(e) => {
              e.preventDefault();
              go('signup');
            }}
            className={`${signatureButton('carbon', 'md')} min-h-[46px] w-full whitespace-nowrap`}
          >
            S’inscrire
          </a>
        </div>
        <a
          href="/connexion"
          tabIndex={open ? 0 : -1}
          onClick={(e) => {
            e.preventDefault();
            go('login');
          }}
          className={`mt-1.5 flex h-11 items-center justify-center rounded-2xl text-[14.5px] font-medium text-[#585F6B] transition-[opacity,colors] duration-300 hover:bg-white/70 hover:text-[#0C0D10] ${open ? 'opacity-100' : 'opacity-0'}`}
          style={{ transitionDelay: open ? '285ms' : '0ms' }}
        >
          Se connecter
        </a>
      </nav>
    </header>
  );
}
