import { useEffect, useRef, useState } from 'react';

/** Adds `is-visible` to elements with [data-reveal] once they enter the viewport (watches dynamic nodes too). */
export function useRevealObserver() {
  useEffect(() => {
    const revealAll = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        el.classList.add('is-visible');
      });
    };

    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealAll();
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-visible');
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
    );

    const observePending = () => {
      document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-visible)').forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
          el.classList.add('is-visible');
        } else {
          io.observe(el);
        }
      });
    };

    observePending();

    const mo = new MutationObserver(() => observePending());
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener('resize', observePending, { passive: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener('resize', observePending);
    };
  }, []);
}

/**
 * Scroll-linked parallax engine (zero React re-renders, GPU-composited).
 * Put `data-parallax="speed"` (e.g. -0.15, 0.12) and optional `data-parallax-scale="0.06"` on any element.
 */
export function useScrollParallax() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const isMobile = window.matchMedia('(max-width: 767px)').matches;
    let raf = 0;

    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 1;
      const nodes = document.querySelectorAll<HTMLElement>('[data-parallax]');
      nodes.forEach((el) => {
        const speed = Number.parseFloat(el.dataset.parallax || '0');
        const scaleAmt = Number.parseFloat(el.dataset.parallaxScale || '0');
        if (!speed && !scaleAmt) return;
        const rect = el.getBoundingClientRect();
        const center = rect.top + rect.height / 2;
        const progress = Math.max(-1.2, Math.min(1.2, (center - vh / 2) / vh));
        const factor = isMobile ? 0.35 : 1;
        const y = Math.round(progress * speed * 160 * factor * 100) / 100;
        el.style.setProperty('--py', `${y}px`);
        if (scaleAmt) {
          const s = 1 - Math.abs(progress) * scaleAmt * factor;
          el.style.setProperty('--ps', s.toFixed(4));
        }
      });
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}

/** Tracks which section id is currently in view for navbar scroll-spy. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string>('');
  useEffect(() => {
    if (!ids.length) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const probe = window.scrollY + window.innerHeight * 0.32;
      let current = '';
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= probe) current = id;
      }
      setActive((prev) => (prev === current ? prev : current));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
    };
  }, [ids]);
  return active;
}

/** Boolean flag when element is in view (one-shot). */
export function useInView<T extends HTMLElement>(threshold = 0.25) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const frame = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(frame);
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return { ref, inView };
}

/** Eased count-up animation, starts when `active` turns true. Respects reduced motion. */
export function useCountUp(target: number, active: boolean, duration = 1500) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!active) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      const frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 4);
      setValue(Math.round(target * eased * 10) / 10);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);
  return value;
}

/**
 * Directional glass reflection that follows the pointer (sets --mx / --my and `.is-lit`).
 * Only active on fine pointers with motion allowed — no-op on touch and reduced motion.
 */
export function usePointerGlare<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const allowed =
      window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!allowed) return;
    let raf = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
        el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
      });
    };
    const onEnter = () => {
      el.style.setProperty('--glare-a', '1');
      el.classList.add('is-lit');
    };
    const onLeave = () => {
      el.style.setProperty('--glare-a', '0');
      el.classList.remove('is-lit');
    };
    el.addEventListener('pointermove', onMove);
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, []);
  return ref;
}

/** Tactile 3D glass tilt (desktop hover) + pointer & touch-reactive spotlight glare. */
export function useTiltGlare<T extends HTMLElement>(maxDeg = 3.8) {
  const ref = useRef<T | null>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canTilt = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    let raf = 0;
    let fadeTimer = 0;

    const updateSpot = (e: PointerEvent, withTilt: boolean) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        const px = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width));
        const py = Math.max(0, Math.min(1, (e.clientY - r.top) / r.height));
        el.style.setProperty('--mx', `${(px * 100).toFixed(2)}%`);
        el.style.setProperty('--my', `${(py * 100).toFixed(2)}%`);
        if (withTilt) {
          el.style.setProperty('--rx', `${((0.5 - py) * maxDeg * 2).toFixed(2)}deg`);
          el.style.setProperty('--ry', `${((px - 0.5) * maxDeg * 2).toFixed(2)}deg`);
        }
      });
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') {
        updateSpot(e, false);
        return;
      }
      updateSpot(e, canTilt);
    };
    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      clearTimeout(fadeTimer);
      el.style.setProperty('--glare-a', '1');
      el.classList.add('is-lit');
    };
    const onDown = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      clearTimeout(fadeTimer);
      updateSpot(e, false);
      el.style.setProperty('--glare-a', '0.82');
      el.classList.add('is-lit');
    };
    const onUpOrCancel = (e: PointerEvent) => {
      if (e.pointerType !== 'touch') return;
      clearTimeout(fadeTimer);
      fadeTimer = window.setTimeout(() => {
        el.style.setProperty('--glare-a', '0');
        el.classList.remove('is-lit');
      }, 260);
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      el.style.setProperty('--glare-a', '0');
      el.style.setProperty('--rx', '0deg');
      el.style.setProperty('--ry', '0deg');
      el.classList.remove('is-lit');
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerenter', onEnter);
    el.addEventListener('pointerleave', onLeave);
    el.addEventListener('pointerdown', onDown, { passive: true });
    el.addEventListener('pointerup', onUpOrCancel, { passive: true });
    el.addEventListener('pointercancel', onUpOrCancel, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(fadeTimer);
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerenter', onEnter);
      el.removeEventListener('pointerleave', onLeave);
      el.removeEventListener('pointerdown', onDown);
      el.removeEventListener('pointerup', onUpOrCancel);
      el.removeEventListener('pointercancel', onUpOrCancel);
    };
  }, [maxDeg]);
  return ref;
}

/** Pauses decorative infinite CSS animations inside sections that are scrolled out of view. */
export function useOffscreenPause() {
  useEffect(() => {
    if (!('IntersectionObserver' in window)) return;
    const sections = document.querySelectorAll<HTMLElement>('main > section');
    if (!sections.length) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.removeAttribute('data-offscreen');
          } else {
            entry.target.setAttribute('data-offscreen', 'true');
          }
        });
      },
      { rootMargin: '180px 0px 180px 0px', threshold: 0 }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);
}

/** Returns scroll progress 0..1 of the whole document. */
export function useScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const onScroll = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? h.scrollTop / max : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  return p;
}

/** Tweens smoothly from the previous value to `target` (live values such as slider results). */
export function useAnimatedNumber(target: number, duration = 650) {
  const [value, setValue] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    const origin = from.current;
    if (reduced || origin === target) {
      from.current = target;
      const frame = requestAnimationFrame(() => setValue(target));
      return () => cancelAnimationFrame(frame);
    }
    let raf = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const next = origin + (target - origin) * eased;
      from.current = next;
      setValue(next);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, duration]);
  return Math.round(value);
}

/** Adds `is-drawn` to the returned ref's element once it is visible (charts, bars). */
export function useDrawn<T extends HTMLElement>(threshold = 0.35) {
  const { ref, inView } = useInView<T>(threshold);
  return { ref, className: inView ? 'is-drawn' : '' };
}
