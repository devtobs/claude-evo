import { useNavigate, useParams } from 'react-router-dom';
import { Bell, Heart, MapPin, Navigation, Star, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StationMapPreview } from '../components/StationMapPreview';
import { AsyncCard, CardHeader, EmptyState } from '../components/Card';
import { useApp } from '../components/AppContext';
import { getStation, naira, reviews } from '../data/mock';

export default function StationDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const station = getStation(id);
  const { saved, toggleSaved } = useApp();

  if (!station) {
    return (
      <>
        <PageHeader title="Station details" />
        <div className="card">
          <div className="error-state" role="alert">
            <p>Couldn't load this station. Go back and try again.</p>
            <div className="mt-3 flex gap-3">
              <button className="btn btn-outline btn-sm" onClick={() => navigate(-1)}>Go back</button>
              <button className="btn btn-primary btn-sm" onClick={() => navigate('/stations')}>Try again</button>
            </div>
          </div>
        </div>
      </>
    );
  }

  const isSaved = !!saved[station.id];

  return (
    <>
      <PageHeader title="Station details" />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="flex flex-col gap-5 xl:col-span-7">
          <AsyncCard>
            <div className="flex flex-wrap items-start gap-4">
              <div className="tile !h-16 !w-16"><span className="rating">★ {station.rating}</span><Zap size={30} /></div>
              <div className="min-w-0 flex-1">
                <h2 className="text-2xl font-bold tracking-tight">{station.name}</h2>
                <p className="mt-1 text-sm text-t2">{station.address}</p>
                <p className="mt-2 flex items-center gap-2 text-sm text-brand"><MapPin size={15} />{station.distanceKm} km away · {station.etaMin} min</p>
              </div>
              <button className="icon-btn" aria-pressed={isSaved} aria-label={isSaved ? 'Remove from Favorite' : 'Save to Favorite'} onClick={() => toggleSaved(station.id)}>
                <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
              </button>
            </div>
            <div className="mt-5 flex flex-wrap gap-3">
              {station.ports === 0 ? (
                <>
                  <span className="badge badge-warn">All ports in use</span>
                  <button className="btn btn-primary" onClick={() => navigate('/notifications')}><Bell size={18} />Notify me</button>
                </>
              ) : (
                <button className="btn btn-primary" onClick={() => navigate(`/stations/${station.id}/book`)}>Book</button>
              )}
              <button className="btn btn-outline" onClick={() => navigate('/stations')}><Navigation size={18} />Get Directions</button>
              <button className="btn btn-outline" onClick={() => navigate('/support')}>Support</button>
            </div>
          </AsyncCard>

          <AsyncCard>
            <CardHeader icon={<Zap size={20} />} title="Ports Available" right={<span className="badge badge-ok">updated just now</span>} />
            <div className="mt-5 flex items-end gap-3"><span className="num text-5xl font-bold">{station.ports}</span><span className="pb-2 text-t2">{station.ports === 1 ? 'port' : 'ports'} free</span></div>
            <ul className="mt-5 flex flex-col gap-3">
              {station.chips.map((chip) => (
                <li key={chip.label} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-inner p-4">
                  <span className={`chip ${chip.selected ? 'chip-on' : ''}`}>{chip.label} · {chip.kw} kW</span>
                  <span className="text-sm font-medium">{chip.connector}</span>
                  <span className="text-sm text-t2">{chip.free} of {chip.total} free</span>
                  <span className="num ml-auto text-sm font-semibold">{naira(station.perKwh)} / kWh</span>
                </li>
              ))}
            </ul>
          </AsyncCard>

          <AsyncCard>
            <div className="grid grid-cols-2 gap-6">
              <div><p className="stat-label !mt-0">Parking Fee</p><div className="stat"><b>{naira(station.parkingFee)}</b></div></div>
              <div className="border-l border-line pl-6"><p className="stat-label !mt-0">Per kWh</p><div className="stat"><b>{naira(station.perKwh)}</b></div></div>
            </div>
          </AsyncCard>
        </div>

        <div className="flex flex-col gap-5 xl:col-span-5">
          <AsyncCard>
            <CardHeader icon={<MapPin size={20} />} title="Navigation" />
            <div className="mt-4"><StationMapPreview height={280} /></div>
          </AsyncCard>
          <AsyncCard>
            <CardHeader icon={<Star size={20} />} title="Reviews" right={<span className="num text-xl font-semibold">★ {station.rating}</span>} />
            {reviews.length ? (
              <ul className="mt-5 flex flex-col gap-4">
                {reviews.map((review) => (
                  <li key={review.id} className="rounded-2xl bg-inner p-4">
                    <div className="flex items-center justify-between gap-3"><b>{review.name}</b><span className="text-sm text-[var(--brand-text)]" aria-label={`${review.rating} out of 5 stars`}>{'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}</span></div>
                    <p className="mt-2 text-sm text-t2">{review.text}</p>
                  </li>
                ))}
              </ul>
            ) : <EmptyState>No reviews yet. Be the first to share how it went after you charge.</EmptyState>}
          </AsyncCard>
        </div>
      </div>
    </>
  );
}
