import { ImageWithFallback } from '../figma/ImageWithFallback';

interface FigureProps {
  src: string;
  alt: string;
  caption?: string;
  credit?: string;
}

export function Figure({ src, alt, caption, credit }: FigureProps) {
  return (
    <figure className="editorial-figure">
      <div className="aspect-[4/3] overflow-hidden">
        <ImageWithFallback
          src={src}
          alt={alt}
          className="w-full h-full object-cover"
        />
      </div>
      {(caption || credit) && (
        <div className="p-4 bg-[var(--paper)]">
          {caption && (
            <p className="editorial-caption mb-1">{caption}</p>
          )}
          {credit && (
            <p className="editorial-caption text-xs opacity-50">{credit}</p>
          )}
        </div>
      )}
    </figure>
  );
}
