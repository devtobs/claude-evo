import { Car, ChevronDown } from 'lucide-react';
import type { Car as CarData } from '../data/mock';

const BODY = 'M80 8C118 8 138 30 140 70L144 130V230L140 270C136 300 112 312 80 312C48 312 24 300 20 270L16 230V130L20 70C22 30 42 8 80 8Z';
const TOP = 8;
const H = 304;

export function VehicleFill({ car, onSwitch }: { car: CarData; onSwitch?: () => void }) {
  const fillY = TOP + H * (1 - car.battery / 100);
  const limitY = TOP + H * (1 - car.limit / 100);

  return (
    <section className="card flex h-full flex-col" aria-label={`${car.name} charge state`}>
      <header className="flex flex-wrap items-center gap-3">
        <span className="icon-badge"><Car size={20} /></span>
        <h2 className="card-title">EV Cars</h2>
        <button className="pill ml-auto" onClick={onSwitch} aria-label="Switch car">{car.name}<ChevronDown size={16} /></button>
      </header>
      <div className="relative mx-auto my-5 w-[210px] flex-1" style={{ minHeight: 330 }}>
        <svg
          viewBox="0 0 160 320"
          className="h-full w-full"
          style={{ filter: 'drop-shadow(0 0 26px var(--brand-glow))' }}
          role="img"
          aria-label={`Charging Level ${car.battery} percent, Charging range ${car.reserveKm} kilometres`}
        >
          <defs>
            <clipPath id="evo-car"><path d={BODY} /></clipPath>
            <linearGradient id="evo-fill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--brand)" />
              <stop offset="1" stopColor="var(--info)" />
            </linearGradient>
          </defs>
          {[[2, 60], [146, 60], [2, 226], [146, 226]].map(([x, y]) => (
            <rect key={`${x}-${y}`} x={x} y={y} width="12" height="46" rx="4" fill="var(--inner)" stroke="var(--text-3)" />
          ))}
          <path d={BODY} style={{ fill: 'var(--inner)' }} stroke="var(--text-3)" strokeWidth="1.5" />
          <g clipPath="url(#evo-car)">
            <rect x="0" y={fillY} width="160" height={328 - fillY} fill="url(#evo-fill)" opacity=".95" />
            <rect x="0" y={fillY - 1.5} width="160" height="3" fill="var(--brand)" opacity=".9" />
          </g>
          <path d="M44 96C56 84 104 84 116 96L122 128H38Z" fill="var(--ghost)" stroke="var(--text-3)" />
          <rect x="40" y="128" width="80" height="96" rx="14" fill="var(--ghost)" stroke="var(--text-3)" />
          <path d="M40 232H120L112 258C100 266 60 266 48 258Z" fill="var(--ghost)" stroke="var(--text-3)" />
          <line x1="0" x2="160" y1={limitY} y2={limitY} strokeDasharray="4 4" strokeWidth="1.5" style={{ stroke: 'var(--text-2)' }} />
        </svg>
        <div className="pointer-events-none absolute inset-x-0 text-center" style={{ top: '48%' }}>
          <span className="num text-[56px] font-bold leading-none" style={{ color: 'var(--text)', textShadow: '0 2px 18px rgba(0,0,0,.45)' }}>
            {car.battery}<span className="text-2xl">%</span>
          </span>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div><div className="stat"><b>{car.battery}</b><small>%</small></div><p className="stat-label">Charging Level</p></div>
        <div className="border-l border-line pl-4"><div className="stat"><b>{car.reserveKm}</b><small>km</small></div><p className="stat-label">Charging range</p></div>
        <div className="border-l border-line pl-4"><div className="stat"><b>{car.capacityKwh}</b><small>kWh</small></div><p className="stat-label">Capacity</p></div>
      </div>
      <button className="pill mt-4 w-full justify-between"><span>Charge Limit: {car.limit}%</span><ChevronDown size={16} /></button>
    </section>
  );
}
