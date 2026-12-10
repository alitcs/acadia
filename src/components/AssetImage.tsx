import type { ImageAsset } from '../models';

export function AssetImage({ image, priority = false, sizes = '(max-width: 700px) 92vw, 50vw', className }: {
  image: ImageAsset;
  priority?: boolean;
  sizes?: string;
  className?: string;
}) {
  return <img
    src={image.src}
    srcSet={image.srcSet}
    sizes={image.srcSet ? sizes : undefined}
    alt={image.alt}
    width={image.width}
    height={image.height}
    loading={priority ? 'eager' : 'lazy'}
    fetchPriority={priority ? 'high' : undefined}
    decoding="async"
    className={className}
  />;
}
