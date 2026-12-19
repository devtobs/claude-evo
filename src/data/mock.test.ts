import { describe, expect, it } from 'vitest';
import { bookingSlots, getStation, month, naira, stationItems, week } from './mock';

describe('Evo mock data', () => {
  it('formats naira amounts for Lagos', () => {
    expect(naira(98300)).toBe('₦98,300');
  });

  it('provides the sample station and an unavailable station', () => {
    expect(getStation('st_01')?.name).toBe('Evo Hub Marina');
    expect(getStation('st_04')?.ports).toBe(0);
    expect(getStation('missing')).toBeUndefined();
  });

  it('keeps station availability and pricing data consistent', () => {
    expect(stationItems.every((station) => station.perKwh > 0 && station.distanceKm > 0)).toBe(true);
    expect(stationItems.find((station) => station.ports === 0)).toBeDefined();
  });

  it('generates booking slots and chart periods', () => {
    expect(bookingSlots).toHaveLength(16);
    expect(bookingSlots[0]).toBe('09:00');
    expect(bookingSlots.at(-1)).toBe('16:30');
    expect(month).toHaveLength(30);
    expect(week).toHaveLength(7);
  });
});
