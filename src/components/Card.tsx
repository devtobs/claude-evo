import { useEffect, useState, type ReactNode } from 'react';

export function CardHeader({ icon, title, right }: { icon: ReactNode; title: string; right?: ReactNode }) {
  return (
    <header className="flex flex-wrap items-center gap-3">
      <span className="icon-badge">{icon}</span>
      <h2 className="card-title">{title}</h2>
      {right && <div className="ml-auto">{right}</div>}
    </header>
  );
}

export function AsyncCard({ children, className = '', fail = false, errorMessage = 'Couldn’t load this content.' }: {
  children: ReactNode;
  className?: string;
  fail?: boolean;
  errorMessage?: string;
}) {
  const [attempt, setAttempt] = useState(0);
  const [shouldFail, setShouldFail] = useState(fail);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    setLoading(true);
    setError(false);
    const timer = window.setTimeout(() => {
      setLoading(false);
      setError(shouldFail);
    }, 600);
    return () => window.clearTimeout(timer);
  }, [attempt, shouldFail]);

  const retry = () => {
    setShouldFail(false);
    setAttempt((value) => value + 1);
  };

  if (loading) {
    return (
      <section className={`card ${className}`} aria-busy="true" aria-label="Loading card">
        <div className="flex items-center gap-3"><div className="skeleton h-11 w-11 rounded-full" /><div className="skeleton h-5 w-32" /></div>
        <div className="mt-6 grid grid-cols-3 gap-4"><div className="skeleton h-16" /><div className="skeleton h-16" /><div className="skeleton h-16" /></div>
        <div className="skeleton mt-6 h-24 w-full" />
      </section>
    );
  }

  if (error) {
    return (
      <section className={`card ${className}`}>
        <div className="error-state" role="alert">
          <p>{errorMessage}</p>
          <button className="btn btn-outline btn-sm mt-3" onClick={retry}>Try again</button>
        </div>
      </section>
    );
  }

  return <section className={`card ${className}`}>{children}</section>;
}

export function EmptyState({ children }: { children: ReactNode }) {
  return <div className="empty-state">{children}</div>;
}

export function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (value: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      className="switch"
      data-on={checked}
      onClick={() => onChange(!checked)}
    />
  );
}
