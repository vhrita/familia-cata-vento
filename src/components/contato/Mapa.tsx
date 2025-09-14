import React from 'react';

export default function Mapa() {
  return (
    <div className="card p-0 overflow-hidden h-[320px]">
      <iframe
        title="Mapa — E.E.I. Família Cata‑vento"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7346.925315521204!2d-47.14398442431037!3d-22.970008440134343!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94c8b62155f0d777%3A0x1e97b584c4e48005!2sE.%20E.%20I%20Fam%C3%ADlia%20Cata%20Vento%20Campinas%20-%20Escola%20de%20Educa%C3%A7%C3%A3o%20Infantil!5e0!3m2!1spt-BR!2sus!4v1757891220316!5m2!1spt-BR!2sus"
      />
    </div>
  );
}
