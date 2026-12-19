export function CapsuleRow({ filled, total = 22, tone, label }: { filled: number; total?: number; tone: 'brand' | 'grey'; label: string }) {
  return (
    <div className="flex gap-[5px]" role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <i
          key={i}
          className="block min-w-0 flex-1 rounded-full"
          style={{
            height: 30,
            background: i < filled
              ? (tone === 'brand' ? 'var(--gradient-brand)' : 'var(--text-3)')
              : 'var(--track)',
          }}
        />
      ))}
    </div>
  );
}
