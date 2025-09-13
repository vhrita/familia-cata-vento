import React from 'react';
// Importa imagem local via Vite (gera URL otimizada no build)
import sobreImg from '../../assets/sobre_activity.jpg';

export default function SobreIntro() {
  return (
    <div className="container-max">
      <div className="grid md:grid-cols-2 gap-8 items-center">
        <div>
          <h1 className="text-3xl font-semibold mb-4">Nossa proposta pedagógica</h1>
          <p className="text-lg">Somos uma escola de educação infantil que acredita na potência do brincar como caminho de aprendizagem. Nossa prática se inspira no sociointeracionismo e está alinhada à BNCC.</p>
          <ul className="mt-4 space-y-2 text-muted">
            <li>• Rotina acolhedora e segura</li>
            <li>• Mediação intencional do professor</li>
            <li>• Espaços preparados e afetivos</li>
            <li>• Participação da família</li>
          </ul>
        </div>
        <div className="card p-6">
          <img src={sobreImg} alt="Crianças em atividade pedagógica" className="rounded-lg object-cover aspect-[4/3] w-full" />
        </div>
      </div>
    </div>
  );
}
