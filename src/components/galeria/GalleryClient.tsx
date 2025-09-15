import React from 'react';
import LightboxCarousel from './LightboxCarousel';

export default function GalleryClient() {
  const [urls, setUrls] = React.useState<string[]>([]);

  React.useEffect(() => {
    fetch('/api/b2/gallery.json')
      .then((r) => r.json())
      .then((d) => setUrls(Array.isArray(d.images) ? d.images : []))
      .catch(() => setUrls([]));
  }, []);

  return (
    <div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
        {urls.slice(0, 6).map((src, i) => (
          <button
            key={src || i}
            type="button"
            className="p-0 m-0 border-0 bg-transparent cursor-pointer"
            aria-label="Ampliar imagem"
            onClick={() => window.dispatchEvent(new CustomEvent('open-gallery', { detail: { index: i } }))}
          >
            <img src={src} alt="Imagem da escola" loading="lazy" decoding="async" className="rounded-lg object-cover aspect-[4/3] w-full h-full" />
          </button>
        ))}
      </div>
      <LightboxCarousel images={urls} />
    </div>
  );
}

