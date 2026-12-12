import Link from 'next/link';
import { LockKeyhole } from 'lucide-react';

export function PermissionPanel() {
  return <section className="dk-panel relative overflow-hidden p-10 text-center">
    <LockKeyhole className="mx-auto mb-4 h-6 w-6 text-ink-400 dark:text-ink-300" />
    <h1 className="text-xl font-semibold">Accès limité</h1>
    <p className="dk-muted mt-2">Votre compte ne dispose pas des droits pour cet écran.</p>
    <Link href="/app" className="mt-4 inline-block text-accent-600 dark:text-accent-300">Retour à la vue d’ensemble</Link>
  </section>;
}
