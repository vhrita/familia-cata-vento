import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import useEmblaCarousel from 'embla-carousel-react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  images: string[];
};

// Função para detectar se é vídeo baseado na extensão
function isVideoFile(url: string): boolean {
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv', '.m4v'];
  const urlWithoutParams = url.split('?')[0].toLowerCase();
  return videoExtensions.some(ext => urlWithoutParams.endsWith(ext));
}

// Componente para renderizar mídia (imagem ou vídeo)
function MediaRenderer({ src, alt }: { src: string; alt: string }) {
  if (isVideoFile(src)) {
    return (
      <video
        src={src}
        className="w-full h-full object-contain max-h-[75vh] bg-black/40"
        controls
        preload="metadata"
        style={{ maxWidth: '100%', maxHeight: '75vh' }}
      >
        Seu navegador não suporta reprodução de vídeo.
      </video>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-contain max-h-[75vh] bg-black/40"
      loading="eager"
    />
  );
}

export default function LightboxCarousel({ images }: Props) {
  const [open, setOpen] = React.useState(false);
  const [index, setIndex] = React.useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  React.useEffect(() => {
    const handler = (e: any) => {
      const i = e?.detail?.index ?? 0;
      setIndex(i);
      setOpen(true);
    };
    window.addEventListener('open-gallery', handler);
    return () => window.removeEventListener('open-gallery', handler);
  }, []);

  React.useEffect(() => {
    if (!emblaApi) return;
    emblaApi.reInit();
    emblaApi.scrollTo(index, true);
  }, [emblaApi, index, open]);

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      const selected = emblaApi.selectedScrollSnap();
      setIndex(selected);
    };
    emblaApi.on('select', onSelect);
    onSelect();
    return () => { emblaApi.off('select', onSelect as any); };
  }, [emblaApi]);

  const prev = React.useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const next = React.useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70 z-50" />
        <Dialog.Content className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <Dialog.Title className="sr-only">Galeria de mídia ampliada</Dialog.Title>
          <Dialog.Description className="sr-only">Visualização de fotos e vídeos da escola em modo lightbox</Dialog.Description>
          <button aria-label="Fechar" onClick={() => setOpen(false)} className="absolute top-4 right-4 btn px-3 bg-brand-red text-white hover:brightness-110">
            <X size={18} />
          </button>
          <div className="w-full max-w-5xl">
            <div className="relative">
              <div className="overflow-hidden rounded-lg" ref={emblaRef}>
                <div className="flex">
                  {images.map((src, i) => (
                    <div key={i} className="min-w-0 flex-[0_0_100%]">
                      <MediaRenderer src={src} alt="Mídia da galeria" />
                    </div>
                  ))}
                </div>
              </div>
              {/* Botões para desktop - laterais */}
              <button
                aria-label="Anterior"
                onClick={prev}
                className="!hidden md:!block absolute left-4 top-1/2 -translate-y-1/2 btn px-3 py-2 bg-brand-blue text-white hover:brightness-110 rounded-full"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                aria-label="Próxima"
                onClick={next}
                className="!hidden md:!block absolute right-4 top-1/2 -translate-y-1/2 btn px-3 py-2 bg-brand-blue text-white hover:brightness-110 rounded-full"
              >
                <ChevronRight size={20} />
              </button>

              {/* Controles para mobile - embaixo */}
              <div className="md:hidden absolute bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-2">
                <button aria-label="Anterior" onClick={prev} className="btn px-2 py-1 text-xs bg-brand-blue text-white hover:brightness-110 rounded-full">
                  <ChevronLeft size={12} />
                </button>
                <div className="text-xs text-white bg-brand-green rounded-full px-3 py-1 whitespace-nowrap min-w-[4rem] text-center">
                  {index + 1} / {images.length}
                </div>
                <button aria-label="Próxima" onClick={next} className="btn px-2 py-1 text-xs bg-brand-blue text-white hover:brightness-110 rounded-full">
                  <ChevronRight size={12} />
                </button>
              </div>

              {/* Contador para desktop - embaixo apenas */}
              <div className="hidden md:block absolute bottom-2 left-1/2 -translate-x-1/2 text-sm text-white bg-brand-green rounded-full px-4 py-2 whitespace-nowrap min-w-[5rem] text-center">
                {index + 1} / {images.length}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
