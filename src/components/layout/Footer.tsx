import React from 'react';

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-black/5 bg-white">
      <div className="container-max py-10 grid gap-8 md:grid-cols-3">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <img src="/logo_standalone.png" alt="Família Cata-vento" className="h-10" />
            <div>
              <p className="font-semibold">E.E.I. Família Cata-vento</p>
              <p className="text-sm text-muted">Campinas • SP</p>
            </div>
          </div>
          <p className="text-sm text-muted">Berçário e Educação Infantil com acolhimento, segurança e proposta pedagógica atual.</p>
        </div>
        <div>
          <p className="font-semibold mb-2">Contato</p>
          <ul className="text-sm space-y-1 text-muted">
            <li>R. Anhanga, 314 - Parque Dom Pedro II, Campinas - SP, 13056-448</li>
            <li>Telefone: <a href="tel:+551933057146" className="underline">(19) 3305-7146</a></li>
            <li>WhatsApp: <a className="text-brand-blue underline" href="https://wa.me/5519983290921" target="_blank" rel="noreferrer">+55 19 98329-0921</a></li>
            <li>Email: <a href="mailto:contato@familia-catavento.com.br" className="underline">contato@familia-catavento.com.br</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold mb-2">Navegação</p>
          <ul className="text-sm space-y-1">
            <li><a href="/#sobre" className="text-muted hover:text-ink">Sobre</a></li>
            <li><a href="/#turmas" className="text-muted hover:text-ink">Turmas</a></li>
            <li><a href="/#galeria" className="text-muted hover:text-ink">Galeria</a></li>
            <li><a href="/#contato" className="text-muted hover:text-ink">Contato</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-black/5 py-4 text-center text-xs text-muted">© {new Date().getFullYear()} Família Cata‑vento. Todos os direitos reservados.</div>
    </footer>
  );
}
