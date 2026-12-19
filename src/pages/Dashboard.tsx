import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BarChart3, Car, Fuel, MapPin, Plus, Route, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { StationRow } from '../components/StationRow';
import { StationMapPreview } from '../components/StationMapPreview';
import { ChargeBars } from '../components/ChargeBars';
import { CapsuleRow } from '../components/CapsuleRow';
import { AsyncCard, CardHeader, EmptyState } from '../components/Card';
import { PeriodSelect } from '../components/PeriodSelect';
import { useApp } from '../components/AppContext';
import { cars, month, naira, savings, stationItems, stats, user, week } from '../data/mock';

function EvCars() {
  const [index, setIndex] = useState(0);
  const car = cars[index];
  return (
    <AsyncCard>
      <CardHeader
        icon={<Car size={20} />}
        title="EV cars"
        right={(
          <div className="tabs" role="tablist" aria-label="EV cars">
            {cars.map((item, itemIndex) => (
              <button key={item.id} role="tab" aria-selected={itemIndex === index} className="tab" onClick={() => setIndex(itemIndex)}>{item.short}</button>
            ))}
            <button className="tab" aria-label="Add car" onClick={() => setIndex((current) => (current + 1) % cars.length)}><Plus size={16} /></button>
          </div>
        )}
      />
      <div className="mt-5 grid grid-cols-3 gap-4">
        <div><p className="stat-label !mt-0">Time</p><div className="stat"><b>{car.time}</b><small>h</small></div></div>
        <div><p className="stat-label !mt-0">Battery</p><div className="stat"><b style={{ color: car.battery < 20 ? 'var(--bad-t)' : 'var(--brand-text)' }}>{car.battery}</b><small>%</small></div></div>
        <div><p className="stat-label !mt-0">Power reserve</p><div className="stat"><b>{car.reserveKm}</b><small>km</small></div></div>
      </div>
      <div className="mt-5 flex items-center gap-4">
        <div className="relative h-14 flex-1 overflow-hidden rounded-2xl" style={{ background: 'var(--inner)' }}>
          <div
            className="absolute inset-y-0 left-0 flex items-center gap-2 rounded-2xl px-4 font-semibold"
            style={{ width: `${car.battery}%`, minWidth: 128, color: 'var(--on-brand)', background: 'var(--gradient-brand)' }}
          >
            <Zap size={16} />Charging
          </div>
        </div>
        <div className="text-right"><div className="stat justify-end"><b>{car.remaining}</b><small>h</small></div><p className="stat-label">Remaining</p></div>
      </div>
    </AsyncCard>
  );
}

function FuelSavings() {
  const [period, setPeriod] = useState('Year');
  const filled = Math.max(1, Math.round((savings.spent / savings.fuelEqual) * 22));
  return (
    <AsyncCard>
      <CardHeader icon={<Fuel size={20} />} title="Fuel Savings" right={<PeriodSelect label="Fuel Savings period" value={period} onChange={setPeriod} options={['Week', 'Month', 'Year']} />} />
      <div className="mt-5 grid grid-cols-2 gap-4">
        <div><p className="stat-label !mt-0">Saved money</p><div className="stat"><b className="text-xl sm:text-2xl">{naira(savings.saved)}</b></div></div>
        <div><p className="stat-label !mt-0">CO₂ saved</p><div className="stat"><b>{savings.co2}</b><small>kg</small></div></div>
      </div>
      <div className="mt-5 flex flex-col gap-4">
        <div>
          <div className="mb-2 flex justify-between text-sm"><span className="text-t2">Total spent</span><b className="num">{naira(savings.spent)}</b></div>
          <CapsuleRow filled={filled} tone="brand" label={`Total spent ${naira(savings.spent)}`} />
        </div>
        <div>
          <div className="mb-2 flex justify-between text-sm"><span className="text-t2">Fuel equal</span><b className="num">{naira(savings.fuelEqual)}</b></div>
          <CapsuleRow filled={22} tone="grey" label={`Fuel equal ${naira(savings.fuelEqual)}`} />
        </div>
      </div>
    </AsyncCard>
  );
}

