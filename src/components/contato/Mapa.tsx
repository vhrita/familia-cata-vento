import React from 'react';

export default function Mapa() {
  return (
    <div className="card p-0 overflow-hidden h-[320px]">
      <iframe
        title="Mapa — E.E.I. Família Cata‑vento"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
        src="https://www.google.com/maps?q=Parque%20Universit%C3%A1rio%20de%20Viracopos%2C%20Campinas%2C%20SP&output=embed"
      />
    </div>
  );
}

