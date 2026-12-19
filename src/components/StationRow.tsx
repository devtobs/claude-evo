import { Heart, MapPin, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { naira, type StationItem } from '../data/mock';
import { useApp } from './AppContext';

export function StationRow({ s, onOpen }: { s: StationItem; onOpen?: () => void }) {
  const navigate = useNavigate();
  const { saved, toggleSaved } = useApp();
  const isSaved = !!saved[s.id];
  const open = () => onOpen ? onOpen() : navigate(`/stations/${s.id}`);

  return (
    <li className="st-row">
      <button className="tile" onClick={open} aria-label={`${s.name} details, rated ${s.rating}`}>
        <span className="rating">★ {s.rating}</span><Zap size={26} />
      </button>
      <button className="min-w-0 text-left" onClick={open} aria-label={`Open ${s.name}`}>
        <p className="truncate font-semibold">{s.name}</p>
        <p className="truncate text-xs text-t2">{s.address}</p>
        <p className="mt-1.5 flex flex-wrap items-center gap-3">
          <span className="dist"><MapPin size={12} />{s.distanceKm} km away</span>
          <span className="num text-xs text-t2">{naira(s.perKwh)} / kWh</span>
        </p>
      </button>
      <div className="st-row-actions flex items-center gap-3">
        <div className="text-right">
          <p className="ports num" data-none={s.ports === 0}><i />{s.ports} {s.ports === 1 ? 'port' : 'ports'}</p>
          <p className="num mt-1 text-xs text-t2">{s.etaMin} min</p>
        </div>
        <button
          className="icon-btn !h-11 !w-11"
          aria-pressed={isSaved}
          aria-label={isSaved ? 'Remove from Favorite' : 'Save to Favorite'}
          onClick={() => toggleSaved(s.id)}
        >
          <Heart size={18} fill={isSaved ? 'currentColor' : 'none'} />
        </button>
        <button className="btn btn-primary btn-sm" onClick={() => navigate(`/stations/${s.id}/book`)} disabled={s.ports === 0}>Book</button>
      </div>
    </li>
  );
}
