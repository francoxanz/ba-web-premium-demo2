import { Reveal } from "@/components/Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  text?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
};

export function SectionHeader({
  eyebrow,
  title,
  text,
  align = "left",
  tone = "light"
}: SectionHeaderProps) {
  const isDark = tone === "dark";

  return (
    <Reveal
      className={
        align === "center"
          ? "mx-auto mb-10 max-w-3xl text-center md:mb-16"
          : "mb-10 max-w-3xl md:mb-16"
      }
    >
      <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.24em] text-copper md:text-xs md:tracking-[0.32em]">
        {eyebrow}
      </p>
      <h2
        className={`text-balance break-words font-serif text-[clamp(2.25rem,9.5vw,3.2rem)] font-medium leading-[0.98] md:text-6xl md:leading-[0.96] ${
          isDark ? "text-warm" : "text-carbon"
        }`}
      >
        {title}
      </h2>
      {text ? (
        <p
          className={`mt-5 max-w-2xl text-sm leading-7 md:mt-6 md:text-lg md:leading-8 ${
            isDark ? "text-warm/68" : "text-graphite/75"
          }`}
        >
          {text}
        </p>
      ) : null}
    </Reveal>
  );
}
