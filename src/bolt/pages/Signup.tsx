'use client';
import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ArrowLeft, ArrowRight, Check, Mail, User, Lock, Sparkles, PartyPopper,
  ShieldCheck, Building2, Loader2, ChevronDown,
} from 'lucide-react';
import { Logo } from '@/bolt/components/Navbar';
import { Button } from '@/bolt/components/ui';
import { PLANS, PLAN_QUOTA_LINES, isPlanId, type PlanId } from '@/bolt/lib/plans';
import { useRouter } from '@/bolt/lib/router';

const PLAN_QUOTAS = PLAN_QUOTA_LINES;

function resolvePlanId(raw?: string | null): PlanId {
  return isPlanId(raw) ? raw : 'premium';
}

const STEPS = [
  { n: 1, label: 'Compte' },
  { n: 2, label: 'Vérification e-mail' },
  { n: 3, label: 'Vérification entreprise' },
  { n: 4, label: 'Informations légales' },
  { n: 5, label: 'Abonnement' },
  { n: 6, label: 'Confirmation' },
];

interface LegalInfo {
  found: boolean; siret: string | null; siren: string | null; name: string | null; legalName: string | null;
  address: string | null; active: boolean | null; etatAdministratif: string | null; naf: string | null; error: string | null;
}

const DECLARATION = 'Je certifie être habilité à représenter cette entreprise et à souscrire un abonnement en son nom.';

