const GALLERY_JSON_URL = import.meta.env.PUBLIC_GALLERY_JSON_URL;

export interface GalleryImage {
  fileName: string;
  size: number;
  uploadTimestamp: number;
  url: string;
}

// Cache global para evitar múltiplas requisições
let cachedImages: GalleryImage[] | null = null;
let cachePromise: Promise<GalleryImage[]> | null = null;

// Função para verificar se um arquivo é uma mídia válida (imagem ou vídeo)
function isValidMediaFile(fileName: string | undefined): boolean {
  if (!fileName || typeof fileName !== 'string') {
    return false;
  }

  const validExtensions = [
    // Imagens
    '.jpg', '.jpeg', '.png', '.gif', '.webp', '.avif', '.bmp', '.svg',
    // Vídeos
    '.mp4', '.webm', '.ogg', '.mov', '.avi', '.mkv', '.m4v'
  ];

  const lowerFileName = fileName.toLowerCase();
  return validExtensions.some(ext => lowerFileName.endsWith(ext));
}

async function fetchGalleryFromSource(): Promise<GalleryImage[]> {
  console.log('GALLERY_JSON_URL:', GALLERY_JSON_URL); // Debug temporário
  if (!GALLERY_JSON_URL) {
    console.warn('PUBLIC_GALLERY_JSON_URL environment variable is not set');
    return [];
  }

  try {
    const response = await fetch(GALLERY_JSON_URL);
    if (!response.ok) {
      throw new Error(`Failed to fetch gallery: ${response.status}`);
    }

    const rawImages: GalleryImage[] = await response.json();

    // Filtra apenas arquivos de mídia válidos (exclui gallery.json e outros arquivos não-mídia)
    const validImages = rawImages.filter(image => isValidMediaFile(image.fileName));

    return validImages.sort((a, b) => b.uploadTimestamp - a.uploadTimestamp); // Mais recentes primeiro
  } catch (error) {
    console.error('Error fetching gallery images:', error);
    return [];
  }
}

export async function fetchGalleryImages(): Promise<GalleryImage[]> {
  // Se já temos cache, retorna imediatamente
  if (cachedImages) {
    return cachedImages;
  }

  // Se há uma requisição em andamento, aguarda ela
  if (cachePromise) {
    return cachePromise;
  }

  // Inicia nova requisição e cacheia a promise
  cachePromise = fetchGalleryFromSource();
  cachedImages = await cachePromise;

  return cachedImages;
}

// Mapeamento de nomes específicos para cada seção
const IMAGE_NAMES = {
  sobre: 'sobre',
  bercario: 'bercario',
  maternal: 'maternal',
  infantil1: 'infantil1',
  infantil2: 'infantil2',
  infantil3: 'infantil3',
} as const;

// Posições de fallback incremental (começando do índice 0)
const FALLBACK_POSITIONS = {
  sobre: 0,
  bercario: 1,
  maternal: 2,
  infantil1: 3,
  infantil2: 4,
  infantil3: 5,
} as const;

/**
 * Busca uma imagem por nome específico, com fallback para posição na galeria
 */
function findImageByNameOrFallback(
  images: GalleryImage[],
  targetName: string,
  fallbackPosition: number
): string {
  // Busca por nome específico (case-insensitive, busca parcial)
  const namedImage = images.find(img =>
    img.fileName.toLowerCase().includes(targetName.toLowerCase())
  );

  if (namedImage) {
    return namedImage.url;
  }

  // Fallback para posição específica
  const fallbackImage = images[fallbackPosition];
  if (fallbackImage) {
    return fallbackImage.url;
  }
  return '';
}

/**
 * Busca múltiplas imagens por nome, com fallback incremental
 */
function findMultipleImagesByName(
  images: GalleryImage[],
  names: readonly string[]
): string[] {
  return names.map((name, index) => {
    const fallbackPosition = index + 1; // começando da posição 1 para turmas
    return findImageByNameOrFallback(images, name, fallbackPosition);
  }).filter(url => url !== ''); // Remove URLs vazias
}

export const getTurmasImages = async (): Promise<string[]> => {
  const galleryImages = await fetchGalleryImages();

  const turmasNames = [
    IMAGE_NAMES.bercario,
    IMAGE_NAMES.maternal,
    IMAGE_NAMES.infantil1,
    IMAGE_NAMES.infantil2,
    IMAGE_NAMES.infantil3,
  ] as const;

  return findMultipleImagesByName(galleryImages, turmasNames);
};

export const getSobreImage = async (): Promise<string> => {
  const galleryImages = await fetchGalleryImages();
  return findImageByNameOrFallback(
    galleryImages,
    IMAGE_NAMES.sobre,
    FALLBACK_POSITIONS.sobre
  );
};

