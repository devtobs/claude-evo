import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, CornerUpRight, Mic, Navigation as NavigationIcon, Search } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { VehicleFill } from '../components/VehicleFill';
import { StationMapPreview } from '../components/StationMapPreview';
import { StationRow } from '../components/StationRow';
import { AsyncCard, EmptyState } from '../components/Card';
import { useVoiceSearch } from '../hooks/useVoiceSearch';
import { cars, stationItems } from '../data/mock';

const FILTERS = ['Charger type', 'Charging speed', 'Availability', 'Pricing', 'Distance'];

export default function Stations() {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [open, setOpen] = useState(false);
  const [carIndex, setCarIndex] = useState(0);
  const [filters, setFilters] = useState<Record<string, boolean>>({});
  const voice = useVoiceSearch((transcript) => { setQuery(transcript); setOpen(true); });

  useEffect(() => {
    const value = searchParams.get('q');
    if (value) setQuery(value);
  }, [searchParams]);

  const normalized = query.trim().toLowerCase();
  const matches = normalized ? stationItems.filter((station) => `${station.name} ${station.address}`.toLowerCase().includes(normalized)) : [];
  const visibleStations = stationItems
    .filter((station) => !normalized || `${station.name} ${station.address}`.toLowerCase().includes(normalized))
    .filter((station) => !filters.Availability || station.ports > 0)
    .sort((a, b) => {
      if (filters.Distance) return a.distanceKm - b.distanceKm;
      if (filters.Pricing) return a.perKwh - b.perKwh;
      if (filters['Charging speed']) return Number(Boolean(b.chips.find((chip) => chip.label === 'DC Fast'))) - Number(Boolean(a.chips.find((chip) => chip.label === 'DC Fast')));
      return 0;
    });

  return (
    <>
      <PageHeader title="Stations" />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="order-2 xl:order-1 xl:col-span-5">
          <VehicleFill car={cars[carIndex]} onSwitch={() => setCarIndex((current) => (current + 1) % cars.length)} />
        </div>
        <AsyncCard className="order-1 xl:order-2 xl:col-span-7">
          <header className="flex items-center gap-3"><span className="icon-badge"><NavigationIcon size={20} /></span><h2 className="card-title">Navigation</h2></header>
          <div className="relative mt-5">
            <div className="search-pill">
              <Search size={18} />
              <input
                value={query}
                onChange={(event) => { setQuery(event.target.value); setOpen(true); }}
                onFocus={() => setOpen(true)}
                placeholder="Nearby charging station"
                aria-label="Nearby charging station"
                role="combobox"
                aria-expanded={open && matches.length > 0}
              />
              <button type="button" aria-label={voice.listening ? 'Listening for voice search' : 'Voice search'} onClick={voice.start} className="text-[var(--brand-text)]"><Mic size={18} /></button>
            </div>
            <span className="sr-only" role="status" aria-live="polite">{voice.message}</span>
            {open && matches.length > 0 && (
              <ul className="glass absolute inset-x-0 top-[52px] z-10 overflow-hidden rounded-2xl border border-line" role="listbox">
                {matches.map((station) => (
                  <li key={station.id}>
                    <button
                      role="option"
                      aria-selected="false"
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left hover:bg-[var(--ghost)]"
                      onClick={() => { setQuery(station.name); setOpen(false); }}
                    >
                      <span>{station.name}<span className="block text-xs text-t2">{station.address}</span></span>
                      <span className="num whitespace-nowrap text-xs text-t2">{station.distanceKm} km away</span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {FILTERS.map((filter) => (
              <button
                key={filter}
                className="chip"
                data-on={!!filters[filter]}
                aria-pressed={!!filters[filter]}
                onClick={() => setFilters((current) => ({ ...current, [filter]: !current[filter] }))}
              >
                {filter}<ChevronDown size={14} />
              </button>
            ))}
          </div>
          <div className="turn-card mt-4">
            <CornerUpRight size={30} />
            <div><p className="num text-xl font-bold">650 m</p><p className="text-sm">Turn right onto Adeola Odeku Street</p></div>
          </div>
          <div className="mt-4"><StationMapPreview height={340} controls /></div>
          <ul className="mt-4 flex flex-col gap-3">
            {visibleStations.length ? visibleStations.map((station) => <StationRow key={station.id} s={station} />) : (
              <li><EmptyState>No charging stations match your search.</EmptyState></li>
            )}
          </ul>
        </AsyncCard>
      </div>
    </>
  );
}
