export const naira = (n: number) => '₦' + n.toLocaleString('en-NG');

export const user = { name: 'Tolu', initials: 'T' };

export interface Car {
  id: string;
  name: string;
  short: string;
  battery: number;
  reserveKm: number;
  time: string;
  remaining: string;
  capacityKwh: number;
  limit: number;
  connector: string;
}

export const cars: Car[] = [
  { id: 'c1', name: 'BYD Dolphin', short: 'BYD', battery: 58, reserveKm: 232, time: '5:21', remaining: '3:31', capacityKwh: 60, limit: 80, connector: 'CCS2' },
  { id: 'c2', name: 'Dongfeng Nammi', short: 'Nammi', battery: 18, reserveKm: 54, time: '0:00', remaining: '—', capacityKwh: 42, limit: 80, connector: 'Type 2' },
];

export interface StationItem {
  id: string;
  name: string;
  address: string;
  rating: number;
  ports: number;
  chips: { label: string; kw: number; selected?: boolean; connector: string; free: number; total: number }[];
  parkingFee: number;
  perKwh: number;
  arrive: string;
  depart: string;
  ai: boolean;
  fav: boolean;
  status: 'ok' | 'warn' | 'bad';
  x: number;
  y: number;
  distanceKm: number;
  etaMin: number;
}

export const stationItems: StationItem[] = [
  {
    id: 'st_01', name: 'Evo Hub Marina', address: 'Marina Road, Lagos Island', rating: 4.8, ports: 2, status: 'ok',
    chips: [
      { label: 'DC Fast', kw: 60, selected: true, connector: 'CCS2', free: 1, total: 1 },
      { label: 'Level 2', kw: 22, connector: 'Type 2', free: 1, total: 1 },
    ],
    parkingFee: 500, perKwh: 300, arrive: '09:15', depart: '11:25', ai: true, fav: true,
    x: 560, y: 340, distanceKm: 3.1, etaMin: 9,
  },
  {
    id: 'st_02', name: 'Evo Plaza Victoria Island', address: 'Adeola Odeku Street, Victoria Island', rating: 4.5, ports: 3, status: 'ok',
    chips: [
      { label: 'Level 2', kw: 22, selected: true, connector: 'Type 2', free: 2, total: 2 },
      { label: 'DC Fast', kw: 60, connector: 'CCS2', free: 1, total: 1 },
    ],
    parkingFee: 700, perKwh: 320, arrive: '09:11', depart: '11:45', ai: true, fav: false,
    x: 470, y: 260, distanceKm: 4.6, etaMin: 14,
  },
  {
    id: 'st_03', name: 'Evo Point Ikeja', address: 'Obafemi Awolowo Way, Ikeja', rating: 4.7, ports: 2, status: 'ok',
    chips: [{ label: 'Level 2', kw: 22, selected: true, connector: 'Type 2', free: 2, total: 2 }],
    parkingFee: 400, perKwh: 240, arrive: '10:00', depart: '12:30', ai: true, fav: true,
    x: 250, y: 110, distanceKm: 12.4, etaMin: 31,
  },
  {
    id: 'st_04', name: 'Evo Hub Ilupeju', address: 'Ikorodu Road, Ilupeju', rating: 4.2, ports: 0, status: 'warn',
    chips: [{ label: 'Level 2', kw: 22, connector: 'Type 2', free: 0, total: 2 }],
    parkingFee: 300, perKwh: 250, arrive: '10:30', depart: '12:00', ai: false, fav: false,
    x: 330, y: 170, distanceKm: 9.8, etaMin: 26,
  },
];

const rnd = (i: number, s: number) => Math.abs(Math.sin(i * 12.9898 + s * 78.233) * 43758.5453) % 1;

export interface DayCharge {
  d: string;
  evo: number;
  work: number;
  home: number;
  other: number;
}

export const month: DayCharge[] = Array.from({ length: 30 }, (_, i) => ({
  d: String(i + 1).padStart(2, '0') + '.10',
  evo: 2 + Math.round(rnd(i, 1) * 6),
  work: Math.round(rnd(i, 2) * 4),
  home: Math.round(rnd(i, 3) * 5),
  other: Math.round(rnd(i, 4) * 2),
}));

