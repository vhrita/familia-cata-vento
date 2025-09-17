import React from 'react';
import * as Tabs from '@radix-ui/react-tabs';
import ResponsiveImage from '../common/ResponsiveImage';

type Props = { images?: string[] };

type Group = {
  id: string;
  title: string;
  faixa: string;
  color: 'green' | 'blue' | 'yellow' | 'orange' | 'red';
  intro: string;
  bullets?: string[];
  image: string;
};

const colorMap: Record<Group['color'], string> = {
  green: 'bg-brand-green',
  blue: 'bg-brand-blue',
  yellow: 'bg-brand-yellow',
  orange: 'bg-brand-orange',
  red: 'bg-brand-red',
};

function buildGroups(images: string[] = []): Group[] {
  const [bercarioImg = '', maternalImg = '', infantil1Img = '', infantil2Img = '', infantil3Img = ''] = images;
  return [
    {
      id: 'bercario',
      title: 'Berçário I e II',
      faixa: '4 a 24 meses',
      color: 'green',
      intro:
        'Fase de cuidados intensivos e estímulos regulares para o desenvolvimento sensorial, motor, afetivo e cognitivo.',
      bullets: [
        'Ambiente lúdico que promove capacidades sensoriais, psicomotoras, cognitivas, sociais e afetivas.',
        'Desenvolvimento etapa por etapa, respeitando a maturidade e o movimento.',
        'Trabalho de capacidades expressivas.',
        'Conhecer gradualmente o próprio corpo, limites e sensações.',
      ],
      image: bercarioImg,
    },
    {
      id: 'mini-maternal',
      title: 'Mini‑maternal e Maternal',
      faixa: '2 a 4 anos',
      color: 'blue',
      intro:
        'Cuidar e educar de forma indissociável: linguagem oral, exploração e socialização com atividades lúdicas e orientadas.',
      bullets: [
        'Desenvolvimento físico, social e psicológico; estímulo à linguagem oral (histórias, dramatizações, brincadeiras).',
        'Cuidado permanente: higiene, alimentação e rotinas afetivas.',
        'Cidadania, respeito, cooperação e cuidado com a natureza no cotidiano.',
        'Raciocínio lógico‑matemático com material concreto e atividades significativas.',
      ],
      image: maternalImg,
    },
    {
      id: 'infantil1',
      title: 'Infantil I',
      faixa: '4 a 5 anos',
      color: 'yellow',
      intro:
        'Linguagem oral e relações sociais mais maduras. Foco em esquema corporal, espaço, tempo, ritmo e coordenação.',
      bullets: [
        'Desenvolvimento da linguagem como comunicação.',
        'Raciocínio lógico‑matemático com experiências concretas.',
        'Cidadania, respeito e cooperação presentes nas propostas.',
      ],
      image: infantil1Img,
    },
    {
      id: 'infantil2',
      title: 'Infantil II',
      faixa: '5 a 6 anos',
      color: 'orange',
      intro:
        'Desenvolvimento integral: aspectos biológicos, motores, cognitivos e afetivos. Ênfase em prontidão para a escrita.',
      bullets: [
        'Coordenação motora e preparo para a escrita (período preparatório).',
        'Ampliação da linguagem e pensamento; atenção à pronúncia de fonemas.',
        'Cidadania, respeito, cooperação e cuidado com a natureza.',
      ],
      image: infantil2Img,
    },
    {
      id: 'infantil3',
      title: 'Infantil III',
      faixa: '6 anos',
      color: 'red',
      intro:
        'Pré‑alfabetização: contato com letras e fonemas; coordenação motora como base da escrita e autonomia em alta.',
      bullets: [
        'Raciocínio lógico‑matemático e domínio de quantidades numéricas.',
        'Atividades desafiadoras com regras e limites, cooperação e iniciativa.',
        'Cidadania e respeito como valores vividos diariamente.',
      ],
      image: infantil3Img,
    },
  ];
}

export default function TurmasTabs({ images }: Props) {
  const groups = React.useMemo(() => buildGroups(images), [images?.join('|')]);
  const [value, setValue] = React.useState(groups[0].id);
  return (
    <Tabs.Root value={value} onValueChange={setValue} className="block">
      <div>
        <Tabs.List className="grid grid-cols-2 md:flex gap-2 w-full">
          {groups.map((g, idx) => (
            <Tabs.Trigger
              key={g.id}
              value={g.id}
              className={
                'rounded-full px-2 py-2 text-sm font-medium flex items-center gap-2 border transition-colors cursor-pointer w-full text-left ' +
                (value === g.id
                  ? 'bg-white border-black/10 shadow-sm'
                  : 'bg-white/70 border-black/5 hover:bg-white')
              }
            >
              <span className={`inline-block h-2.5 w-2.5 rounded-full ${colorMap[g.color]}`} />
              <span className="flex flex-col items-start leading-tight text-left">
                <span className="truncate max-w-[7.5rem] md:max-w-none">{g.title}</span>
                <span className="text-[11px] text-muted truncate max-w-[7.5rem] md:max-w-none">{g.faixa}</span>
              </span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
      </div>

      {groups.map((g) => (
        <Tabs.Content key={g.id} value={g.id} className="mt-6">
          <div className="card p-6">
            <div className="grid md:grid-cols-2 gap-6 items-start">
              <div>
                <div className="flex items-center gap-3">
                  <div className={`h-8 w-8 rounded-lg ${colorMap[g.color]}`} />
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-xl font-semibold">{g.title}</h3>
                    <span className="text-xs px-2 py-1 rounded-full bg-black/5 text-muted">{g.faixa}</span>
                  </div>
                </div>
                <p className="mt-3 text-[0.95rem] text-ink/90">{g.intro}</p>
                {g.bullets && (
                  <ul className="mt-3 space-y-2 text-sm text-ink/80 list-disc pl-5">
                    {g.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
              </div>
              <figure className="overflow-hidden rounded-lg elevate">
                <ResponsiveImage
                  src={g.image}
                  alt={`Foto ilustrativa da turma ${g.title}`}
                />
              </figure>
            </div>
          </div>
        </Tabs.Content>
      ))}
    </Tabs.Root>
  );
}
