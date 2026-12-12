'use client';
import { useState, type FormEvent } from 'react';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Lock, Mail, ShieldCheck } from 'lucide-react';
import { Logo } from '@/bolt/components/Navbar';
import { Button } from '@/bolt/components/ui';
import { useRouter } from '@/bolt/lib/router';

export default function Login() {
  const { navigate } = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<{ email?: string; password?: string }>({});
  const [signedIn, setSignedIn] = useState(false);

  function validate() {
    const next: { email?: string; password?: string } = {};
    if (!email.trim()) next.email = 'L’adresse e-mail est requise.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) next.email = 'Saisissez une adresse e-mail valide.';
    if (!password) next.password = 'Le mot de passe est requis.';
    else if (password.length < 6) next.password = 'Saisissez votre mot de passe (6 caractères minimum).';
    return next;
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    const errors = validate();
    setFieldErrors(errors);
    setError('');
    if (Object.keys(errors).length > 0) return;
    setBusy(true);
    try {
      const response = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim().toLowerCase(), password }),
      });
      if (!response.ok) throw new Error('Connexion impossible.');
      setSignedIn(true);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Service indisponible.');
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="rc-public-light au-stage">
      <div aria-hidden className="au-stage__art" />
      <div aria-hidden className="au-stage__veil" />
      <header className="sticky top-0 z-40 px-4 pt-4">
        <div className="lg lg-header mx-auto flex max-w-5xl items-center justify-between rounded-[22px] py-2 pl-5 pr-2">
          <Logo onClick={() => navigate({ name: 'landing' })} />
          <Button variant="ghost" onClick={() => navigate({ name: 'landing' })}>
            <ArrowLeft className="h-4 w-4" aria-hidden /> Retour au site
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-md px-4 py-10 pb-20 sm:px-5 sm:py-16">
        <div className="lg au-card overflow-hidden">
          {signedIn ? (
            <div className="au-step p-6 text-center sm:p-10">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600">
                <ShieldCheck className="h-7 w-7" aria-hidden />
              </span>
              <h1 className="mt-6 text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10]">
                Connexion simulée
              </h1>
              <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#525966]">
                En démonstration, aucune session réelle n’est ouverte. Vous pouvez explorer l’espace commerçant fictif ci-dessous.
              </p>
              <div className="mt-7 flex flex-col gap-2.5">
                <Button variant="dark" size="lg" className="min-h-[48px] w-full" onClick={() => navigate({ name: 'dashboard' })}>
                  Ouvrir la démonstration
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Button>
                <Button variant="ghost" className="min-h-[44px] w-full" onClick={() => navigate({ name: 'landing' })}>
                  Revenir à l’accueil
                </Button>
              </div>
            </div>
          ) : (
            <form onSubmit={submit} className="au-step p-6 sm:p-9" noValidate>
              <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">
                Connexion commerçant
              </h1>
              <p className="mt-1.5 text-[14.5px] text-[#525966]">
                Accédez à votre espace ReClient AI.
              </p>

              {error && (
                <p role="alert" className="au-note au-note--error mt-5">
                  {error}
                </p>
              )}

              <div className="mt-7 space-y-4">
                <label className="block">
                  <span className="text-[13px] font-medium text-[#2D323B]">E-mail professionnel</span>
                  <div className="relative mt-1.5">
                    <Mail className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747a86]" aria-hidden />
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setFieldErrors((p) => ({ ...p, email: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.email)}
                      placeholder="nom@votre-salon.fr"
                      className="au-field pl-10"
                    />
                  </div>
                  {fieldErrors.email && <p role="alert" className="mt-1 text-[12px] text-rose-600">{fieldErrors.email}</p>}
                </label>

                <label className="block">
                  <span className="text-[13px] font-medium text-[#2D323B]">Mot de passe</span>
                  <div className="relative mt-1.5">
                    <Lock className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#747a86]" aria-hidden />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
                      value={password}
                      onChange={(e) => {
                        setPassword(e.target.value);
                        setFieldErrors((p) => ({ ...p, password: undefined }));
                      }}
                      aria-invalid={Boolean(fieldErrors.password)}
                      placeholder="Votre mot de passe"
                      className="au-field pl-10 pr-11"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}
                      className="absolute right-2.5 top-1/2 flex h-8 w-8 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-[#525966] transition-colors hover:bg-[#0A0C10]/[0.06] hover:text-[#0A0C10]"
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" aria-hidden /> : <Eye className="h-4 w-4" aria-hidden />}
                    </button>
                  </div>
                  {fieldErrors.password && <p role="alert" className="mt-1 text-[12px] text-rose-600">{fieldErrors.password}</p>}
                </label>
              </div>

              <Button type="submit" disabled={busy} variant="dark" size="lg" className="mt-7 min-h-[48px] w-full">
                {busy ? 'Connexion…' : 'Se connecter'}
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>

              <p className="au-note au-note--info mt-5 !text-[12.5px]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden />
                Mode démonstration local : aucun identifiant réel n’est vérifié ni transmis.
              </p>

              <p className="mt-6 text-center text-[13.5px] text-[#525966]">
                Pas encore de compte ?{' '}
                <button
                  type="button"
                  onClick={() => navigate({ name: 'signup' })}
                  className="cursor-pointer font-semibold text-[#0A0C10] underline decoration-[#0A0C10]/25 underline-offset-4 transition-colors hover:decoration-[#0A0C10]"
                >
                  Créer un compte
                </button>
              </p>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
