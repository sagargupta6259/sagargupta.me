import { ScrollReveal } from "./ScrollReveal";

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subtitle?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  heading,
  subtitle,
  align = "left",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl";

  return (
    <ScrollReveal className={`mb-14 ${alignment}`}>
      <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#22D3EE]/30 bg-[#0D2935]/90 px-3.5 py-1 font-mono text-xs font-medium tracking-wider text-[#5EEAD4]">
        {eyebrow}
      </p>
      <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[#E6FAFF] sm:text-4xl">
        {heading}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base leading-relaxed text-[#E6FAFF]/70">
          {subtitle}
        </p>
      )}
    </ScrollReveal>
  );
}
