import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navigation } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader, EmptyState } from '../components/Card';
import { trips } from '../data/mock';

export default function Trips() {
  const [tab, setTab] = useState<'upcoming' | 'past'>('upcoming');
  const navigate = useNavigate();
  const rows = trips.filter((trip) => tab === 'upcoming' ? trip.status === 'Booked' : trip.status !== 'Booked');

  return (
    <>
      <PageHeader title="My Trips" />
      <AsyncCard>
        <CardHeader
          icon={<Navigation size={20} />}
          title="My Trips"
          right={(
            <div className="tabs" role="tablist" aria-label="Trip filter">
              <button role="tab" aria-selected={tab === 'upcoming'} className="tab" onClick={() => setTab('upcoming')}>Upcoming</button>
              <button role="tab" aria-selected={tab === 'past'} className="tab" onClick={() => setTab('past')}>Past</button>
            </div>
          )}
        />
        <ul className="mt-5 flex flex-col gap-3">
          {rows.length ? rows.map((trip) => (
            <li key={trip.id} className="flex flex-wrap items-center gap-4 rounded-2xl border border-line bg-inner p-4">
              <div className="min-w-0 flex-1">
                <p className="font-semibold">{trip.station}</p>
                <p className="mt-1 text-sm text-t2">{trip.date} · {trip.time}</p>
              </div>
              <span className={`badge ${trip.status === 'Booked' ? 'badge-ok' : trip.status === 'Completed' ? 'badge-neutral' : 'badge-warn'}`}>{trip.status}</span>
              <div className="flex flex-wrap gap-2">
                <button className="btn btn-outline btn-sm" onClick={() => navigate('/stations')}><Navigation size={16} />Get Directions</button>
                <button className="btn btn-ghost btn-sm" onClick={() => navigate('/support')}>Support</button>
              </div>
            </li>
          )) : <li><EmptyState>No trips yet. Book a station and it appears here.</EmptyState></li>}
        </ul>
      </AsyncCard>
    </>
  );
}
