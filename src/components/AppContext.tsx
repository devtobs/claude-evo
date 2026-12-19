import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { stationItems } from '../data/mock';

type Mode = 'auto' | 'light' | 'dark';

interface AppContextValue {
  mode: Mode;
  setMode: (mode: Mode) => void;
  highContrast: boolean;
  setHighContrast: (value: boolean) => void;
  voiceCommands: boolean;
  setVoiceCommands: (value: boolean) => void;
  pushNotifications: boolean;
  setPushNotifications: (value: boolean) => void;
  emailNotifications: boolean;
  setEmailNotifications: (value: boolean) => void;
  saved: Record<string, boolean>;
  toggleSaved: (id: string) => void;
  emergencyDismissed: boolean;
  dismissEmergency: () => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const readMode = (): Mode => {
  const value = localStorage.getItem('evo-theme');
  return value === 'light' || value === 'auto' ? value : 'dark';
};

const readBoolean = (key: string, fallback: boolean) => {
  const value = localStorage.getItem(key);
  return value === null ? fallback : value === 'true';
};

export function AppProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<Mode>(readMode);
  const [highContrast, setHighContrastState] = useState(() => readBoolean('evo-contrast', false));
  const [voiceCommands, setVoiceCommandsState] = useState(() => readBoolean('evo-voice', true));
  const [pushNotifications, setPushNotificationsState] = useState(() => readBoolean('evo-push', true));
  const [emailNotifications, setEmailNotificationsState] = useState(() => readBoolean('evo-email', false));
  const [emergencyDismissed, setEmergencyDismissed] = useState(false);
  const [saved, setSaved] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(stationItems.map((station) => [station.id, station.fav])),
  );

  useEffect(() => {
    const media = window.matchMedia('(prefers-color-scheme: dark)');
    const apply = () => {
      const resolved = mode === 'auto' ? (media.matches ? 'dark' : 'light') : mode;
      document.documentElement.setAttribute('data-theme', resolved);
      const pageBackground = getComputedStyle(document.documentElement).getPropertyValue('--page-bg').trim();
      document.querySelector('meta[name="theme-color"]')?.setAttribute('content', pageBackground);
    };
    apply();
    localStorage.setItem('evo-theme', mode);
    media.addEventListener('change', apply);
    return () => media.removeEventListener('change', apply);
  }, [mode]);

  useEffect(() => {
    document.documentElement.setAttribute('data-contrast', highContrast ? 'high' : 'normal');
    localStorage.setItem('evo-contrast', String(highContrast));
  }, [highContrast]);

  useEffect(() => { localStorage.setItem('evo-voice', String(voiceCommands)); }, [voiceCommands]);
  useEffect(() => { localStorage.setItem('evo-push', String(pushNotifications)); }, [pushNotifications]);
  useEffect(() => { localStorage.setItem('evo-email', String(emailNotifications)); }, [emailNotifications]);

  const value = useMemo<AppContextValue>(() => ({
    mode,
    setMode: (next) => setModeState(next),
    highContrast,
    setHighContrast: setHighContrastState,
    voiceCommands,
    setVoiceCommands: setVoiceCommandsState,
    pushNotifications,
    setPushNotifications: setPushNotificationsState,
    emailNotifications,
    setEmailNotifications: setEmailNotificationsState,
    saved,
    toggleSaved: (id) => setSaved((current) => ({ ...current, [id]: !current[id] })),
    emergencyDismissed,
    dismissEmergency: () => setEmergencyDismissed(true),
  }), [mode, highContrast, voiceCommands, pushNotifications, emailNotifications, saved, emergencyDismissed]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within AppProvider');
  return context;
}

export type { Mode };
