/**
 * Mode prévisualisation autonome : intercepte les appels `/api/*` localement
 * sans aucun backend, sans clé API et sans appel réseau réel.
 * Ce fichier est à retirer lors de l’intégration dans le véritable ReClient AI.
 */
const nativeFetch = window.fetch.bind(window);

function json(body: unknown, status = 200): Promise<Response> {
  return Promise.resolve(
    new Response(JSON.stringify(body), {
      status,
      headers: { 'Content-Type': 'application/json' },
    }),
  );
}

const patchedFetch: typeof window.fetch = async (input: RequestInfo | URL, init?: RequestInit): Promise<Response> => {
  try {
    const raw = typeof input === 'string' ? input : input instanceof URL ? input.href : input.url;
    const url = new URL(raw, window.location.href);
    if (url.pathname.startsWith('/api/')) {
      let body: Record<string, unknown> = {};
      if (typeof init?.body === 'string') {
        try {
          body = JSON.parse(init.body) as Record<string, unknown>;
        } catch {
          body = {};
        }
      }

      if (url.pathname === '/api/v2/legal/verify') {
        const query = String(body.query ?? '').replace(/\s+/g, '');
        const valid = /^\d{14}$/.test(query);
        if (!valid) return json({ found: false, error: 'SIRET invalide (14 chiffres requis).' }, 200);
        return json({
          found: true,
          siret: query,
          siren: query.slice(0, 9),
          name: 'Atelier Léon (démonstration)',
          legalName: 'ATELIER LEON SAS (SIMULATION)',
          address: '12 rue de la Démonstration, 75011 Paris',
          active: true,
          etatAdministratif: 'A',
          naf: '96.02A',
          error: null,
        });
      }

      if (url.pathname === '/api/auth/register') {
        return json({ ok: true, decision: 'approved', reasons: [] });
      }

      if (url.pathname === '/api/auth/otp') {
        return json({ ok: true, demo: true });
      }

      if (url.pathname === '/api/v2/billing') {
        return json({ ok: true, demo: true });
      }

      return json({ ok: true, demo: true });
    }
  } catch {
    /* passe-plat */
  }
  return nativeFetch(input, init);
};

try {
  const descriptor = Object.getOwnPropertyDescriptor(window, 'fetch');
  if (!descriptor || descriptor.configurable) {
    Object.defineProperty(window, 'fetch', {
      value: patchedFetch,
      writable: true,
      configurable: true,
      enumerable: descriptor?.enumerable ?? true,
    });
  } else if (descriptor.writable) {
    window.fetch = patchedFetch;
  }
} catch {
  // Ignore if the host environment locks window.fetch as non-configurable read-only
}
