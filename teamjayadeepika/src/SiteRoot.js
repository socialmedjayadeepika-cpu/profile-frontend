import { lazy, Suspense, useEffect, useState } from 'react';
import App from './App';

const Portal = lazy(() => import('./portal/Portal'));

function currentRoute() {
  const hash = window.location.hash;
  if (hash === '#portal') return { portal: true };
  if (hash.startsWith('#activate=')) return { portal: true, activationToken: hash.slice('#activate='.length) };
  return { portal: false };
}

export default function SiteRoot() {
  const [route, setRoute] = useState(currentRoute);
  useEffect(() => {
    const navigate = () => setRoute(currentRoute());
    window.addEventListener('hashchange', navigate);
    return () => window.removeEventListener('hashchange', navigate);
  }, []);

  if (!route.portal) return <App />;
  return (
    <Suspense fallback={<main aria-live="polite" style={{ padding: 24 }}>Opening your workspace…</main>}>
      <Portal activationToken={route.activationToken} />
    </Suspense>
  );
}
