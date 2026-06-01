interface SectionProps {
  id?: string;
  children: React.ReactNode;
  layout?: 'full' | 'split-left' | 'split-right';
}

export function Section({ id, children, layout = 'full' }: SectionProps) {
  return (
    <section id={id} className="py-24">
      <div className="editorial-grid">
        {layout === 'full' && (
          <div className="col-span-12 lg:col-span-10 lg:col-start-2">
            {children}
          </div>
        )}
        
        {layout === 'split-left' && (
          <div className="col-span-12 lg:col-span-6">
            {children}
          </div>
        )}
        
        {layout === 'split-right' && (
          <div className="col-span-12 lg:col-span-6 lg:col-start-7">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}
