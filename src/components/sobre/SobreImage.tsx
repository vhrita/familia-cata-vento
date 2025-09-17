import React from 'react';
import ResponsiveImage from '../common/ResponsiveImage';
import { getSobreImage } from '../../config/images';

export default function SobreImage() {
  const [imageSrc, setImageSrc] = React.useState('');
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    getSobreImage()
      .then(setImageSrc)
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="card p-0 overflow-hidden">
        <div className="w-full aspect-[4/3] bg-gray-200 animate-pulse" />
      </div>
    );
  }

  if (!imageSrc) {
    return null;
  }

  return (
    <div className="card p-0 overflow-hidden">
      <ResponsiveImage
        src={imageSrc}
        alt="Espaço escolar"
        className="rounded-lg"
      />
    </div>
  );
}