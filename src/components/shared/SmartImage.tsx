import { useState } from 'react';
import { cn, imageSize, imageSrcSet, imageUrl } from '@/lib/utils';

type SmartImageProps = {
  name: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  sizes?: string;
  priority?: boolean;
  aspectRatio?: string;
};

export function SmartImage({
  name,
  alt,
  className,
  imgClassName,
  sizes = '(max-width: 768px) 100vw, 50vw',
  priority = false,
  aspectRatio,
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(priority);
  const { w, h } = imageSize(name);

  return (
    <div
      className={cn('relative overflow-hidden bg-sand', className)}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      <img
        src={imageUrl(name)}
        srcSet={imageSrcSet(name)}
        sizes={sizes}
        width={w}
        height={h}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        fetchPriority={priority ? 'high' : 'auto'}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        className={cn(
          'h-full w-full object-cover transition-[opacity,transform] duration-[1.1s] ease-[cubic-bezier(0.22,1,0.36,1)]',
          loaded ? 'opacity-100' : 'opacity-0',
          imgClassName,
        )}
      />
    </div>
  );
}