function QuickTrip() {
  const navigate = useNavigate();
  const [carIndex, setCarIndex] = useState(0);
  const [destination, setDestination] = useState('Home');
  const car = cars[carIndex];
  return (
    <AsyncCard>
      <CardHeader icon={<Route size={20} />} title="Quick Trip Planner" />
      <div className="mt-5 grid grid-cols-[1fr_auto] items-start gap-4">
        <div className="flex flex-col gap-2.5">
          <div className="pill w-full justify-between">
            <select aria-label="Car" value={carIndex} onChange={(event) => setCarIndex(Number(event.target.value))} className="w-full appearance-none bg-transparent outline-none">
              {cars.map((item, index) => <option key={item.id} value={index}>{item.name}</option>)}
            </select>
          </div>
          <div className="search-pill"><span className="h-2.5 w-2.5 rounded-full" style={{ background: 'var(--brand)' }} /><span className="text-sm">Your Location</span></div>
          <div className="search-pill"><MapPin size={16} /><input value={destination} onChange={(event) => setDestination(event.target.value)} aria-label="Destination" /></div>
        </div>
        <div className="text-right"><p className="stat-label !mt-0">Total Range</p><div className="stat justify-end"><b>{car.reserveKm}</b><small>km</small></div></div>
      </div>
      <p className="mt-4 text-sm font-medium text-brand">You're all set. Drive safely!</p>
      <button className="btn btn-primary mt-3 w-full" onClick={() => navigate('/stations')}>Get Directions</button>
    </AsyncCard>
  );
}

function ChargeStatistics() {
  const [period, setPeriod] = useState('Month');
  const data = period === 'Week' ? week : period === 'Today' ? week.slice(-1) : month;
  const kwh = data.reduce((sum, day) => sum + day.evo + day.work + day.home + day.other, 0);
  const totals = [
    ['Total spent', naira(stats.totalSpent)],
    ['Total charged', `${period === 'Month' ? stats.totalCharged : kwh} kWh`],
    ['Total time', stats.totalTime],
    ['Visited stations', String(stats.visited)],
    ['Parking time', stats.parking],
    ['Cycle Count', String(stats.cycles)],
  ];
  return (
    <AsyncCard>
      <CardHeader icon={<BarChart3 size={20} />} title="Charge statistics" right={<PeriodSelect label="Charge statistics period" value={period} onChange={setPeriod} options={['Month', 'Week', 'Today']} />} />
      <div className="my-5 grid grid-cols-2 gap-x-6 gap-y-4 sm:grid-cols-3 xl:grid-cols-6">
        {totals.map(([label, value]) => <div key={label}><p className="stat-label !mt-0">{label}</p><p className="num mt-1 text-xl font-semibold">{value}</p></div>)}
      </div>
      <ChargeBars data={data} />
    </AsyncCard>
  );
}

function StationsList() {
  const [tab, setTab] = useState<'ai' | 'fav' | 'all'>('ai');
  const { saved } = useApp();
  const rows = stationItems.filter((station) => tab === 'ai' ? station.ai : tab === 'fav' ? saved[station.id] : true).slice(0, 3);
  const tabs = [['ai', 'AI Recommended'], ['fav', 'Favorite'], ['all', 'All']] as const;
  return (
    <AsyncCard>
      <header className="flex flex-wrap items-start gap-3">
        <div><h2 className="card-title">Stations list</h2><p className="mt-1 text-xs text-t2">Nearby charging stations</p></div>
        <div className="tabs ml-auto" role="tablist" aria-label="Station list filter">
          {tabs.map(([key, label]) => <button key={key} role="tab" aria-selected={tab === key} className="tab" onClick={() => setTab(key)}>{label}</button>)}
        </div>
      </header>
      <div className="mt-4"><StationMapPreview /></div>
      <ul className="mt-4 flex flex-col gap-3">
        {rows.length ? rows.map((station) => <StationRow key={station.id} s={station} />) : (
          <li><EmptyState>No saved stations yet. Tap the heart on a station to save it.</EmptyState></li>
        )}
      </ul>
    </AsyncCard>
  );
}

export default function Dashboard() {
  return (
    <>
      <PageHeader title={`Welcome back, ${user.name}`} emergency />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="flex flex-col gap-5 xl:col-span-4"><EvCars /><FuelSavings /><QuickTrip /></div>
        <div className="flex flex-col gap-5 xl:col-span-8"><ChargeStatistics /><StationsList /></div>
      </div>
    </>
  );
}
