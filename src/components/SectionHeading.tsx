import Highlight from "@/components/ui/Highlight";
import Reveal from "@/components/ui/Reveal";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  /** The highlighted word(s) — 40px Space Grotesk Medium on lime. */
  title: string;
  /** Supporting copy shown to the right on desktop, below on mobile. */
  description: string;
  /** Figma pins each description to its own width; pass it through. */
  descriptionClassName?: string;
  className?: string;
}

/**
 * "Heading & Subheading" component — 40px gap between the label and the
 * paragraph on desktop, stacked with a 30px gap on mobile. The label sweeps
 * in from the left and the copy follows one beat later.
 */
const SectionHeading = ({
  title,
  description,
  descriptionClassName,
  className,
}: SectionHeadingProps) => (
  <div
    className={cn(
      "flex flex-col items-start gap-[30px] md:flex-row md:items-center md:gap-10",
      className,
    )}
  >
    <Reveal variant="right" className="shrink-0">
      <h2 className="text-[36px] font-medium md:text-[40px]">
        <Highlight>{title}</Highlight>
      </h2>
    </Reveal>
    <Reveal variant="up" delay={140}>
      <p className={cn("text-[16px] md:text-[18px]", descriptionClassName)}>
        {description}
      </p>
    </Reveal>
  </div>
);

export default SectionHeading;
