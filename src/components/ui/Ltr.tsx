import { cn } from "@/lib/utils";

/**
 * Keeps Latin/numeric runs (prices, stats, step numbers) in left-to-right
 * order without dragging the surrounding block to the left.
 *
 * Putting `dir="ltr"` on a block element also sets its text-align to left,
 * which is wrong on an RTL page. An inline span with `unicode-bidi: isolate`
 * fixes the character order only — the block keeps the page's alignment.
 */
const Ltr = ({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <span dir="ltr" className={cn("inline-block [unicode-bidi:isolate]", className)}>
    {children}
  </span>
);

export default Ltr;
