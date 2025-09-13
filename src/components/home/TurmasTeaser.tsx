import React from 'react';

const turmas = [
  { title: 'Berçário I', faixa: '4 a 12 meses', color: 'bg-brand-blue' },
  { title: 'Berçário II', faixa: '12 a 24 meses', color: 'bg-brand-green' },
  { title: 'Mini‑Maternal', faixa: '2 a 3 anos', color: 'bg-brand-yellow' },
  { title: 'Maternal', faixa: '3 a 4 anos', color: 'bg-brand-red' },
  { title: 'Infantil I/II/III', faixa: '4 a 6 anos', color: 'bg-brand-blue' },
];

export default function TurmasTeaser() {
  return (
    <div className="container-max">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-2xl md:text-3xl font-semibold">Nossas turmas</h2>
        <a href="/turmas" className="text-sm text-brand-blue underline">Ver todas</a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {turmas.map((t) => (
          <a key={t.title} href="/turmas" className="card p-5 hover:shadow-lg transition-shadow">
            <div className={`h-2 w-12 rounded-full ${t.color} mb-3`} />
            <h3 className="font-semibold text-lg">{t.title}</h3>
            <p className="text-sm text-muted">{t.faixa}</p>
          </a>
        ))}
      </div>
    </div>
  );
}

