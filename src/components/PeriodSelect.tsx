import { ChevronDown } from 'lucide-react';

export function PeriodSelect({ value, onChange, options, label = 'Period' }: {
  value: string;
  onChange: (value: string) => void;
  options: string[];
  label?: string;
}) {
  return (
    <div className="pill relative">
      <select
        aria-label={label}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="appearance-none bg-transparent pr-5 text-[var(--text-2)] outline-none"
      >
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
      <ChevronDown size={16} className="pointer-events-none absolute right-3 text-[var(--text-2)]" />
    </div>
  );
}
