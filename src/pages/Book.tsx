import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronDown, CreditCard, Landmark, Navigation, X } from 'lucide-react';
import { bookingSlots, getStation, naira, type StationItem } from '../data/mock';

const TAKEN_SLOTS = new Set(['09:30', '11:00', '14:30']);

const formatClock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;

function BookFlow({ station }: { station: StationItem }) {
  const navigate = useNavigate();
  const [arrive, setArrive] = useState(station.arrive);
  const [depart, setDepart] = useState(station.depart);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(900);
  const [released, setReleased] = useState(false);
  const [method, setMethod] = useState<'card' | 'bank'>('card');
  const [processing, setProcessing] = useState(false);
  const [step, setStep] = useState<'booking' | 'success' | 'error'>('booking');
  const estimatedKwh = 30;
  const estimatedTotal = station.perKwh * estimatedKwh + station.parkingFee;

  useEffect(() => {
    if (!selectedSlot || released || step === 'success') return;
    const timer = window.setInterval(() => setSeconds((current) => Math.max(0, current - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [selectedSlot, released, step]);

  useEffect(() => {
    if (selectedSlot && seconds === 0 && !released) setReleased(true);
  }, [selectedSlot, seconds, released]);

  const chooseSlot = (slot: string) => {
    setSelectedSlot(slot);
    setSeconds(900);
    setReleased(false);
    setStep('booking');
  };

  const pay = () => {
    if (!selectedSlot || released) return;
    setProcessing(true);
    window.setTimeout(() => {
      setProcessing(false);
      setStep(navigator.onLine ? 'success' : 'error');
    }, 600);
  };

  return (
    <div className="sheet-backdrop">
      <div className="sheet fade-in" role="dialog" aria-modal="true" aria-labelledby="book-title">
        <header className="flex items-center gap-3">
          <h1 id="book-title" className="text-2xl font-bold tracking-tight">Book</h1>
          <button className="icon-btn ml-auto" onClick={() => navigate(-1)} aria-label="Close booking"><X size={20} /></button>
        </header>

        {step === 'success' ? (
          <div className="mt-6 text-center">
            <CheckCircle2 size={64} className="mx-auto text-[var(--ok-t)]" />
            <h2 className="mt-4 text-3xl font-bold">Booked</h2>
            <p className="mt-2 text-t2">{station.name}<br />{arrive} – {depart}</p>
            <p className="num mt-4 text-sm text-t2">Booking ID <b className="text-t1">EVO-MA1042</b></p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button className="btn btn-primary flex-1" onClick={() => navigate('/stations')}><Navigation size={18} />Get Directions</button>
              <button className="btn btn-outline flex-1" onClick={() => navigate('/trips')}>My Trips</button>
            </div>
          </div>
        ) : step === 'error' ? (
          <div className="mt-6">
            <div className="error-state" role="alert">
              <p>Payment unsuccessful. You haven't been charged, and your slot is still held for 3:20.</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button className="btn btn-primary btn-sm" onClick={() => setStep('booking')}>Try again</button>
                <button className="btn btn-outline btn-sm" onClick={() => setStep('booking')}>Change method</button>
              </div>
            </div>
          </div>
        ) : (
          <>
            <div className="mt-6 grid grid-cols-2 gap-3">
              <label className="text-sm text-t2">Arrive
                <div className="pill mt-2 w-full justify-between">
                  <select value={arrive} onChange={(event) => setArrive(event.target.value)} className="w-full appearance-none bg-transparent outline-none" aria-label="Arrive">
                    {bookingSlots.map((slot) => <option key={slot} value={slot}>Today {slot}</option>)}
                  </select>
                  <ChevronDown size={16} />
                </div>
              </label>
              <label className="text-sm text-t2">Depart
                <div className="pill mt-2 w-full justify-between">
                  <select value={depart} onChange={(event) => setDepart(event.target.value)} className="w-full appearance-none bg-transparent outline-none" aria-label="Depart">
                    {bookingSlots.map((slot) => <option key={slot} value={slot}>Today {slot}</option>)}
                  </select>
                  <ChevronDown size={16} />
                </div>
              </label>
            </div>

            <div className="mt-6">
              <p className="text-sm font-semibold">Today</p>
              <div className="mt-3 grid grid-cols-4 gap-2">
                {bookingSlots.map((slot) => {
                  const taken = TAKEN_SLOTS.has(slot);
                  return (
                    <button
                      key={slot}
                      className="slot num"
                      data-selected={selectedSlot === slot}
                      disabled={taken}
                      onClick={() => chooseSlot(slot)}
                      aria-label={taken ? `${slot} Taken` : slot}
                    >
                      {slot}{taken ? ' · Taken' : ''}
                    </button>
                  );
                })}
              </div>
            </div>

            {selectedSlot && !released && (
              <p className={`mt-4 text-sm font-semibold num ${seconds <= 60 ? 'text-[var(--warn-t)]' : 'text-brand'}`} role="status">
                Holding your slot for {formatClock(seconds)}
              </p>
            )}
            {released && (
              <div className="mt-4 flex flex-wrap items-center gap-3 rounded-2xl bg-inner p-4 text-sm text-t2" role="status">
                <span>Your slot was released.</span>
                <button className="btn btn-outline btn-sm ml-auto" onClick={() => { setSelectedSlot(null); setReleased(false); setSeconds(900); }}>Choose a slot</button>
              </div>
            )}

            <div className="mt-6 rounded-2xl bg-inner p-4">
              <div className="flex justify-between gap-4 text-sm"><span className="text-t2">Per kWh</span><b className="num">{naira(station.perKwh)}</b></div>
              <div className="mt-3 flex justify-between gap-4 text-sm"><span className="text-t2">Parking Fee</span><b className="num">{naira(station.parkingFee)}</b></div>
              <div className="divider my-4" />
              <div className="flex justify-between gap-4"><span className="font-semibold">Estimated total</span><b className="num text-xl">{naira(estimatedTotal)}</b></div>
              <p className="mt-1 text-xs text-t3">Based on an estimated {estimatedKwh} kWh charge.</p>
            </div>

            <fieldset className="mt-6">
              <legend className="text-sm font-semibold">Payment</legend>
              <div className="mt-3 grid grid-cols-2 gap-3">
                <label className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-inner p-4 text-sm">
                  <input type="radio" name="payment" value="card" checked={method === 'card'} onChange={() => setMethod('card')} style={{ accentColor: 'var(--brand)' }} />
                  <CreditCard size={18} />Card
                </label>
                <label className="flex min-h-14 items-center gap-3 rounded-2xl border border-line bg-inner p-4 text-sm">
                  <input type="radio" name="payment" value="bank" checked={method === 'bank'} onChange={() => setMethod('bank')} style={{ accentColor: 'var(--brand)' }} />
                  <Landmark size={18} />Bank transfer
                </label>
              </div>
            </fieldset>

            <button className="btn btn-primary mt-6 w-full" disabled={!selectedSlot || released || processing} onClick={pay}>
              {processing ? 'Processing…' : `Pay ${naira(estimatedTotal)} & Book`}
            </button>
          </>
        )}
      </div>
    </div>
  );
}

export default function Book() {
  const { id } = useParams();
  const navigate = useNavigate();
  const station = getStation(id);

  if (!station) {
    return (
      <div className="sheet-backdrop">
        <div className="sheet">
          <div className="error-state" role="alert">
            <p>Couldn't load this station. Go back and try again.</p>
            <button className="btn btn-primary btn-sm mt-3" onClick={() => navigate('/stations')}>Try again</button>
          </div>
        </div>
      </div>
    );
  }

  return <BookFlow station={station} />;
}
