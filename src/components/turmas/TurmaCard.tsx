import React from 'react';

type Props = {
  title: string;
  faixa: string;
  description?: string;
  color?: string;
}

export default function TurmaCard({ title, faixa, description, color = 'bg-brand-blue' }: Props) {
  return (
    <div className="card p-5">
      <div className={`h-2 w-12 rounded-full ${color} mb-3`} />
      <h3 className="font-semibold text-lg">{title}</h3>
      <p className="text-sm text-muted">{faixa}</p>
      {description && <p className="mt-3 text-sm">{description}</p>}
    </div>
  );
}

