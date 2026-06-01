import { YearHeader } from './YearHeader';
import { Figure } from './Figure';
import { CopyBlock } from './CopyBlock';
import { SecondaryImages } from './SecondaryImages';

interface Metadata {
  medium?: string;
  dimensions?: string;
  year?: string;
}

interface SecondaryImage {
  src: string;
  alt: string;
  caption?: string;
}

interface YearSectionProps {
  id: string;
  year: string;
  subtitle?: string;
  mainImage: {
    src: string;
    alt: string;
    caption?: string;
  };
  content: {
    title: string;
    paragraphs: string[];
    metadata?: Metadata;
  };
  secondaryImages?: SecondaryImage[];
}

export function YearSection({
  id,
  year,
  subtitle,
  mainImage,
  content,
  secondaryImages,
}: YearSectionProps) {
  return (
    <section
      id={id}
      className="min-h-screen flex items-center py-24"
      style={{ marginBottom: 'var(--space-48)' }}
    >
      <div className="editorial-grid w-full">
        {/* Year Header - Full Width */}
        <div className="col-span-12">
          <YearHeader year={year} subtitle={subtitle} />
        </div>

        {/* Main Figure - Left Side (7 columns, overflow for visual impact) */}
        <div className="col-span-12 lg:col-span-7">
          <Figure
            src={mainImage.src}
            alt={mainImage.alt}
            caption={mainImage.caption}
          />
        </div>

        {/* Copy Block - Right Side (4 columns) */}
        <div className="col-span-12 lg:col-span-4 lg:col-start-9 flex flex-col justify-center">
          <CopyBlock title={content.title}>
            {content.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
            
            {/* Metadata */}
            {content.metadata && (
              <div className="mt-6 pt-6 border-t border-[var(--border-subtle)]">
                <div className="editorial-caption space-y-1">
                  {content.metadata.medium && (
                    <div>
                      <span className="opacity-50">Medium: </span>
                      {content.metadata.medium}
                    </div>
                  )}
                  {content.metadata.dimensions && (
                    <div>
                      <span className="opacity-50">Dimensions: </span>
                      {content.metadata.dimensions}
                    </div>
                  )}
                  {content.metadata.year && (
                    <div>
                      <span className="opacity-50">Year: </span>
                      {content.metadata.year}
                    </div>
                  )}
                </div>
              </div>
            )}
          </CopyBlock>
        </div>

        {/* Secondary Images - Bottom, if provided */}
        {secondaryImages && secondaryImages.length > 0 && (
          <div className="col-span-12 lg:col-span-10 lg:col-start-2 mt-12">
            <SecondaryImages images={secondaryImages} />
          </div>
        )}
      </div>
    </section>
  );
}
