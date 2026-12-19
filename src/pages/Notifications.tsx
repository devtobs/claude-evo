import { AlertTriangle, Bell, CreditCard, MapPin, Navigation } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader, EmptyState } from '../components/Card';
import { notifications, type EvoNotification } from '../data/mock';

const iconFor = (type: EvoNotification['type']) => {
  if (type === 'emergency') return AlertTriangle;
  if (type === 'availability') return MapPin;
  if (type === 'promotion') return CreditCard;
  return Navigation;
};

export default function Notifications() {
  const groups = (['Today', 'Earlier'] as const).map((group) => ({ group, items: notifications.filter((item) => item.group === group) }));

  return (
    <>
      <PageHeader title="Notifications" />
      <AsyncCard>
        <CardHeader icon={<Bell size={20} />} title="Notifications" />
        {notifications.length ? groups.map(({ group, items }) => items.length > 0 && (
          <section key={group} className="mt-6">
            <h3 className="text-sm font-semibold text-t2">{group}</h3>
            <ul className="mt-3 flex flex-col gap-3">
              {items.map((item) => {
                const Icon = iconFor(item.type);
                return (
                  <li key={item.id} className="flex items-start gap-3 rounded-2xl border border-line bg-inner p-4">
                    <span className="icon-badge"><Icon size={19} /></span>
                    <div className="min-w-0 flex-1"><div className="flex flex-wrap justify-between gap-2"><p className="font-semibold">{item.title}</p><span className="text-xs text-t3">{item.time}</span></div><p className="mt-1 text-sm text-t2">{item.body}</p></div>
                  </li>
                );
              })}
            </ul>
          </section>
        )) : <EmptyState>You're all caught up.</EmptyState>}
      </AsyncCard>
    </>
  );
}
