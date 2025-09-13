import React from 'react';
import TurmaCard from './TurmaCard';

const data = [
  { title: 'Berçário I', faixa: '4 a 12 meses', description: 'Rotina de cuidados, estímulos sensoriais e muita segurança.', color: 'bg-brand-blue' },
  { title: 'Berçário II', faixa: '12 a 24 meses', description: 'Ampliação de repertório motor e linguagem.', color: 'bg-brand-green' },
  { title: 'Mini‑Maternal', faixa: '2 a 3 anos', description: 'Exploração, faz‑de‑conta e socialização guiada.', color: 'bg-brand-yellow' },
  { title: 'Maternal', faixa: '3 a 4 anos', description: 'Brincadeiras intencionais, música e artes.', color: 'bg-brand-red' },
  { title: 'Infantil I', faixa: '4 a 5 anos', description: 'Projeto pedagógico alinhado à BNCC.', color: 'bg-brand-blue' },
  { title: 'Infantil II/III', faixa: '5 a 6 anos', description: 'Autonomia, curiosidade e preparação para o Fundamental.', color: 'bg-brand-green' },
];

export default function TurmasList() {
  return (
    <div className="container-max">
      <h1 className="text-3xl font-semibold mb-6">Turmas</h1>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((t) => (
          <TurmaCard key={t.title} {...t} />
        ))}
      </div>
    </div>
  );
}