export default function Signup() {
  const { navigate } = useRouter();
  const searchParams = useSearchParams();
  const requestedPlan = searchParams.get('offre');
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState<PlanId>(() => resolvePlanId(requestedPlan));
  const [planMenuOpen, setPlanMenuOpen] = useState(false);

  /* Étape 1 */
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  /* Étape 2 */
  const [code, setCode] = useState(['', '', '', '', '', '']);
  const [resendIn, setResendIn] = useState(0);
  const [otpError, setOtpError] = useState('');

  /* Étape 3 */
  const [siret, setSiret] = useState('');
  const [legal, setLegal] = useState<LegalInfo | null>(null);
  const [confirmingCompany, setConfirmingCompany] = useState(false);
  const [legalLoading, setLegalLoading] = useState(false);
  const [legalError, setLegalError] = useState('');

  /* Étape 4 */
  const [shopName, setShopName] = useState('');
  const [legalName, setLegalName] = useState('');
  const [legalAddress, setLegalAddress] = useState('');
  const [vatNumber, setVatNumber] = useState('');
  const [representative, setRepresentative] = useState('');
  const [declarationAccepted, setDeclarationAccepted] = useState(false);

  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [decision, setDecision] = useState<'approved' | 'manual_review' | null>(null);
  const [decisionReasons, setDecisionReasons] = useState<string[]>([]);

  const progress = ((step - 1) / (STEPS.length - 1)) * 100;
  const chosenPlan = PLANS.find((p) => p.id === plan) ?? PLANS[2]!;

  useEffect(() => {
    if (requestedPlan === 'essential' || requestedPlan === 'business' || requestedPlan === 'premium') {
      setPlan(requestedPlan);
    }
  }, [requestedPlan]);

  useEffect(() => {
    if (resendIn <= 0) return;
    const t = setTimeout(() => setResendIn((v) => v - 1), 1000);
    return () => clearTimeout(t);
  }, [resendIn]);

  async function postJson(path: string, payload: object): Promise<{ ok: boolean; status: number; data: Record<string, unknown> }> {
    const response = await fetch(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    let data: Record<string, unknown> = {};
    try { data = (await response.json()) as Record<string, unknown>; } catch { data = {}; }
    return { ok: response.ok, status: response.status, data };
  }

  function clearField(name: string) {
    setFieldErrors((previous) => {
      if (!previous[name]) return previous;
      const next = { ...previous };
      delete next[name];
      return next;
    });
  }

  function validateAccount(): Record<string, string> {
    const errors: Record<string, string> = {};
    if (!firstName.trim()) errors.firstName = 'Le prénom est requis.';
    if (!lastName.trim()) errors.lastName = 'Le nom est requis.';
    if (!email.trim()) errors.email = 'L’adresse e-mail est requise.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errors.email = 'Saisissez une adresse e-mail valide (ex. nom@domaine.fr).';
    const digits = phone.replace(/[\s().-]/g, '');
    if (!phone.trim()) errors.phone = 'Le téléphone du commerce est requis.';
    else if (!/^\+?[0-9]{6,15}$/.test(digits)) errors.phone = 'Saisissez un numéro de téléphone valide.';
    if (password.length < 10) errors.password = 'Le mot de passe doit contenir au moins 10 caractères.';
    if (confirmPassword !== password) errors.confirmPassword = 'Les mots de passe ne correspondent pas.';
    return errors;
  }

  // ÉTAPE 1 → envoi OTP
  async function submitAccount(event: FormEvent) {
    event.preventDefault();
    const errors = validateAccount();
    setFieldErrors(errors);
    setError('');
    if (Object.keys(errors).length > 0) return;
    setBusy(true);
    try {
      const res = await postJson('/api/auth/otp', { email: email.trim().toLowerCase() });
      if (!res.ok) throw new Error(String(res.data.error ?? 'Envoi du code impossible.'));
      setCode(Array(6).fill(''));
      setOtpError('');
      setResendIn(60);
      setStep(2);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Service indisponible.');
    } finally { setBusy(false); }
  }

  // ÉTAPE 2 → vérification OTP
  async function submitOtp() {
    if (!/^\d{6}$/.test(code.join('')) || busy) return;
    setBusy(true); setOtpError(''); setError('');
    try {
      const res = await postJson('/api/auth/otp', { email: email.trim().toLowerCase(), code: code.join('') });
      if (!res.ok) { setOtpError(String(res.data.error ?? 'Code incorrect ou expiré.')); return; }
      setStep(3);
    } catch { setOtpError('Service indisponible.'); } finally { setBusy(false); }
  }

  async function resendOtp() {
    if (resendIn > 0 || busy) return;
    setBusy(true); setOtpError('');
    try {
      const res = await postJson('/api/auth/otp', { email: email.trim().toLowerCase() });
      if (!res.ok) { setOtpError(String(res.data.error ?? 'Renvoi impossible.')); return; }
      setResendIn(60);
    } finally { setBusy(false); }
  }

  // ÉTAPE 3 → vérification SIRET via API officielle
  async function verifyCompany() {
    const digits = siret.replace(/\s+/g, '');
    if (!/^\d{14}$/.test(digits)) { setLegalError('Le SIRET doit comporter 14 chiffres.'); return; }
    setLegalLoading(true); setLegalError(''); setLegal(null); setConfirmingCompany(false);
    try {
      const res = await postJson('/api/v2/legal/verify', { query: digits });
      if (!res.ok) throw new Error(String(res.data.error ?? res.data.message ?? 'Vérification indisponible.'));
      const info = res.data as unknown as LegalInfo;
      setLegal(info);
      if (info.found) {
        setLegalName(info.legalName ?? info.name ?? '');
        setLegalAddress(info.address ?? '');
        setShopName((v) => v || (info.name ?? ''));
      }
    } catch (cause) {
      setLegalError(cause instanceof Error ? cause.message : 'API officielle indisponible.');
    } finally { setLegalLoading(false); }
  }

  // ÉTAPE 4 → soumission du dossier (moteur hybride côté serveur)
  async function submitDossier(event: FormEvent) {
    event.preventDefault();
    setError('');
    if (!declarationAccepted) { setError('Vous devez accepter la déclaration du représentant légal.'); return; }
    if (!shopName.trim()) { setError('Le nom commercial est requis.'); return; }
    setBusy(true);
    try {
      const fullName = (firstName.trim() + ' ' + lastName.trim()).trim();
      const res = await postJson('/api/auth/register', {
        fullName, email: email.trim().toLowerCase(), password, confirmPassword,
        companyName: shopName.trim(), siret: siret.replace(/\s+/g, ''),
        sector: 'services', managerName: representative.trim() || fullName,
        professionalEmail: email.trim().toLowerCase(), phone,
        avgBasket: 0, returnFrequencyDays: 15, timezone: 'Europe/Paris', language: 'fr',
      });
      if (!res.ok) {
        const checks = (res.data as { checks?: Array<{ detail: string }> }).checks;
        const message = String(res.data.error ?? 'Dossier refusé.');
        throw new Error(checks?.length ? `${message} ${checks.map((c) => c.detail).join(' ')}` : message);
      }
      const decisionValue = res.data.decision === 'approved' ? 'approved' : 'manual_review';
      setDecision(decisionValue);
      setDecisionReasons(Array.isArray(res.data.reasons) ? (res.data.reasons as string[]) : []);
      if (decisionValue === 'approved') setStep(5); // seulement après vérification
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Inscription impossible.');
    } finally { setBusy(false); }
  }

  async function startCheckout() {
    if (!chosenPlan || busy) return;
    setBusy(true); setError('');
    try {
      const res = await postJson('/api/v2/billing', { action: 'checkout', plan: chosenPlan.id, annual: false });
      const url = (res.data as { url?: string; demo?: boolean }).url;
      if (res.ok && (res.data as { demo?: boolean }).demo) {
        setStep(6);
        return;
      }
      if (!res.ok || !url) throw new Error(String(res.data.error ?? res.data.message ?? 'Paiement indisponible : Stripe n’est pas configuré.'));
      window.location.href = url;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Paiement indisponible.');
    } finally { setBusy(false); }
  }

  const validCode = /^\d{6}$/.test(code.join(''));
  const inputClass = 'au-field pl-10';

  return (
    <div className="rc-public-light au-stage">
      <div aria-hidden className="au-stage__art" />
      <div aria-hidden className="au-stage__veil" />
      <header className="sticky top-0 z-40 px-4 pt-4">
        <div className="lg lg-header mx-auto flex max-w-5xl items-center justify-between rounded-[22px] py-2 pl-5 pr-2">
          <Logo onClick={() => navigate({ name: 'landing' })} />
          <Button variant="ghost" onClick={() => navigate({ name: 'landing' })}>
            <ArrowLeft className="h-4 w-4" /> Retour au site
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-2xl px-4 py-7 pb-20 sm:px-5 sm:py-11">
        {error && <p role="alert" className="au-note au-note--error mb-4">{error}</p>}

        {/* Barre de progression épurée */}
        <div className="mb-6 sm:mb-8" role="group" aria-label={`Étape ${step} sur ${STEPS.length}`}>
          <div className="flex items-center justify-between">
            {STEPS.map((s) => {
              const done = step > s.n;
              const current = step === s.n;
              return (
                <div key={s.n} className="flex flex-col items-center">
                  <span className="au-dot" data-state={done ? 'done' : current ? 'current' : 'todo'} aria-current={current ? 'step' : undefined}>
                    {done ? <Check className="h-4 w-4" /> : s.n}
                  </span>
                  <span className={`mt-2 hidden text-[11px] font-medium sm:block ${current ? 'text-[#0A0C10]' : 'text-[#525966]'}`}>{s.label}</span>
                </div>
              );
            })}
          </div>
          <div className="au-rail mt-4" aria-hidden>
            <div className="au-rail__fill" style={{ width: `${progress}%` }} />
          </div>
        </div>

        {/* Rappel clair de l’abonnement sélectionné (étapes 1 à 4) */}
        {step >= 1 && step <= 4 && (
          <div className="lg lg-frosted mb-5 rounded-[24px] px-4 py-3.5 sm:px-5 sm:py-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#525966]">Offre choisie</span>
                  <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11.5px] font-semibold ${chosenPlan.highlight ? 'bg-[#0C0E14] text-white' : 'bg-[#0A0C10]/[0.07] text-[#0A0C10]'}`}>
                    {chosenPlan.highlight && <Sparkles className="h-3 w-3 text-[#9EB8FF]" aria-hidden />}
                    {chosenPlan.name}
                  </span>
                </div>
                <p className="mt-1 text-[12.5px] font-medium text-[#525966]">
                  {PLAN_QUOTAS[chosenPlan.id]} · Sans engagement
                </p>
              </div>
              <div className="flex items-center gap-3">
                <p className="text-right text-[18px] font-semibold leading-none tracking-[-0.03em] text-[#0A0C10] tabular-nums sm:text-[20px]">
                  {chosenPlan.price} €
                  <span className="mt-0.5 block text-[10.5px] font-normal text-[#525966]">HT / mois</span>
                </p>
                <button
                  type="button"
                  onClick={() => setPlanMenuOpen((v) => !v)}
                  aria-expanded={planMenuOpen}
                  className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full border border-[#0A0C10]/[0.12] bg-white/80 px-3 text-[12px] font-medium text-[#0A0C10] transition-colors hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2451E0]"
                >
                  Changer
                  <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${planMenuOpen ? 'rotate-180' : ''}`} aria-hidden />
                </button>
              </div>
            </div>
            {planMenuOpen && (
              <div role="radiogroup" aria-label="Changer d’offre" className="mt-3.5 grid gap-2 border-t border-[#0A0C10]/[0.07] pt-3.5 sm:grid-cols-3">
                {PLANS.map((p) => {
                  const active = p.id === plan;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => {
                        setPlan(p.id);
                        setPlanMenuOpen(false);
                      }}
                      className={`flex min-h-[48px] cursor-pointer flex-col items-start rounded-2xl border px-3.5 py-2.5 text-left transition-all ${
                        active
                          ? p.highlight
                            ? 'border-[#0C0E14] bg-[#0C0E14] text-white'
                            : 'border-[#0A0C10] bg-[#0A0C10] text-white'
                          : 'border-[#0A0C10]/[0.1] bg-white/75 text-[#0A0C10] hover:border-[#0A0C10]/30 hover:bg-white'
                      }`}
                    >
                      <span className="flex w-full items-center justify-between gap-2 text-[13px] font-semibold">
                        {p.name}
                        <span className={`tabular-nums ${active ? 'text-white/85' : 'text-[#525966]'}`}>{p.price} € HT</span>
                      </span>
                      <span className={`mt-0.5 text-[11px] ${active ? 'text-white/72' : 'text-[#525966]'}`}>
                        {PLAN_QUOTAS[p.id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )}

        <div className="lg au-card overflow-hidden">
          {/* ===== 1. COMPTE ===== */}
          {step === 1 && (
            <form onSubmit={submitAccount} className="au-step p-5 sm:p-10" noValidate>
              <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">Créez votre compte</h1>
              <p className="mt-1.5 text-[14.5px] text-[#525966]">Quelques informations pour ouvrir votre espace commerçant.</p>
              <div className="mt-7 grid gap-4 sm:grid-cols-2">
                {[
                  { name: 'firstName', label: 'Prénom', icon: User, value: firstName, set: setFirstName, placeholder: 'Amine', type: 'text' },
                  { name: 'lastName', label: 'Nom', icon: User, value: lastName, set: setLastName, placeholder: 'Zerah', type: 'text' },
                  { name: 'email', label: 'E-mail professionnel', icon: Mail, value: email, set: setEmail, placeholder: 'amine@atelier-leon.fr', type: 'email', span: true },
                  { name: 'phone', label: 'Téléphone du commerce', icon: null, value: phone, set: setPhone, placeholder: '06 12 34 56 78', type: 'tel', span: true },
                  { name: 'password', label: 'Mot de passe', icon: Lock, value: password, set: setPassword, placeholder: '10 caractères minimum', type: 'password', span: true },
                  { name: 'confirmPassword', label: 'Confirmation du mot de passe', icon: Lock, value: confirmPassword, set: setConfirmPassword, placeholder: 'Répétez le mot de passe', type: 'password', span: true },
                ].map((field) => (
                  <label key={field.name} className={`block ${'span' in field && field.span ? 'sm:col-span-2' : ''}`}>
                    <span className="text-[13px] font-medium text-ink-700">{field.label}</span>
                    <div className="relative mt-1.5">
                      {field.icon ? <field.icon className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" /> : <span className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-[13px] text-ink-400">+33</span>}
                      <input required type={field.type} value={field.value} onChange={(e) => { field.set(e.target.value); clearField(field.name); }} aria-invalid={Boolean(fieldErrors[field.name])} placeholder={field.placeholder} className={inputClass} autoComplete={field.name === 'firstName' ? 'given-name' : field.name === 'lastName' ? 'family-name' : field.name === 'email' ? 'email' : field.name === 'phone' ? 'tel' : field.name === 'password' || field.name === 'confirmPassword' ? 'new-password' : 'off'} />
                    </div>
                    {fieldErrors[field.name] && <p role="alert" className="mt-1 text-[12px] text-rose-600">{fieldErrors[field.name]}</p>}
                  </label>
                ))}
              </div>
              <p className="au-note au-note--info mt-4 !text-[12.5px]">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" />
                Votre adresse e-mail sera vérifiée avant la création du compte. Les SMS sont activés après confirmation du paiement.
              </p>
              <div className="mt-7 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <p className="text-center text-[12px] text-[#525966] sm:text-left">
                  TVA en sus · Sans engagement · Aucun débit à cette étape
                </p>
                <Button type="submit" disabled={busy} variant="dark" size="lg" className="min-h-[48px] shrink-0">Continuer <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </form>
          )}

          {/* ===== 2. OTP ===== */}
          {step === 2 && (
            <div className="au-step p-5 text-center sm:p-10">
              <span className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-accent-50 text-accent-600"><Mail className="h-7 w-7" /></span>
              <h1 className="mt-6 text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">Vérifiez votre adresse e-mail</h1>
              <p className="mx-auto mt-2 max-w-sm text-[14.5px] leading-relaxed text-ink-500">
                Saisissez le code à 6 chiffres envoyé à <span className="font-medium text-ink-800">{email || 'votre adresse'}</span>.
              </p>
              <div className="mx-auto mt-8 flex max-w-xs justify-center gap-2.5" onPaste={(e) => {
                const t = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, 6);
                if (t) { setCode(Array.from({ length: 6 }, (_, index) => t[index] || '')); e.preventDefault(); }
              }}>
                {code.map((c, i) => (
                  <input key={i} value={c} inputMode="numeric" maxLength={1} aria-label={`Chiffre ${i + 1}`}
                    onChange={(e) => {
                      const v = e.target.value.replace(/\D/g, '');
                      const next = [...code]; next[i] = v; setCode(next); setOtpError('');
                      if (v && e.target.nextElementSibling instanceof HTMLInputElement) e.target.nextElementSibling.focus();
                    }}
                    onKeyDown={(e) => {
                      if (e.key === 'Backspace' && !code[i]) {
                        const prev = (e.target as HTMLInputElement).previousElementSibling;
                        if (prev instanceof HTMLInputElement) prev.focus();
                      }
                    }}
                    placeholder=" " autoComplete={i === 0 ? 'one-time-code' : 'off'} className="au-otp" />
                ))}
              </div>
              {otpError && <p role="alert" className="mt-3 text-[13px] text-rose-600">{otpError}</p>}
              <button type="button" onClick={resendOtp} disabled={resendIn > 0 || busy} className="mt-4 text-[13px] text-ink-500 underline disabled:opacity-40">
                {resendIn > 0 ? `Renvoyer le code dans ${resendIn} s` : 'Renvoyer le code'}
              </button>
              <div className="mt-8 flex items-center justify-between">
                <Button variant="ghost" disabled={busy} onClick={() => setStep(1)}><ArrowLeft className="h-4 w-4" /> Retour</Button>
                <Button variant="dark" size="lg" disabled={busy || !validCode} onClick={submitOtp}>Vérifier le code <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {/* ===== 3. SIRET ===== */}
          {step === 3 && (
            <div className="au-step p-5 sm:p-10">
              <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">Vérifiez votre entreprise</h1>
              <p className="mt-2 text-[14.5px] text-[#525966]">Saisissez votre SIRET : nous interrogeons la source officielle française.</p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <div className="relative flex-1">
                  <Building2 className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-300" />
                  <input value={siret} onChange={(e) => { setSiret(e.target.value.replace(/[^\d\s]/g, '')); setLegal(null); setLegalError(''); }} inputMode="numeric" placeholder="14 chiffres" aria-label="SIRET" className="au-field pl-10" />
                </div>
                <Button variant="dark" onClick={verifyCompany} disabled={legalLoading}>
                  {legalLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                  {legalLoading ? 'Vérification…' : 'Vérifier mon entreprise'}
                </Button>
              </div>

              {legalError && <p role="alert" className="au-note au-note--error mt-4">{legalError}</p>}

              {legal && !legal.found && (
                <p role="alert" className="au-note au-note--warn mt-4">
                  Aucune entreprise trouvée pour ce SIRET{legal.error ? ` (${legal.error})` : ''}. Vérifiez le numéro.
                </p>
              )}

              {legal && legal.found && (
                <div className="mt-5 rounded-2xl border border-ink-200 p-5">
                  <p className="text-[12px] font-semibold uppercase tracking-wide text-ink-400">Source officielle : recherche-entreprises.api.gouv.fr</p>
                  <dl className="mt-3 grid gap-2 text-[14px]">
                    <div className="flex justify-between gap-4"><dt className="text-ink-500">Raison sociale</dt><dd className="font-medium text-ink-950">{legal.legalName ?? legal.name ?? 'Non communiqué'}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink-500">SIRET</dt><dd className="font-medium text-ink-950">{legal.siret ?? siret}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink-500">Adresse légale</dt><dd className="max-w-[60%] text-right font-medium text-ink-950">{legal.address ?? 'Non communiquée'}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink-500">Activité (NAF)</dt><dd className="font-medium text-ink-950">{legal.naf ?? 'Non communiquée'}</dd></div>
                    <div className="flex justify-between gap-4"><dt className="text-ink-500">Établissement</dt><dd className={`font-medium ${legal.active === true ? 'text-emerald-600' : legal.active === false ? 'text-rose-600' : 'text-amber-600'}`}>{legal.active === true ? 'Actif' : legal.active === false ? 'Fermé' : 'Statut indéterminé'}</dd></div>
                  </dl>
                  {legal.active === false ? (
                    <p className="mt-4 text-[13px] text-rose-600">Cet établissement est fermé. Contactez l’assistance si le statut vous semble erroné.</p>
                  ) : confirmingCompany ? (
                    <p className="mt-4 flex items-center gap-2 text-[13px] text-emerald-600"><Check className="h-4 w-4" /> Entreprise confirmée.</p>
                  ) : (
                    <Button className="mt-4" variant="outline" onClick={() => setConfirmingCompany(true)}>C’est bien mon entreprise</Button>
                  )}
                </div>
              )}

              <div className="mt-8 flex items-center justify-between">
                <Button variant="ghost" onClick={() => setStep(2)}><ArrowLeft className="h-4 w-4" /> Retour</Button>
                <Button variant="dark" size="lg" disabled={!confirmingCompany} onClick={() => setStep(4)}>Continuer <ArrowRight className="h-4 w-4" /></Button>
              </div>
            </div>
          )}

          {/* ===== 4. INFOS LÉGALES + SOUMISSION ===== */}
          {step === 4 && (
            <form onSubmit={submitDossier} className="au-step p-5 sm:p-10" noValidate>
              <h1 className="text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">Informations légales</h1>
              <p className="mt-2 text-[14.5px] text-[#525966]">Elles sont préremplies depuis la source officielle. Corrigez si nécessaire.</p>
              <div className="mt-6 grid gap-4">
                <label className="block"><span className="text-[13px] font-medium text-ink-700">Nom commercial *</span>
                  <input value={shopName} onChange={(e) => setShopName(e.target.value)} placeholder="Atelier Léon" className="au-field mt-1.5" /></label>
                <label className="block"><span className="text-[13px] font-medium text-ink-700">Raison sociale</span>
                  <input value={legalName} onChange={(e) => setLegalName(e.target.value)} className="au-field mt-1.5" /></label>
                <label className="block"><span className="text-[13px] font-medium text-ink-700">SIRET</span>
                  <input value={siret} readOnly className="au-field mt-1.5" /></label>
                <label className="block"><span className="text-[13px] font-medium text-ink-700">Adresse légale</span>
                  <input value={legalAddress} onChange={(e) => setLegalAddress(e.target.value)} className="au-field mt-1.5" /></label>
                <label className="block"><span className="text-[13px] font-medium text-ink-700">N° de TVA (si applicable)</span>
                  <input value={vatNumber} onChange={(e) => setVatNumber(e.target.value)} placeholder="FR12345678901" className="au-field mt-1.5" /></label>
                <label className="block"><span className="text-[13px] font-medium text-ink-700">Nom et prénom du représentant légal *</span>
                  <input value={representative} onChange={(e) => setRepresentative(e.target.value)} placeholder="Prénom Nom" className="au-field mt-1.5" /></label>
                <label className="flex items-start gap-3 rounded-xl border border-ink-200 p-4 text-[13px] leading-relaxed text-ink-700">
                  <input type="checkbox" checked={declarationAccepted} onChange={(e) => setDeclarationAccepted(e.target.checked)} className="mt-0.5" />
                  <span>{DECLARATION} <span className="block text-[11px] text-ink-400">Version {`2026-12-v1`} · preuve horodatée conservée côté serveur.</span></span>
                </label>
              </div>
              <div className="mt-8 flex items-center justify-between">
                <Button variant="ghost" type="button" onClick={() => setStep(3)}><ArrowLeft className="h-4 w-4" /> Retour</Button>
                <Button type="submit" variant="dark" size="lg" disabled={busy || !declarationAccepted}>
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <ShieldCheck className="h-4 w-4" />}
                  Soumettre mon dossier
                </Button>
              </div>
            </form>
          )}

          {/* ===== 5. ABONNEMENT (après validation seulement) ===== */}
          {step === 5 && (
            <div className="au-step p-5 sm:p-10">
              <p className="au-note au-note--success"><Check className="h-4 w-4 shrink-0" /> Votre entreprise a été vérifiée. Confirmez votre abonnement ci-dessous.</p>
              <h1 className="mt-6 text-[24px] font-semibold tracking-[-0.03em] text-[#0A0C10] sm:text-[26px]">Confirmez votre abonnement</h1>
              <p className="mt-1.5 text-[14.5px] text-[#525966]">Mensuel, sans engagement · TVA en sus. SMS activés après confirmation du paiement.</p>
              <div className="mt-7 space-y-3" role="radiogroup" aria-label="Choisir votre abonnement">
                {PLANS.map((p) => {
                  const active = plan === p.id;
                  return (
                    <button key={p.id} type="button" onClick={() => setPlan(p.id)} className="au-plan flex min-h-[76px] w-full items-center justify-between gap-4 text-left" aria-pressed={active}>
                      <div className="flex items-start gap-3.5">
                        <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${active ? 'border-accent-600 bg-accent-600' : 'border-ink-300'}`}>{active && <Check className="h-3 w-3 text-white" />}</span>
                        <div>
                          <p className="flex flex-wrap items-center gap-2 text-[15px] font-semibold text-[#0A0C10]">
                            {p.name}
                            {p.id === 'premium' && <span className="inline-flex items-center gap-1 rounded-full bg-accent-600 px-2 py-0.5 text-[10px] font-semibold text-white"><Sparkles className="h-2.5 w-2.5" aria-hidden /> Le plus complet</span>}
                          </p>
                          <p className="mt-0.5 text-[13px] text-[#525966]">{p.tagline}</p>
                          <p className="mt-1.5 text-[12px] font-medium text-[#0A0C10]/80">{PLAN_QUOTAS[p.id]}</p>
                        </div>
                      </div>
                      <p className="shrink-0 text-right text-[18px] font-semibold text-[#0A0C10] tabular-nums">{p.price} €<span className="block text-[11px] font-normal text-[#525966]">HT/mois</span></p>
                    </button>
                  );
                })}
              </div>
              <p className="mt-4 text-center text-[12px] text-[#525966]">
                Recharge SMS supplémentaire : 100 SMS pour 7 € · Changement d’offre ou résiliation libre à tout moment.
              </p>
              <div className="mt-7 flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
                <Button variant="ghost" onClick={() => setStep(4)} className="min-h-[48px]"><ArrowLeft className="h-4 w-4" /> Retour</Button>
                <Button variant="dark" size="lg" disabled={!chosenPlan || busy} onClick={startCheckout} className="min-h-[48px]">
                  {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
                  Payer · {chosenPlan.name} ({chosenPlan.price} € HT/mois)
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </div>
            </div>
          )}

          {/* ===== 6. CONFIRMATION ===== */}
          {step === 6 && (
            <div className="au-step p-6 text-center sm:p-12">
              <span className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-500"><PartyPopper className="h-9 w-9" /></span>
              <h1 className="mt-6 text-3xl font-semibold tracking-tight text-ink-950">Bienvenue{firstName ? `, ${firstName}` : ''} !</h1>
              <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#525966]">
                Inscription simulée pour {shopName || 'votre commerce'} avec l’offre {chosenPlan.name} ({chosenPlan.price} € HT/mois). Aucun paiement réel n’a été effectué.
              </p>
              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <Button size="lg" variant="dark" className="min-h-[48px]" onClick={() => navigate({ name: 'dashboard', plan: chosenPlan.id })}>Ouvrir la démonstration <ArrowRight className="h-4 w-4" /></Button>
                <Button variant="ghost" className="min-h-[48px]" onClick={() => navigate({ name: 'landing' })}>Revenir au site</Button>
              </div>
            </div>
          )}
        </div>

        {/* ===== ATTENTE (dossier suspect) ===== */}
        {decision === 'manual_review' && (
          <div className="au-note au-note--warn mt-6 !block rounded-3xl p-6 !text-[14px] leading-relaxed">
            <p className="font-semibold">Votre dossier nécessite une vérification complémentaire.</p>
            <p className="mt-2">Notre équipe examine actuellement les informations de votre entreprise. Vous serez informé par e-mail dès qu’une décision sera prise.</p>
            {decisionReasons.length > 0 && <p className="mt-2 text-[12.5px]">Motif : dossier à confirmer auprès de l’administration.</p>}
            <div className="mt-4 flex flex-wrap gap-3">
              <Button variant="outline" onClick={() => navigate({ name: 'landing' })}>Retour au site</Button>
              <Button variant="ghost" onClick={() => { setDecision(null); setStep(4); }}>Corriger mes informations</Button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

