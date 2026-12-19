import { useState } from 'react';
import { CreditCard, Zap } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader } from '../components/Card';

export default function Subscription() {
  const [plan, setPlan] = useState('Pay in advance');

  return (
    <>
      <PageHeader title="Subscription plan" />
      <AsyncCard className="mb-5">
        <CardHeader icon={<Zap size={20} />} title="Current plan" right={<span className="badge badge-ok">{plan}</span>} />
        <p className="mt-4 text-sm text-t2">Manage your charging plan and payment preferences.</p>
      </AsyncCard>
      <div className="grid gap-5 md:grid-cols-2">
        <AsyncCard>
          <CardHeader icon={<CreditCard size={20} />} title="Pay in advance" />
          <p className="mt-4 text-sm text-t2">Pay for each charging session before you arrive.</p>
          <p className="num mt-6 text-3xl font-bold">₦ —</p>
          <button className={`btn mt-6 w-full ${plan === 'Pay in advance' ? 'btn-outline' : 'btn-primary'}`} onClick={() => setPlan('Pay in advance')}>Pay in advance</button>
        </AsyncCard>
        <AsyncCard>
          <CardHeader icon={<Zap size={20} />} title="Subscription" />
          <p className="mt-4 text-sm text-t2">Subscribe to save on every charge.</p>
          <p className="num mt-6 text-3xl font-bold">₦ —</p>
          <button className={`btn mt-6 w-full ${plan === 'Subscription' ? 'btn-outline' : 'btn-primary'}`} onClick={() => setPlan('Subscription')}>Subscribe</button>
        </AsyncCard>
      </div>
    </>
  );
}
