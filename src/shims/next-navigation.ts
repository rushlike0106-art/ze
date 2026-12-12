import { useLocation, useNavigate, useSearchParams as useReactRouterSearchParams } from 'react-router-dom';

/**
 * Shim d'export : les composants repris tels quels importent `next/navigation`.
 * Équivalents react-router avec la même surface utilisée par le projet réel.
 */
export function useRouter() {
  const navigate = useNavigate();
  return {
    push: (url: string) => navigate(url),
    replace: (url: string) => navigate(url, { replace: true }),
    back: () => navigate(-1),
    refresh: () => navigate(0),
  };
}

export function usePathname(): string {
  return useLocation().pathname;
}

export function useSearchParams() {
  const [params] = useReactRouterSearchParams();
  return params;
}

export function redirect(url: string): never {
  window.location.href = url;
  throw new Error('redirect');
}
