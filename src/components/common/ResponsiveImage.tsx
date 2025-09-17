import React from 'react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

// Cache global para orientações e preload de imagens
const imageCache = new Map<string, {
  orientation: 'portrait' | 'landscape' | 'square';
  loaded: boolean;
  imageElement?: HTMLImageElement;
}>();

// Pre-carrega e cacheia a imagem
const preloadImage = (src: string): Promise<{
  orientation: 'portrait' | 'landscape' | 'square';
  imageElement: HTMLImageElement;
}> => {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const { width, height } = img;
      const aspectRatio = width / height;

      let detectedOrientation: 'portrait' | 'landscape' | 'square';
      if (aspectRatio > 1.1) {
        detectedOrientation = 'landscape';
      } else if (aspectRatio < 0.9) {
        detectedOrientation = 'portrait';
      } else {
        detectedOrientation = 'square';
      }

      resolve({
        orientation: detectedOrientation,
        imageElement: img
      });
    };
    img.onerror = reject;
    img.src = src;
  });
};

export default function ResponsiveImage({
  src,
  alt,
  className = '',
  loading = 'lazy'
}: ResponsiveImageProps) {
  const [orientation, setOrientation] = React.useState<'portrait' | 'landscape' | 'square' | null>(null);
  const [imageLoaded, setImageLoaded] = React.useState(false);

  React.useEffect(() => {
    if (!src) return;

    // Verifica se já temos cache para essa imagem
    const cached = imageCache.get(src);
    if (cached && cached.loaded) {
      setOrientation(cached.orientation);
      setImageLoaded(true);
      return;
    }

    // Se não tem cache, pre-carrega a imagem
    preloadImage(src)
      .then(({ orientation, imageElement }) => {
        // Salva no cache
        imageCache.set(src, {
          orientation,
          loaded: true,
          imageElement
        });

        setOrientation(orientation);
        setImageLoaded(true);
      })
      .catch((error) => {
        console.error('Error loading image:', error);
        // Fallback para orientação padrão
        setOrientation('landscape');
        setImageLoaded(true);
      });
  }, [src]);

  // Classes responsivas baseadas na orientação com tamanhos mais compactos
  const getResponsiveClasses = () => {
    if (!orientation) return 'aspect-[4/3]'; // fallback enquanto carrega

    switch (orientation) {
      case 'portrait':
        return 'aspect-[6/7] md:aspect-[7/8] lg:aspect-[8/9]'; // bem compactas
      case 'landscape':
        return 'aspect-[5/4] md:aspect-[3/2] lg:aspect-[16/10]'; // mantém como está
      case 'square':
        return 'aspect-[5/4] md:aspect-[6/5] lg:aspect-[5/4]'; // mais compacto
      default:
        return 'aspect-[4/3]';
    }
  };

  const responsiveClasses = getResponsiveClasses();

  return (
    <div className={`overflow-hidden ${className}`}>
      {imageLoaded && (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          className={`w-full h-full object-cover transition-opacity duration-300 ${responsiveClasses} opacity-100`}
        />
      )}
      {!imageLoaded && (
        <div className={`bg-gray-200 animate-pulse ${responsiveClasses}`} />
      )}
    </div>
  );
}