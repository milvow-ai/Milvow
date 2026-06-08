import { cn } from "@/lib/cn";
import { Eyebrow } from "./Eyebrow";

type SectionHeadingProps = {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  headline,
  subheadline,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "max-w-3xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="text-display text-balance text-[clamp(2rem,5vw,3.5rem)] font-semibold leading-[1.05]">
        {headline}
      </h2>
      {subheadline && (
        <p className="mt-4 max-w-2xl text-lg text-muted">{subheadline}</p>
      )}
    </div>
  );
}
