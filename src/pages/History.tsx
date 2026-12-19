import { useState } from 'react';
import { BarChart3, Fuel } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader, EmptyState } from '../components/Card';
import { PeriodSelect } from '../components/PeriodSelect';
import { ChargeBars } from '../components/ChargeBars';
import { CapsuleRow } from '../components/CapsuleRow';
import { chargeHistory, month, naira, savings, week } from '../data/mock';

export default function History() {
  const [period, setPeriod] = useState('Month');
  const data = period === 'Week' ? week : month;
  const filled = Math.max(1, Math.round((savings.spent / savings.fuelEqual) * 22));

  return (
    <>
      <PageHeader title="History" />
      <div className="grid gap-5 xl:grid-cols-12">
        <div className="flex flex-col gap-5 xl:col-span-8">
          <AsyncCard>
            <CardHeader icon={<BarChart3 size={20} />} title="Charge statistics" right={<PeriodSelect label="History period" value={period} onChange={setPeriod} options={['Week', 'Month']} />} />
            <div className="mt-5"><ChargeBars data={data} height={period === 'Week' ? 220 : 190} /></div>
          </AsyncCard>
          <AsyncCard>
            <CardHeader icon={<BarChart3 size={20} />} title="Past charges" />
            <ul className="mt-5 flex flex-col gap-3">
              {chargeHistory.length ? chargeHistory.map((session) => (
                <li key={session.id} className="rounded-2xl border border-line bg-inner p-4">
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div><p className="font-semibold">{session.station}</p><p className="mt-1 text-sm text-t2">{session.date}</p></div>
                    <span className="num text-lg font-semibold">{session.kwh} <small className="text-sm font-normal text-t2">kWh</small></span>
                  </div>
                  <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4 text-sm">
                    <div><p className="text-t2">Energy</p><p className="num mt-1 font-semibold">{naira(session.energy)}</p></div>
                    <div><p className="text-t2">Parking Fee</p><p className="num mt-1 font-semibold">{naira(session.parking)}</p></div>
                    <div><p className="text-t2">Total</p><p className="num mt-1 font-semibold">{naira(session.energy + session.parking)}</p></div>
                  </div>
                </li>
              )) : <li><EmptyState>No history yet.</EmptyState></li>}
            </ul>
          </AsyncCard>
        </div>
        <div className="xl:col-span-4">
          <AsyncCard>
            <CardHeader icon={<Fuel size={20} />} title="Fuel Savings" />
            <div className="mt-5"><p className="stat-label !mt-0">Saved money</p><div className="stat"><b className="text-2xl">{naira(savings.saved)}</b></div></div>
            <div className="mt-5"><p className="stat-label !mt-0">CO₂ saved</p><div className="stat"><b>{savings.co2}</b><small>kg</small></div></div>
            <div className="mt-5">
              <div className="mb-2 flex justify-between text-sm"><span className="text-t2">Total spent</span><b className="num">{naira(savings.spent)}</b></div>
              <CapsuleRow filled={filled} tone="brand" label={`Total spent ${naira(savings.spent)}`} />
            </div>
            <div className="mt-4">
              <div className="mb-2 flex justify-between text-sm"><span className="text-t2">Fuel equal</span><b className="num">{naira(savings.fuelEqual)}</b></div>
              <CapsuleRow filled={22} tone="grey" label={`Fuel equal ${naira(savings.fuelEqual)}`} />
            </div>
          </AsyncCard>
        </div>
      </div>
    </>
  );
}
