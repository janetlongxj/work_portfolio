interface YearHeaderProps {
  year: string;
  subtitle?: string;
}

export function YearHeader({ year, subtitle }: YearHeaderProps) {
  return (
    <div className="mb-12">
      <h1 className="editorial-h1 mb-2">{year}</h1>
      {subtitle && (
        <p className="editorial-caption uppercase tracking-wider opacity-50">
          {subtitle}
        </p>
      )}
    </div>
  );
}