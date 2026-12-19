import { useState } from 'react';
import { Car, CreditCard, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader } from '../components/Card';
import { cars as initialCars, initialPaymentMethods, type PaymentMethod } from '../data/mock';

export default function Account() {
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(initialPaymentMethods);
  const [carCount, setCarCount] = useState(initialCars.length);

  const addPaymentMethod = () => {
    setPaymentMethods((current) => [...current, { id: `pm${current.length + 1}`, label: 'Card', detail: '•••• 1234', default: false }]);
  };
  const removePaymentMethod = (id: string) => {
    setPaymentMethods((current) => current.filter((method) => method.id !== id));
  };
  const setDefault = (id: string) => {
    setPaymentMethods((current) => current.map((method) => ({ ...method, default: method.id === id })));
  };

  return (
    <>
      <PageHeader title="Account" />
      <div className="grid gap-5 xl:grid-cols-2">
        <AsyncCard>
          <CardHeader icon={<Car size={20} />} title="My Cars" right={<button className="icon-btn" aria-label="Add car" onClick={() => setCarCount((count) => count + 1)}><Plus size={20} /></button>} />
          <ul className="mt-5 flex flex-col gap-3">
            {initialCars.slice(0, carCount).map((car) => (
              <li key={car.id} className="flex items-center gap-4 rounded-2xl border border-line bg-inner p-4">
                <span className="icon-badge"><Car size={20} /></span>
                <div className="min-w-0 flex-1"><p className="font-semibold">{car.name}</p><p className="mt-1 text-sm text-t2">{car.connector}</p></div>
                <div className="text-right text-sm"><p>Battery <b className="num" style={{ color: car.battery < 20 ? 'var(--bad-t)' : 'var(--brand-text)' }}>{car.battery}%</b></p><p className="mt-1 text-t2">Range <b className="num text-t1">{car.reserveKm} km</b></p></div>
              </li>
            ))}
            {carCount > initialCars.length && <li className="rounded-2xl border border-dashed border-line p-4 text-sm text-t2">BYD Dolphin · Battery 80% · Range 300 km</li>}
          </ul>
        </AsyncCard>

        <AsyncCard>
          <CardHeader icon={<CreditCard size={20} />} title="Payment methods" right={<button className="btn btn-outline btn-sm" onClick={addPaymentMethod}><Plus size={16} />Add</button>} />
          <ul className="mt-5 flex flex-col gap-3">
            {paymentMethods.map((method) => (
              <li key={method.id} className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-inner p-4">
                <span className="icon-badge"><CreditCard size={20} /></span>
                <div className="min-w-0 flex-1"><p className="font-semibold">{method.label}</p><p className="num mt-1 text-sm text-t2">{method.detail}</p></div>
                {method.default ? <span className="badge badge-ok">Default</span> : <button className="btn btn-ghost btn-sm" onClick={() => setDefault(method.id)}>Set default</button>}
                <button className="icon-btn" aria-label={`Remove ${method.label}`} onClick={() => removePaymentMethod(method.id)}><Trash2 size={18} /></button>
              </li>
            ))}
          </ul>
          <Link to="/subscription" className="btn btn-outline mt-5 w-full">Subscription plan</Link>
        </AsyncCard>
      </div>
    </>
  );
}
