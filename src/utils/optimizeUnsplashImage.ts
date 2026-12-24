const IMAGE_WIDTHS = [480, 640, 800, 960, 1200, 1600];

export const optimizeUnsplashImage = (image: string, width = 800): string => {
  if (!image.startsWith('https://images.unsplash.com/')) {
    return image;
  }

  const url = new URL(image);

  url.searchParams.set('w', String(width));
  url.searchParams.set('q', '60');
  url.searchParams.set('auto', 'format');
  url.searchParams.delete('fm');
  url.searchParams.delete('dpr');

  return url.toString();
};

export const getUnsplashSrcSet = (image: string): string | undefined => {
  if (!image.startsWith('https://images.unsplash.com/')) {
    return undefined;
  }

  return IMAGE_WIDTHS.map((width) => `${optimizeUnsplashImage(image, width)} ${width}w`).join(', ');
};
