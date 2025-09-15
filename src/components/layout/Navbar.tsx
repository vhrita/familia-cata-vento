import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Menu, X } from 'lucide-react';

const links = [
  { href: '/#sobre', label: 'Sobre' },
  { href: '/#turmas', label: 'Turmas' },
  { href: '/#galeria', label: 'Galeria' },
  { href: '/#contato', label: 'Contato' },
];

export default function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const progressRef = React.useRef<HTMLDivElement>(null);
  const pinRef = React.useRef<HTMLImageElement>(null);

  React.useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let lastY = window.scrollY;
    let velocity = 0; // degrees/frame
    let angle = 0;
    let raf = 0 as number | any;

    const tick = () => {
      // apply momentum + decay
      if (!prefersReduced && pinRef.current) {
        angle += velocity;
        velocity *= 0.92; // friction
        pinRef.current.style.transform = `rotate(${angle}deg)`;
        pinRef.current.style.willChange = 'transform';
      }
      raf = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const p = Math.min(1, Math.max(0, y / max));
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p})`;
        progressRef.current.style.transformOrigin = 'left';
      }
      // spin proportional to scroll delta
      const dy = y - lastY;
      lastY = y;
      if (!prefersReduced) velocity += dy * 0.25;
    };

    onScroll();
    raf = requestAnimationFrame(tick);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
  <div className="fixed top-0 inset-x-0 z-10 transition-colors">
      <div className={`${scrolled ? 'glass border-b border-black/5' : 'bg-transparent'} relative`}>
        <div className={`container-max flex items-center justify-between py-3 ${scrolled ? '' : 'text-white'}`}>
          <a href="/" className="flex items-center gap-3 focus-ring">
            <img ref={pinRef} src="/logo_standalone.png" alt="Família Cata-vento" className="h-9 w-auto" />
            <span className={`hidden sm:inline font-semibold text-lg ${scrolled ? '' : 'text-white'}`}>Família Cata-vento</span>
          </a>

          <nav className="hidden md:flex items-center gap-6">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={scrolled ? 'text-sm text-muted hover:text-ink font-medium' : 'text-sm text-white/90 hover:text-white font-medium'}
              >
                {l.label}
              </a>
            ))}
            <a href="/#contato" className="btn btn-cta">Agendar visita</a>
          </nav>

          <div className="md:hidden">
            <Dialog.Root open={open} onOpenChange={setOpen}>
              <Dialog.Trigger asChild>
                <button aria-label="Abrir menu" className={`btn px-3 ${scrolled ? 'btn-primary' : 'bg-white/10 text-white border border-white/70'}`}>
                  <Menu size={20} />
                </button>
              </Dialog.Trigger>
              <Dialog.Portal>
                <Dialog.Overlay className="fixed inset-0 bg-black/30" />
                <Dialog.Content className="fixed top-0 right-0 h-full w-[80%] max-w-xs bg-white shadow-2xl p-6 flex flex-col gap-5 z-30">
                  <Dialog.Title className="sr-only">Menu principal</Dialog.Title>
                  <Dialog.Description className="sr-only">Navegação do site Família Cata-vento</Dialog.Description>
                  <div className="flex items-center justify-between">
                    <img src="/logo_standalone.png" alt="Cata-vento" className="h-8" />
                    <Dialog.Close asChild>
                      <button aria-label="Fechar" className="btn bg-brand-red text-white px-3">
                        <X size={20} />
                      </button>
                    </Dialog.Close>
                  </div>
                  <div className="flex flex-col gap-3">
                    {links.map((l) => (
                      <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="text-lg font-medium">
                        {l.label}
                      </a>
                    ))}
                    <a href="/#contato" className="btn btn-cta w-full mt-4">Agendar visita</a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </div>
        {/* Full viewport width progress bar at bottom */}
        <div className={`pointer-events-none absolute bottom-0 left-0 right-0 h-[3px] transition-opacity ${scrolled ? 'opacity-100' : 'opacity-0'}`}>
          <div ref={progressRef} className="h-full bg-brand-red" style={{ transform: 'scaleX(0)', transformOrigin: 'left' }} />
        </div>
      </div>
    </div>
  );
}
