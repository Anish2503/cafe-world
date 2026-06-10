const PHOTO_COUNT = 5;
const PHOTO_EXT = 'webp';

export function getPhotos() {
  return Array.from({ length: PHOTO_COUNT }, (_, i) => ({
    id: i + 1,
    src: `/photos/photo${i + 1}.${PHOTO_EXT}`,
    alt: `Nations Coffee - Photo ${i + 1}`,
    title: [
      'Our Signature Space',
      'Crafted With Love',
      'Premium Coffee Art',
      'The Perfect Brew',
      'Warm Ambiance',
    ][i],
  }));
}
