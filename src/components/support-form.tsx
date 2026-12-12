'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Alert } from '@/components/ui/display';
import { Input, Label, Textarea } from '@/components/ui/form';

/** Formulaire public 5.3 : trois champs, réponse manuelle, aucun envoi simulé. */
export function SupportForm() {
  const [form, setForm] = useState({ email: '', subject: '', message: '' });
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setState('sending');
    setError('');
    try {
      const response = await fetch('/api/support', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = (await response.json()) as { ok?: boolean; error?: string; errors?: Record<string, string> };
      if (!response.ok) throw new Error(data.error ?? (data.errors ? Object.values(data.errors).join(', ') : 'Envoi impossible.'));
      setState('done');
      setForm({ email: '', subject: '', message: '' });
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Erreur.');
      setState('error');
    }
  }

  return (
    <div className="surface-panel p-6 sm:p-7">
      <p className="v5-kicker">Formulaire de support</p>
      <h2 className="mt-3 text-xl font-semibold tracking-[-0.02em] text-anthracite">Envoyer une demande</h2>

      {state === 'done' ? (
        <p className="v5-lede mt-6">
          Votre demande a été enregistrée. Aucun e-mail n’est envoyé automatiquement : le support vous répondra manuellement.
        </p>
      ) : (
        <form onSubmit={submit} className="mt-6 grid gap-5" noValidate>
          <p className="v5-note">Décrivez le problème rencontré. Vous recevrez une réponse manuelle, sans notification simulée.</p>
          {error && <Alert tone="error">{error}</Alert>}
          <div>
            <Label htmlFor="support-email">Votre e-mail</Label>
            <Input id="support-email" type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
          </div>
          <div>
            <Label htmlFor="support-subject">Sujet</Label>
            <Input id="support-subject" required maxLength={120} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
          </div>
          <div>
            <Label htmlFor="support-message">Message</Label>
            <Textarea id="support-message" required minLength={10} maxLength={5000} className="min-h-[180px]" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
          </div>
          <Button type="submit" loading={state === 'sending'} className="min-h-[48px] bg-anthracite text-white hover:bg-anthracite/90">
            Envoyer la demande
          </Button>
        </form>
      )}
    </div>
  );
}
