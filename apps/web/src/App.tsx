import { useEffect, useState } from 'react';
import { HealthResponse } from '@flagforge/shared';

type Health = 'checking' | 'ok' | 'down';

const labels: Record<Health, string> = {
  checking: 'Checking…',
  ok: 'API and database are up',
  down: 'API or database is down',
};

async function fetchHealth(): Promise<Health> {
  try {
    const response = await fetch('/api/v1/healthz');
    if (!response.ok) return 'down';
    const body = HealthResponse.parse(await response.json());
    return body.db;
  } catch {
    return 'down';
  }
}

export function App() {
  const [health, setHealth] = useState<Health>('checking');

  useEffect(() => {
    void fetchHealth().then(setHealth);
  }, []);

  return (
    <main>
      <h1>FlagForge</h1>
      <p role="status">
        <span className={`dot ${health}`} aria-hidden="true" />
        {labels[health]}
      </p>
    </main>
  );
}
