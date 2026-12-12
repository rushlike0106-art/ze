import { useRouter as useNextRouter } from 'next/navigation';

type Route = { name: 'landing' | 'signup' | 'login' | 'merchant' | 'dashboard' | 'report'; plan?: string };
const paths = { landing: '/', signup: '/inscription', login: '/connexion', merchant: '/app', dashboard: '/demo', report: '/demo/rapport' };

export function useRouter() {
  const router = useNextRouter();
  return { navigate(route: Route) {
    const query = (route.name === 'dashboard' || route.name === 'signup') && route.plan
      ? '?offre=' + encodeURIComponent(route.plan)
      : '';
    router.push(paths[route.name] + query);
  } };
}
