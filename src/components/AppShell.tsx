import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Car,
  CreditCard,
  History as HistoryIcon,
  LayoutDashboard,
  MapPin,
  Navigation,
  Plus,
  User,
  X,
  Zap,
} from 'lucide-react';
import { cars, notifications } from '../data/mock';
import { useApp } from './AppContext';

const NAV = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/stations', label: 'Stations', icon: MapPin },
  { to: '/trips', label: 'My Trips', icon: Navigation },
  { to: '/history', label: 'History', icon: HistoryIcon },
  { to: '/account', label: 'Account', icon: User },
  { to: '/subscription', label: 'Subscription plan', icon: CreditCard },
];

const linkClass = ({ isActive }: { isActive: boolean }) => `nav-item${isActive ? ' is-active' : ''}`;

function Sidebar() {
  return (
    <aside className="sidebar glass sticky top-0 hidden h-screen flex-col gap-6 overflow-y-auto p-5 lg:flex">
      <NavLink to="/" className="flex items-center gap-2.5 px-2 pt-1" aria-label="Evo dashboard">
        <Zap size={26} style={{ color: 'var(--brand)' }} />
        <span className="text-2xl font-bold tracking-tight">Evo</span>
      </NavLink>
      <nav className="flex flex-col gap-1" aria-label="Main">
        {NAV.map(({ to, label, icon: Icon }) => (
          <NavLink key={to} to={to} end={to === '/'} className={linkClass}>
            <Icon size={19} />{label}
          </NavLink>
        ))}
      </nav>
      <div>
        <div className="mb-2 flex items-center justify-between px-2">
          <p className="text-sm font-semibold">My Cars</p>
          <NavLink to="/account" className="text-t2" aria-label="Add car"><Plus size={18} /></NavLink>
        </div>
        <ul className="flex flex-col gap-2.5">
          {cars.map((car) => (
            <li key={car.id} className="flex items-center gap-3 rounded-2xl border border-line bg-inner p-3">
              <span className="grid h-11 w-11 place-items-center rounded-xl text-t2" style={{ background: 'var(--ghost)' }}>
                <Car size={22} />
              </span>
              <div className="min-w-0 text-sm">
                <p className="truncate font-semibold">{car.name}</p>
                <p className="text-xs text-t2">
                  Battery <b className="num" style={{ color: car.battery < 20 ? 'var(--bad-t)' : 'var(--brand-text)' }}>{car.battery}%</b>
                  {' · '}Range <b className="num text-t1">{car.reserveKm} km</b>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="card mt-auto !p-4" style={{ background: 'var(--gradient-soft), var(--card-bg)' }}>
        <p className="text-base font-semibold">Subscription plan</p>
        <p className="mt-1 text-sm text-t2">Pay in advance or subscribe to save on every charge.</p>
        <NavLink to="/subscription" className="btn btn-primary btn-sm mt-3">Learn More</NavLink>
      </div>
    </aside>
  );
}

function TabBar() {
  const navigate = useNavigate();
  const tabs = NAV.slice(0, 5);
  return (
    <>
      <button
        className="btn btn-primary fixed bottom-24 right-4 z-30 sm:hidden"
        onClick={() => navigate('/stations')}
        aria-label="Find Nearest Available Station Now"
      >
        <Zap size={18} />Nearest
      </button>
      <nav
        className="glass fixed inset-x-0 bottom-0 z-30 flex justify-around border-t border-line px-1 pb-[max(8px,env(safe-area-inset-bottom))] pt-2 lg:hidden"
        aria-label="Main"
      >
        {tabs.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) => `flex min-h-[48px] flex-1 flex-col items-center gap-1 rounded-2xl py-1 text-[11px] font-medium ${isActive ? 'text-[var(--brand-text)]' : 'text-t2'}`}
          >
            <Icon size={22} />{label}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export function AppShell() {
  const location = useLocation();
  const { emergencyDismissed, dismissEmergency } = useApp();
  const emergency = notifications.find((item) => item.type === 'emergency');

  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[256px_minmax(0,1fr)]">
      <Sidebar />
      <main className="mx-auto w-full min-w-0 max-w-[1440px] px-4 pb-28 pt-6 lg:px-8 lg:pb-10">
        {emergency && !emergencyDismissed && (
          <div className="fade-in mb-5 flex items-center gap-3 rounded-2xl border border-line px-4 py-3 text-sm" style={{ background: 'var(--brand-soft)' }} role="alert">
            <AlertTriangle size={18} className="text-[var(--warn-t)]" />
            <span><b>Emergency alert:</b> {emergency.body}</span>
            <button className="icon-btn ml-auto" onClick={dismissEmergency} aria-label="Close emergency alert"><X size={17} /></button>
          </div>
        )}
        <div key={location.pathname} className="page-enter"><Outlet /></div>
      </main>
      <TabBar />
    </div>
  );
}
