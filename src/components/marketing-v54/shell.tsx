import type { ReactNode } from 'react';
import Navbar from '@/bolt/components/Navbar';
import Footer from '@/bolt/components/Footer';

export function MarketingV54Shell({ children }: { children: ReactNode }) {
  return (
    <div className="rc-public-light min-h-screen overflow-x-clip bg-[#F3F5F9] text-[#0A0C10]">
      <Navbar />
      <main id="contenu" className="mx-auto max-w-6xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32">
        {children}
      </main>
      <Footer />
    </div>
  );
}
