interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-8">
      <h2 className="text-3xl md:text-4xl font-heading font-bold text-navy">{title}</h2>
      {subtitle && <p className="text-gray-500 font-body mt-2 text-lg">{subtitle}</p>}
    </div>
  );
}
