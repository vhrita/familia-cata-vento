import React from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import useEmblaCarousel from 'embla-carousel-react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

type Props = {
  images: string[];
};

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
          <Dialog.Title className="sr-only">Galeria de imagens ampliada</Dialog.Title>
          <Dialog.Description className="sr-only">Visualização de fotos da escola em modo lightbox</Dialog.Description>
          <button aria-label="Fechar" onClick={() => setOpen(false)} className="absolute top-4 right-4 btn px-3 bg-brand-red text-white hover:brightness-110">
            <X size={18} />
          </button>
          <div className="w-full max-w-5xl">
            <div className="relative">
              <div className="overflow-hidden rounded-lg" ref={emblaRef}>
                <div className="flex">
                  {images.map((src, i) => (
                    <div key={i} className="min-w-0 flex-[0_0_100%]">
                      <img src={src} alt="Foto da galeria" className="w-full h-full object-contain max-h-[75vh] bg-black/40" loading="eager" />
                    </div>
                  ))}
                </div>
              </div>
              <button aria-label="Anterior" onClick={prev} className="absolute left-2 top-1/2 -translate-y-1/2 btn px-3 bg-brand-blue text-white hover:brightness-110">
                <ChevronLeft size={20} />
              </button>
              <button aria-label="Próxima" onClick={next} className="absolute right-2 top-1/2 -translate-y-1/2 btn px-3 bg-brand-blue text-white hover:brightness-110">
                <ChevronRight size={20} />
              </button>
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-xs text-white bg-brand-green rounded-full px-3 py-1">
                {index + 1} / {images.length}
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
