/** Palette et tokens repris du projet réel (tailwind.config.ts de ReClient AI). */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        canvas: '#FFFFFF', surface: '#FFFFFF', surfaceMuted: '#F5F5F5', graphite: '#737373',
        line: '#E5E5E5', 'accent-deep': '#1d3fd8', positive: '#237A4B', negative: '#B42318',
        paper: '#FFFFFF', sand: '#F5F5F5',
        night: { 50: '#FFFFFF', 100: '#FAFAFA', 200: '#F5F5F5', 300: '#E5E5E5', 400: '#A3A3A3', 500: '#737373', 600: '#525252', 700: '#404040', 800: '#262626', 900: '#171717', 950: '#0A0A0A' },
        electric: '#2553eb', success: '#237A4B', danger: '#B42318',
        ink: { DEFAULT: '#181820', 50: '#f7f7f8', 100: '#ededf0', 200: '#d9dae0', 300: '#b7b9c3', 400: '#626873', 500: '#6e7180', 600: '#565967', 700: '#454753', 800: '#2c2d36', 900: '#181820', 950: '#0d0d12' },
        accent: { DEFAULT: '#2553eb', 50: '#eef5ff', 100: '#dbe9fe', 200: '#bfd7fe', 300: '#93bbfd', 400: '#6096fa', 500: '#3b72f6', 600: '#2553eb', 700: '#1d3fd8', 800: '#1e36ae', 900: '#1e3287', 950: '#172154' },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
        display: ['var(--font-title)', 'Inter', 'Georgia', 'serif'],
      },
      borderRadius: { card: '16px', field: '12px', glass: '24px', pill: '999px' },
      boxShadow: {
        card: '0 1px 2px rgba(13,13,18,.04), 0 8px 24px rgba(13,13,18,.05)',
        soft: '0 1px 2px rgba(13,13,18,.04), 0 8px 24px rgba(13,13,18,.05)',
        lift: '0 2px 4px rgba(13,13,18,.04), 0 16px 40px rgba(13,13,18,.08)',
        glass: '0 1px 0 rgba(255,255,255,.55) inset, 0 12px 40px -8px rgba(13,13,18,.14)',
        glow: '0 0 0 1px rgba(37,83,235,.16), 0 8px 32px -4px rgba(37,83,235,.28)',
      },
      animation: {
        'fade-up': 'fade-up .7s cubic-bezier(.22,.61,.36,1) both',
        'fade-in': 'fade-in .6s ease both',
        'scale-in': 'scale-in .45s cubic-bezier(.22,.61,.36,1) both',
        'marquee-slow': 'marquee 38s linear infinite',
        shimmer: 'shimmer 2.6s linear infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
      },
      keyframes: {
        'fade-up': { from: { opacity: '0', transform: 'translateY(18px)' }, to: { opacity: '1', transform: 'translateY(0)' } },
        'fade-in': { from: { opacity: '0' }, to: { opacity: '1' } },
        'scale-in': { from: { opacity: '0', transform: 'scale(.965)' }, to: { opacity: '1', transform: 'scale(1)' } },
        marquee: { from: { transform: 'translateX(0)' }, to: { transform: 'translateX(-50%)' } },
        shimmer: { from: { backgroundPosition: '200% 0' }, to: { backgroundPosition: '-200% 0' } },
        'float-slow': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-10px)' } },
      },
    },
  },
  plugins: [],
};
