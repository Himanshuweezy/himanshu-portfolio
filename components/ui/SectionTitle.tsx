import ScrollReveal from "./ScrollReveal";

interface SectionTitleProps {
  title: string;
  subtitle?: string;
}

export default function SectionTitle({ title, subtitle }: SectionTitleProps) {
  return (
    <div className="mb-16">
      <ScrollReveal>
        <h2
          className="text-4xl md:text-5xl font-bold tracking-tight mb-4"
          style={{ fontFamily: "var(--font-space-grotesk)", color: "#F5F5F5" }}
        >
          {title}
        </h2>
      </ScrollReveal>
      {subtitle && (
        <ScrollReveal delay={0.1}>
          <p className="text-lg" style={{ color: "#A0A0A0" }}>
            {subtitle}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}
