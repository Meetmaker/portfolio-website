interface SectionHeaderProps {
  eyebrow: string;
  title: string;
}

export default function SectionHeader({ eyebrow, title }: SectionHeaderProps) {
  return (
    <>
      <p
        className="text-[11px] tracking-[3px] uppercase font-medium mb-2"
        style={{ color: "var(--gold)" }}
      >
        {eyebrow}
      </p>
      <h2
        className="section-title relative font-playfair text-[30px] font-semibold pb-4 mb-10"
        style={{ color: "var(--navy)" }}
      >
        {title}
      </h2>
    </>
  );
}
