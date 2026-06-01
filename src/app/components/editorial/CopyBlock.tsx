interface CopyBlockProps {
  title?: string;
  children: React.ReactNode;
}

export function CopyBlock({ title, children }: CopyBlockProps) {
  return (
    <div className="space-y-6">
      {title && <h2 className="editorial-h2">{title}</h2>}
      <div className="editorial-body space-y-4">{children}</div>
    </div>
  );
}
