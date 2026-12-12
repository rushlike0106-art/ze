'use client';
import Link from 'next/link';
import { Logo } from '@/bolt/components/Navbar';
import { useRouter } from '@/bolt/lib/router';

const PRODUCT_LINKS = [
  { label: 'Fonctionnalités', href: '/#fonctionnalites' },
  { label: 'Fonctionnement', href: '/#fonctionnement' },
  { label: 'Tarifs', href: '/#tarifs' },
  { label: 'Démonstration', href: '/demo' },
];

const SUPPORT_LINKS = [
  { label: 'Contact', href: '/#contact' },
  { label: 'FAQ', href: '/#faq' },
  { label: 'Aide', href: '/aide' },
  { label: 'Connexion', href: '/connexion' },
];

const LEGAL_LINKS = [
  { label: 'Mentions légales', href: '/mentions-legales' },
  { label: 'Confidentialité', href: '/confidentialite' },
  { label: 'CGU', href: '/cgu' },
  { label: 'CGV', href: '/cgv' },
  { label: 'Cookies', href: '/cookies' },
  { label: 'Sous-traitance', href: '/sous-traitance' },
];

function Column({ title, links }: { title: string; links: { label: string; href: string }[] }) {
  return (
    <div>
      <p className="text-[12px] font-medium text-[#585F6B]">{title}</p>
      <ul className="mt-4 space-y-1">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="inline-flex min-h-[40px] items-center text-[13.5px] text-[#2D323B] transition-colors hover:text-[#0C0D10]"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { navigate } = useRouter();
  return (
    <footer className="border-t border-[#0C0D10]/[0.06] bg-[#F3F5F9]">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-14">
        <div className="flex flex-col justify-between gap-12 lg:flex-row">
          <div className="max-w-xs">
            <Logo onClick={() => navigate({ name: 'landing' })} />
            <p className="mt-4 text-[13.5px] leading-relaxed text-[#585F6B]">
              Le logiciel de fidélisation pensé pour les commerces de proximité : coiffeurs, barbiers et indépendants.
            </p>
            <p className="mt-5 text-[12.5px] text-[#585F6B]">
              <a href="mailto:contact@reclientai.fr" className="underline decoration-[#0C0D10]/20 underline-offset-4 transition-colors hover:text-[#0C0D10]">
                contact@reclientai.fr
              </a>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3">
            <Column title="Produit" links={PRODUCT_LINKS} />
            <Column title="Assistance" links={SUPPORT_LINKS} />
            <nav aria-label="Informations légales">
              <Column title="Informations légales" links={LEGAL_LINKS} />
            </nav>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-[#0A0C10]/[0.06] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12.5px] text-[#525966]">
            © {new Date().getFullYear()} ReClient AI · Fidélisation des commerces de proximité · QR code uniquement.
          </p>
          <p className="text-[11.5px] text-[#525966]/85">
            Démonstration : aucun paiement réel, aucun envoi réel, données fictives.
          </p>
        </div>
      </div>
    </footer>
  );
}
