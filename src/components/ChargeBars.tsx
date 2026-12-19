import { useState } from 'react';
import type { DayCharge } from '../data/mock';

const SERIES = [
  { k: 'evo', label: 'Evo', cls: 's1', pattern: 'solid' },
  { k: 'work', label: 'Work', cls: 's2', pattern: 'hatch' },
  { k: 'home', label: 'Home', cls: 's3', pattern: 'dots' },
  { k: 'other', label: 'Other', cls: 's4', pattern: 'cross' },
] as const;

type Key = (typeof SERIES)[number]['k'];

export function ChargeBars({ data, height = 190 }: { data: DayCharge[]; height?: number }) {
  const [table, setTable] = useState(false);
  const total = (day: DayCharge) => day.evo + day.work + day.home + day.other;
  const max = Math.max(1, ...data.map(total));
  const grand = data.reduce((sum, day) => sum + total(day), 0) || 1;
  const pct = (key: Key) => Math.round((data.reduce((sum, day) => sum + day[key], 0) / grand) * 100);
  const thin = data.length > 10;
  const showTick = (index: number) => !thin || index % Math.ceil(data.length / 5) === 0;

  return (
    <div>
      {table ? (
        <div className="max-h-[260px] overflow-auto rounded-2xl border border-line">
          <table className="num w-full text-sm">
            <thead><tr className="text-left text-t2"><th className="py-2 pl-3">Day</th>{SERIES.map((series) => <th key={series.k}>{series.label}</th>)}</tr></thead>
            <tbody>{data.map((day) => (
              <tr key={day.d} className="border-t border-line">
                <td className="py-1.5 pl-3">{day.d}</td>
                {SERIES.map((series) => <td key={series.k}>{day[series.k]} kWh</td>)}
              </tr>
            ))}</tbody>
          </table>
        </div>
      ) : (
        <div
          className="flex items-end gap-[3px] rounded-2xl p-3"
          style={{ background: 'var(--inner)', height: height + 52 }}
          role="img"
          aria-label={`Energy charged per day, ${grand} kilowatt hours in total`}
        >
          {data.map((day, index) => (
            <div key={day.d} title={`${day.d}: ${total(day)} kWh`} className="flex h-full min-w-0 flex-1 flex-col items-center justify-end gap-2">
              <div className="flex w-full max-w-[18px] flex-col-reverse gap-[2px]" style={{ height }}>
                {SERIES.map((series) => day[series.k] > 0 && (
                  <div
                    key={series.k}
                    className={`seg ${series.cls}`}
                    data-pattern={series.pattern}
                    style={{ height: Math.max(4, (day[series.k] / max) * height), borderRadius: thin ? 4 : 10 }}
                  />
                ))}
              </div>
              <span className="h-4 whitespace-nowrap text-[11px] text-t3">{showTick(index) ? day.d : ''}</span>
            </div>
          ))}
        </div>
      )}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
        <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-t2">
          {SERIES.map((series) => (
            <li key={series.k} className="flex items-center gap-2">
              <i className={`seg ${series.cls} inline-block h-3 w-3 rounded-full`} data-pattern={series.pattern} />
              {series.label} – <b className="num text-t1">{pct(series.k)}%</b>
            </li>
          ))}
        </ul>
        <button className="pill sm" onClick={() => setTable((value) => !value)}>{table ? 'View as chart' : 'View as table'}</button>
      </div>
    </div>
  );
}
