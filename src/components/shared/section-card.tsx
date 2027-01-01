type SectionCardProps = {
  title: string;
  caption?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
};

export function SectionCard({
  title,
  caption,
  action,
  children,
}: SectionCardProps) {
  return (
    <section className="rounded-card bg-card px-4 pt-4 pb-2 shadow-xs">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h2 className="font-heading text-xl font-bold">{title}</h2>
          {caption && (
            <p className="text-sm text-muted-foreground">{caption}</p>
          )}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}
