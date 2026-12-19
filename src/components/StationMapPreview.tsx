import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LocateFixed, Minus, Plus } from 'lucide-react';

const ROUTE = 'M110 212C200 200 250 176 320 170S440 140 505 96';
const PINS = [
  { x: 190, y: 110, n: 2, label: 'Marina' },
  { x: 265, y: 140, n: 0 },
  { x: 385, y: 188, n: 3 },
  { x: 440, y: 236, n: 2 },
];

export function StationMapPreview({ height = 190, onOpen, controls = false }: { height?: number; onOpen?: () => void; controls?: boolean }) {
  const navigate = useNavigate();
  const [zoom, setZoom] = useState(1);
  const [located, setLocated] = useState(false);
  const label = { fill: 'var(--text-3)', fontSize: 12 } as const;
  const open = () => onOpen ? onOpen() : navigate('/stations');

  return (
    <div className="map-preview" style={{ height }} role="img" aria-label="Map with your route and nearby stations. Numbers show free ports; an amber 0 means none free.">
      <svg
        viewBox="0 0 600 300"
        preserveAspectRatio="xMidYMid slice"
        className="h-full w-full transition-transform duration-200"
        style={{ transform: `scale(${zoom})`, transformOrigin: 'center' }}
        aria-hidden="true"
      >
        <g fill="none" strokeLinecap="round" style={{ stroke: 'var(--map-road)' }}>
          <path d="M-10 190C110 120 230 215 340 160S530 70 620 120" strokeWidth="12" />
          <path d="M90 -10C130 90 70 170 130 310" strokeWidth="8" />
          <path d="M330 -10C360 100 300 200 350 310" strokeWidth="8" />
          <path d="M480 -10L540 310" strokeWidth="6" />
        </g>
        <g fill="none" strokeWidth="3" style={{ stroke: 'var(--map-road-2)' }}>
          <path d="M0 70L600 110" /><path d="M0 250L600 215" /><path d="M210 0L250 300" /><path d="M420 0L400 300" />
        </g>
        <path d={ROUTE} fill="none" strokeWidth="5" strokeLinecap="round" strokeDasharray="10 8" style={{ stroke: 'var(--brand)', filter: 'drop-shadow(0 0 6px var(--brand-glow))' }} />
        <circle cx="110" cy="212" r={located ? 18 : 11} style={{ fill: 'var(--brand-soft-2)', stroke: located ? 'var(--brand)' : 'transparent', strokeWidth: 2 }} />
        <circle cx="110" cy="212" r="5" style={{ fill: 'var(--brand)' }} />
        <text x="110" y="238" textAnchor="middle" style={label}>You</text>
        <circle cx="505" cy="96" r="5" style={{ fill: 'var(--brand)' }} />
        <text x="505" y="80" textAnchor="middle" style={label}>Ikeja</text>
        <text x="255" y="262" textAnchor="middle" style={label}>Victoria Island</text>
        {PINS.map((pin) => (
          <g key={`${pin.x}-${pin.y}`} transform={`translate(${pin.x} ${pin.y})`}>
            <circle r="13" style={{ fill: pin.n === 0 ? 'var(--warn)' : 'var(--brand)' }} />
            <text textAnchor="middle" y="4.5" fontSize="13" fontWeight="700" style={{ fill: 'var(--on-brand)' }}>{pin.n}</text>
            {pin.label && <text textAnchor="middle" y="-20" style={label}>{pin.label}</text>}
          </g>
        ))}
      </svg>
      {controls && (
        <div className="absolute right-3 top-3 flex flex-col gap-2">
          <button className="icon-btn" aria-label="Zoom in" onClick={() => setZoom((value) => Math.min(1.5, value + 0.25))}><Plus size={19} /></button>
          <button className="icon-btn" aria-label="Zoom out" onClick={() => setZoom((value) => Math.max(1, value - 0.25))}><Minus size={19} /></button>
          <button className="icon-btn" aria-label="Locate me" aria-pressed={located} onClick={() => setLocated((value) => !value)}><LocateFixed size={19} /></button>
        </div>
      )}
      <button className="map-btn glass" onClick={open}>Open map</button>
    </div>
  );
}
