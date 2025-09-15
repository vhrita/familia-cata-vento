import React from 'react';

export default function ContatoForm() {
  return (
    <form action="https://formspree.io/f/mrbavevg" method="POST" className="card p-6 space-y-4" id="visita">
      <h2 className="text-xl font-semibold">Fale com a gente</h2>
      <div className="grid md:grid-cols-1 gap-4">
        <div>
          <label className="block text-sm mb-1" htmlFor="nome">Seu nome</label>
          <input id="nome" name="nome" required className="w-full rounded-md border border-black/10 px-3 py-2 focus-ring" />
        </div>
        <div>
          <label className="block text-sm mb-1" htmlFor="email">E-mail</label>
          <input id="email" name="email" type="email" className="w-full rounded-md border border-black/10 px-3 py-2 focus-ring" />
        </div>
        <div>
          <label className="block text-sm mb-1" htmlFor="telefone">Telefone com Whatsapp</label>
          <input id="telefone" name="telefone" required className="w-full rounded-md border border-black/10 px-3 py-2 focus-ring" />
        </div>
      </div>
      <div>
        <label className="block text-sm mb-1" htmlFor="mensagem">Mensagem</label>
        <small className="text-muted">Conte-nos qual turma te interessou e quantas crianças deseja matricular.</small>
        <textarea id="mensagem" name="mensagem" rows={4} className="w-full rounded-md border border-black/10 px-3 py-2 focus-ring" />
      </div>
      <button type="submit" className="btn btn-primary">Enviar mensagem</button>
      <p className="text-xs text-muted">Ao enviar, você concorda em ser contatado pela escola por e‑mail ou telefone.</p>
    </form>
  );
}

