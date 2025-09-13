import React from 'react';
import { Users, Sparkles, BookOpen, HeartHandshake } from 'lucide-react';

const items = [
  {
    title: 'Interação social',
    desc: 'Aprender com o outro em situações significativas, em pequenos e grandes grupos.',
    color: 'bg-brand-blue',
    Icon: Users,
  },
  {
    title: 'Criança protagonista',
    desc: 'Brincar, explorar, criar e se expressar em múltiplas linguagens.',
    color: 'bg-brand-green',
    Icon: Sparkles,
  },
  {
    title: 'BNCC na prática',
    desc: 'Direitos de aprendizagem garantidos no cotidiano e na rotina.',
    color: 'bg-brand-yellow',
    Icon: BookOpen,
  },
  {
    title: 'Mediação cuidadosa',
    desc: 'Professor como mediador afetivo e intencional do conhecimento.',
    color: 'bg-brand-red',
    Icon: HeartHandshake,
  },
];

export default function HighlightsGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {items.map(({ title, desc, color, Icon }) => (
        <div key={title} className="card p-5 flex items-start gap-4">
          <div className={`h-10 w-10 rounded-lg flex items-center justify-center text-white ${color}`}>
            <Icon size={20} />
          </div>
          <div>
            <div className="font-semibold">{title}</div>
            <div className="text-sm text-muted">{desc}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

