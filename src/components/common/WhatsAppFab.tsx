import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFab() {
  return (
    <a
      href="https://wa.me/5519999999999"
      target="_blank"
      rel="noreferrer"
      aria-label="Conversar no WhatsApp"
      className="fixed bottom-6 right-6 z-40 btn btn-cta shadow-lg"
    >
      <MessageCircle size={20} /> WhatsApp
    </a>
  );
}

