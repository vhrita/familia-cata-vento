const B2_PUBLIC_URL = `https://f005.backblazeb2.com/file/familia-cata-vento`;

export const getPublicImageUrl = (filename: string): string => {
  const encodedName = encodeURIComponent(filename).replace(/%20/g, '+');
  return `${B2_PUBLIC_URL}/${encodedName}`;
};

export const staticImages = [
  "WhatsApp Image 2025-09-13 at 13.28.47 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.47 (2).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.47.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.48 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.48.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.49 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.49.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.50 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.50 (2).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.50.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.51 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.51.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.52 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.52.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.53 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.53.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.54 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.54.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.55 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.55.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.56 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.56 (2).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.56.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.57 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.57.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.58 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.58.jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.59 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.59 (2).jpeg",
  "WhatsApp Image 2025-09-13 at 13.28.59.jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.00 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.00.jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.01 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.01.jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.02 (1).jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.02.jpeg",
  "WhatsApp Image 2025-09-13 at 13.29.03.jpeg"
];

export const getTurmasImages = () => staticImages.slice(0, 5).map(getPublicImageUrl);
export const getSobreImage = () => getPublicImageUrl(staticImages[0]);