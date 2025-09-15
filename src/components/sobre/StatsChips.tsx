import React from 'react';

type Chip = { color: 'red' | 'green' | 'yellow' | 'blue'; label: string; sub?: string };

const chips: Chip[] = [
  { color: 'red', label: '30+ anos no bairro', sub: 'Tradição e proximidade com as famílias' },
  { color: 'green', label: 'Sociointeracionismo', sub: 'Interação que gera aprendizagem' },
  { color: 'blue', label: 'BNCC alinhada', sub: 'Direitos de aprendizagem garantidos' },
  { color: 'yellow', label: 'Professor mediador', sub: 'Intencionalidade e acolhimento' },
];

const colorToClass: Record<Chip['color'], string> = {
  red: 'bg-brand-red',
  green: 'bg-brand-green',
  yellow: 'bg-brand-yellow',
  blue: 'bg-brand-blue',
};

export default function StatsChips() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
      {chips.map((c) => (
        <div key={c.label} className="chip sm:chip--fixed w-full">
          <span className={`dot ${colorToClass[c.color]}`} />
          <div className="chip-content leading-tight">
            <div className="title font-semibold text-sm">{c.label}</div>
            {c.sub && <div className="text-xs text-muted">{c.sub}</div>}
          </div>
        </div>
      ))}
    </div>
  );
}
