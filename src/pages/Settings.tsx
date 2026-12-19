import { Accessibility, Bell, Palette } from 'lucide-react';
import { PageHeader } from '../components/PageHeader';
import { AsyncCard, CardHeader, Toggle } from '../components/Card';
import { useApp, type Mode } from '../components/AppContext';
import { useVoiceSearch } from '../hooks/useVoiceSearch';

export default function Settings() {
  const app = useApp();
  const voice = useVoiceSearch(() => undefined);
  const modes: { value: Mode; label: string }[] = [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'auto', label: 'Auto' }];

  return (
    <>
      <PageHeader title="Settings" />
      <div className="grid gap-5 xl:grid-cols-2">
        <AsyncCard>
          <CardHeader icon={<Palette size={20} />} title="Appearance" />
          <div className="mt-5 grid grid-cols-3 gap-2" role="group" aria-label="Appearance">
            {modes.map((mode) => <button key={mode.value} className={`btn ${app.mode === mode.value ? 'btn-primary' : 'btn-ghost'}`} aria-pressed={app.mode === mode.value} onClick={() => app.setMode(mode.value)}>{mode.label}</button>)}
          </div>
        </AsyncCard>
        <AsyncCard>
          <CardHeader icon={<Accessibility size={20} />} title="Accessibility" />
          <div className="mt-5 flex items-center justify-between gap-4"><div><p className="font-semibold">High contrast</p><p className="mt-1 text-sm text-t2">Stronger borders and text contrast.</p></div><Toggle label="High contrast" checked={app.highContrast} onChange={app.setHighContrast} /></div>
          <div className="divider my-5" />
          <div className="flex items-center justify-between gap-4"><div><p className="font-semibold">Voice commands</p><p className="mt-1 text-sm text-t2">Voice search and navigation.</p></div><Toggle label="Voice commands" checked={app.voiceCommands} onChange={(value) => { app.setVoiceCommands(value); if (value) voice.start(); }} /></div>
          {voice.message && <p className="mt-4 rounded-2xl bg-inner p-4 text-sm text-t2" role="status">{voice.message}</p>}
        </AsyncCard>
        <AsyncCard>
          <CardHeader icon={<Bell size={20} />} title="Notifications" />
          <div className="mt-5 flex items-center justify-between gap-4"><div><p className="font-semibold">Push</p><p className="mt-1 text-sm text-t2">Push notifications on this device.</p></div><Toggle label="Push notifications" checked={app.pushNotifications} onChange={app.setPushNotifications} /></div>
          <div className="divider my-5" />
          <div className="flex items-center justify-between gap-4"><div><p className="font-semibold">Email</p><p className="mt-1 text-sm text-t2">Email notifications and receipts.</p></div><Toggle label="Email notifications" checked={app.emailNotifications} onChange={app.setEmailNotifications} /></div>
        </AsyncCard>
      </div>
    </>
  );
}
