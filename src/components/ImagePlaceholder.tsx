import type { CSSProperties } from "react";

type PlaceholderTone = "dark" | "stone" | "concrete" | "copper";

const toneMap: Record<PlaceholderTone, string> = {
  dark: "linear-gradient(135deg, #12110f 0%, #2c2a27 45%, #050505 100%)",
  stone: "linear-gradient(135deg, #bcb1a1 0%, #77736c 42%, #24221f 100%)",
  concrete: "linear-gradient(135deg, #77736c 0%, #8b8780 36%, #12110f 100%)",
  copper: "linear-gradient(135deg, #211f1c 0%, #5a4636 46%, #12110f 100%)"
};

type ImagePlaceholderProps = {
  label: string;
  hint?: string;
  tone?: PlaceholderTone;
  className?: string;
  index?: string;
  scale?: "compact" | "default" | "hero";
  showCaption?: boolean;
};

export function ImagePlaceholder({
  label,
  hint = "Placeholder para imagen real",
  tone = "dark",
  className = "",
  index,
  scale = "default",
  showCaption = true
}: ImagePlaceholderProps) {
  const isHero = scale === "hero";
  const isCompact = scale === "compact";

  return (
    <div
      className={`architectural-placeholder noise flex min-h-[220px] items-end ${className}`}
      style={{ "--placeholder-tone": toneMap[tone] } as CSSProperties}
    >
      <div className="absolute left-[12%] top-[14%] z-[1] h-[42%] w-[34%] border border-warm/18 bg-warm/[0.035]" />
      <div className="absolute right-[12%] top-[22%] z-[1] h-[54%] w-[26%] border border-copper/25 bg-carbon/15" />
      <div className="absolute bottom-[18%] left-[18%] z-[1] h-px w-[54%] bg-warm/22" />
      <div className="absolute bottom-[18%] left-[18%] z-[1] h-[32%] w-px bg-warm/18" />

      {showCaption ? (
        <div
          className={`relative z-10 flex w-full items-end justify-between gap-5 p-5 text-warm ${
            isHero ? "md:p-10" : "md:p-7"
          }`}
        >
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-stone/80">
              {index ?? "Imagen"}
            </p>
            <p
              className={`mt-2 font-serif leading-none ${
                isHero ? "text-4xl md:text-7xl" : isCompact ? "text-lg" : "text-2xl md:text-3xl"
              }`}
            >
              {label}
            </p>
            {hint ? (
              <p
                className={`mt-3 max-w-xs text-[10px] uppercase leading-5 tracking-[0.14em] text-warm/62 md:text-xs md:tracking-[0.18em] ${
                  isCompact ? "hidden" : ""
                }`}
              >
                {hint}
              </p>
            ) : null}
          </div>
          <span
            className={`hidden border border-stone/40 md:block ${
              isHero ? "h-24 w-24" : "h-12 w-12"
            }`}
          />
        </div>
      ) : null}
    </div>
  );
}
