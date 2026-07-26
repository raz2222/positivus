import { useInView } from "@/hooks/useInView";
import { useLanguage } from "@/i18n/LanguageProvider";
import { cn } from "@/lib/utils";

type Variant = "up" | "down" | "left" | "right" | "fade" | "scale" | "blur";

/**
 * `left` / `right` name the side the element travels *from*, so they mirror
 * under RTL — otherwise a heading would slide in from the wrong margin and
 * briefly overhang the opposite edge.
 */
const hiddenFor = (variant: Variant, isRtl: boolean): string => {
  switch (variant) {
    case "up":
      return "opacity-0 translate-y-8";
    case "down":
      return "opacity-0 -translate-y-8";
    case "left":
      return isRtl ? "opacity-0 -translate-x-10" : "opacity-0 translate-x-10";
    case "right":
      return isRtl ? "opacity-0 translate-x-10" : "opacity-0 -translate-x-10";
    case "fade":
      return "opacity-0";
    case "scale":
      return "opacity-0 scale-[0.94]";
    case "blur":
      return "opacity-0 translate-y-6 blur-[6px]";
  }
};

interface RevealProps extends React.HTMLAttributes<HTMLElement> {
  children: React.ReactNode;
  /** Direction the element travels from. */
  variant?: Variant;
  /** Stagger, in milliseconds. */
  delay?: number;
  /** Duration override, in milliseconds. */
  duration?: number;
  className?: string;
  /** Render as something other than a div (e.g. "li", "article"). */
  as?: "div" | "section" | "article" | "li" | "span";
}

/**
 * Scroll-triggered entrance wrapper. Animates transform/opacity only, ends on
 * an identity transform so it can never shift the final layout, and is fully
 * disabled under `prefers-reduced-motion` (see `useInView` and index.css).
 */
const Reveal = ({
  children,
  variant = "up",
  delay = 0,
  duration = 700,
  className,
  as: Tag = "div",
  style,
  ...rest
}: RevealProps) => {
  const { ref, inView } = useInView<HTMLDivElement>();
  const { isRtl } = useLanguage();

  return (
    <Tag
      ref={ref as React.Ref<never>}
      className={cn(
        "motion-safe:will-change-[opacity,transform]",
        "transition-[opacity,transform,filter] ease-[cubic-bezier(0.22,1,0.36,1)]",
        inView
          ? "opacity-100 blur-0 translate-x-0 translate-y-0 scale-100"
          : hiddenFor(variant, isRtl),
        className,
      )}
      style={{
        ...style,
        transitionDelay: `${delay}ms`,
        transitionDuration: `${duration}ms`,
      }}
      {...rest}
    >
      {children}
    </Tag>
  );
};

export default Reveal;
