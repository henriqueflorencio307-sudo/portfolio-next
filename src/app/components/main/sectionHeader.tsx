export function SectionHeader({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="mb-12 grid items-end gap-5 lg:mb-16 lg:grid-cols-12">
      <h2 className="display reveal-wipe text-clamp-section first-letter:uppercase lg:col-span-7">
        {title}
      </h2>
      <div className="text-clamp-subtitle leading-relaxed lg:col-span-5">
        {children}
      </div>
    </div>
  );
}
