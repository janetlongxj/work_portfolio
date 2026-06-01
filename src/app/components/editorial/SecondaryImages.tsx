import { ImageWithFallback } from '../figma/ImageWithFallback';

interface SecondaryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface SecondaryImagesProps {
  images: SecondaryImage[];
}

export function SecondaryImages({ images }: SecondaryImagesProps) {
  return (
    <div className={`grid gap-6 ${images.length === 2 ? 'grid-cols-2' : 'grid-cols-3'}`}>
      {images.map((image, idx) => (
        <figure key={idx} className="editorial-figure">
          <div className="aspect-square overflow-hidden">
            <ImageWithFallback
              src={image.src}
              alt={image.alt}
              className="w-full h-full object-cover"
            />
          </div>
          {image.caption && (
            <div className="p-3 bg-[var(--paper)]">
              <p className="editorial-caption text-xs">{image.caption}</p>
            </div>
          )}
        </figure>
      ))}
    </div>
  );
}
