import React from 'react';

export default function CTA() {
  return (
    <div className="container-max">
      <div className="card elevate p-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <h3 className="text-2xl font-semibold">Agende uma visita</h3>
          <p className="text-muted">Conheça nossos espaços e converse com nossa equipe pedagógica.</p>
        </div>
        <div className="flex gap-3">
          <a href="https://wa.me/5519983290921" target="_blank" rel="noreferrer" className="btn btn-cta">Falar no WhatsApp</a>
          <a href="/#contato" className="btn btn-primary">Formulário de contato</a>
        </div>
      </div>
    </div>
  );
}