export const week: DayCharge[] = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => ({
  d,
  evo: 8 + Math.round(rnd(i, 5) * 8),
  work: Math.round(rnd(i, 6) * 5),
  home: Math.round(rnd(i, 7) * 6),
  other: Math.round(rnd(i, 8) * 2),
}));

export const stats = { totalSpent: 98300, totalCharged: 324, totalTime: '52 hr', visited: 43, parking: '11 hr', cycles: 651 };
export const savings = { saved: 642500, spent: 98300, fuelEqual: 740800, co2: 184 };

export interface Review {
  id: string;
  name: string;
  rating: number;
  text: string;
}

export const reviews: Review[] = [
  { id: 'r1', name: 'Ada', rating: 5, text: 'Fast charging and an easy booking experience.' },
  { id: 'r2', name: 'Tunde', rating: 5, text: 'Clean station, clear pricing, and friendly support.' },
  { id: 'r3', name: 'Zainab', rating: 4, text: 'Plenty of space and the ports were ready when I arrived.' },
];

export interface Trip {
  id: string;
  station: string;
  date: string;
  time: string;
  status: 'Booked' | 'Completed' | 'Cancelled';
}

export const trips: Trip[] = [
  { id: 't1', station: 'Evo Hub Marina', date: 'Today', time: '09:15 – 11:25', status: 'Booked' },
  { id: 't2', station: 'Evo Point Ikeja', date: 'Tomorrow', time: '10:00 – 12:30', status: 'Booked' },
  { id: 't3', station: 'Evo Plaza Victoria Island', date: '12 Oct 2025', time: '14:00 – 15:30', status: 'Completed' },
  { id: 't4', station: 'Evo Hub Ilupeju', date: '08 Oct 2025', time: '18:00 – 19:00', status: 'Cancelled' },
];

export interface ChargeSession {
  id: string;
  station: string;
  date: string;
  kwh: number;
  energy: number;
  parking: number;
}

export const chargeHistory: ChargeSession[] = [
  { id: 'h1', station: 'Evo Hub Marina', date: '12 Oct 2025 · 14:00', kwh: 42.5, energy: 12750, parking: 500 },
  { id: 'h2', station: 'Evo Point Ikeja', date: '08 Oct 2025 · 10:00', kwh: 31.2, energy: 7488, parking: 400 },
  { id: 'h3', station: 'Evo Plaza Victoria Island', date: '03 Oct 2025 · 16:30', kwh: 55.8, energy: 17856, parking: 700 },
];

export interface EvoNotification {
  id: string;
  group: 'Today' | 'Earlier';
  title: string;
  body: string;
  type: 'reservation' | 'availability' | 'promotion' | 'emergency';
  time: string;
}

export const notifications: EvoNotification[] = [
  { id: 'n1', group: 'Today', title: 'Reservation reminder', body: 'Your Evo Hub Marina slot starts at 09:15.', type: 'reservation', time: '09:00 AM' },
  { id: 'n2', group: 'Today', title: 'Station availability', body: 'Evo Point Ikeja now has 2 ports available.', type: 'availability', time: '08:30 AM' },
  { id: 'n3', group: 'Today', title: 'Emergency alert', body: 'Planned maintenance at Evo Hub Ilupeju from 2:00 PM.', type: 'emergency', time: '07:45 AM' },
  { id: 'n4', group: 'Earlier', title: 'Promotional offer', body: 'Subscribe and save on every charge this month.', type: 'promotion', time: 'Yesterday' },
  { id: 'n5', group: 'Earlier', title: 'Trip completed', body: 'Your charge at Evo Plaza Victoria Island is complete.', type: 'reservation', time: '12 Oct' },
];

export interface PaymentMethod {
  id: string;
  label: string;
  detail: string;
  default: boolean;
}

export const initialPaymentMethods: PaymentMethod[] = [
  { id: 'pm1', label: 'Card', detail: '•••• 4242', default: true },
  { id: 'pm2', label: 'Bank transfer', detail: 'GTBank •••• 8810', default: false },
];

export const getStation = (id: string | undefined) => stationItems.find((station) => station.id === id);

export const bookingSlots = Array.from({ length: 16 }, (_, i) => {
  const hour = 9 + Math.floor(i / 2);
  const minute = i % 2 === 0 ? '00' : '30';
  return `${String(hour).padStart(2, '0')}:${minute}`;
});
