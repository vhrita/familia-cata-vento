import React from 'react';
import LightboxCarousel from './LightboxCarousel';
import { fetchGalleryImages, type GalleryImage } from '../../config/images';
import { Play } from 'lucide-react';

// Função para detectar se é vídeo baseado na extensão
function isVideoFile(url: string): boolean {
  const videoExtensions = ['.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv', '.m4v'];
  const urlWithoutParams = url.split('?')[0].toLowerCase();
  return videoExtensions.some(ext => urlWithoutParams.endsWith(ext));
}

// Componente de thumbnail que mostra ícone de play para vídeos
function MediaThumbnail({ src, alt, onClick }: { src: string; alt: string; onClick: () => void }) {
  const isVideo = isVideoFile(src);

  return (
    <button
      type="button"
      className="p-0 m-0 border-0 bg-transparent cursor-pointer relative group"
      aria-label={isVideo ? "Reproduzir vídeo" : "Ampliar imagem"}
      onClick={onClick}
    >
      {isVideo ? (
        <video
          src={src}
          className="rounded-lg object-cover aspect-[4/3] w-full h-full"
          preload="metadata"
          muted
        />
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="rounded-lg object-cover aspect-[4/3] w-full h-full"
        />
      )}
      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors rounded-lg">
          <div className="bg-white/90 rounded-full p-2">
            <Play size={16} className="text-gray-900 fill-current" />
          </div>
        </div>
      )}
    </button>
  );
}

export default function GalleryClient() {
  const [images, setImages] = React.useState<GalleryImage[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    fetchGalleryImages()
      .then(setImages)
      .finally(() => setLoading(false));
  }, []);

  const urls = images.map(img => img.url);

  if (loading) {
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {Array.from({ length: 6 }).map((_, i) => (
          <div key={i} className="rounded-lg bg-gray-200 aspect-[4/3] animate-pulse" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {urls.slice(0, 6).map((src, i) => (
          <MediaThumbnail
            key={src || i}
            src={src}
            alt="Mídia da escola"
            onClick={() => window.dispatchEvent(new CustomEvent('open-gallery', { detail: { index: i } }))}
          />
        ))}
      </div>
      <LightboxCarousel images={urls} />
    </div>
  );
}

