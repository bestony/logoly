import type { ReactNode } from 'react';

export function Section({ label, children }: { label?: string; children: ReactNode }) {
  return (
    <section>
      {label && <span className="label">{label}</span>}
      {children}
    </section>
  );
}

interface ChoicesProps {
  value: string;
  items: [value: string, label: string][];
  onChange: (value: string) => void;
}

/** 一排按钮，选一个 */
export function Choices({ value, items, onChange }: ChoicesProps) {
  return (
    <div className="choices">
      {items.map(([item, label]) => (
        <button
          key={item}
          type="button"
          aria-pressed={item === value}
          onClick={() => onChange(item)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
