import { useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Bell, Mic, Search, Settings, Zap } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import { user } from '../data/mock';

export function PageHeader({ title, emergency = false }: { title: string; emergency?: boolean }) {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const voice = useVoiceSearch((transcript) => navigate(`/stations?q=${encodeURIComponent(transcript)}`));

  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (query.trim()) navigate(`/stations?q=${encodeURIComponent(query.trim())}`);
  };

  return (
    <header className="mb-6 flex flex-wrap items-center gap-x-6 gap-y-4">
      <h1 className="text-[28px] font-bold tracking-tight md:text-[34px]">{title}</h1>
      <div className="ml-auto flex flex-wrap items-center gap-3">
        {emergency && (
          <Link to="/stations" className="btn btn-primary btn-emergency hidden sm:inline-flex">
            <Zap size={20} />Find Nearest Available Station Now
          </Link>
        )}
        <form className="search-pill hidden w-[240px] md:flex" onSubmit={submit} role="search">
          <Search size={18} />
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search"
            aria-label="Search stations"
          />
          <button
            type="button"
            aria-label={voice.listening ? 'Listening for voice search' : 'Voice search'}
            className="text-[var(--brand-text)]"
            onClick={voice.start}
          >
            <Mic size={18} />
          </button>
        </form>
        <span className="sr-only" role="status" aria-live="polite">{voice.message}</span>
        <Link to="/notifications" className="icon-btn" aria-label="Notifications">
          <Bell size={20} /><span className="dot" />
        </Link>
        <ThemeToggle />
        <Link to="/settings" className="icon-btn" aria-label="Settings"><Settings size={20} /></Link>
        <Link to="/account" className="avatar" aria-label="Account">{user.initials}</Link>
      </div>
    </header>
  );
}
