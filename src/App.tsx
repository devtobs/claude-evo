import { Route, Routes } from 'react-router-dom';
import { AppShell } from './components/AppShell';
import Dashboard from './pages/Dashboard';
import Stations from './pages/Stations';
import StationDetails from './pages/StationDetails';
import Book from './pages/Book';
import Trips from './pages/Trips';
import History from './pages/History';
import Account from './pages/Account';
import Subscription from './pages/Subscription';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Support from './pages/Support';

function NotFound() {
  return (
    <div className="card">
      <h1 className="text-2xl font-bold">Page not found</h1>
      <p className="mt-2 text-t2">The page you requested does not exist.</p>
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={<Dashboard />} />
        <Route path="stations" element={<Stations />} />
        <Route path="stations/:id" element={<StationDetails />} />
        <Route path="stations/:id/book" element={<Book />} />
        <Route path="trips" element={<Trips />} />
        <Route path="history" element={<History />} />
        <Route path="account" element={<Account />} />
        <Route path="subscription" element={<Subscription />} />
        <Route path="notifications" element={<Notifications />} />
        <Route path="settings" element={<Settings />} />
        <Route path="support" element={<Support />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
