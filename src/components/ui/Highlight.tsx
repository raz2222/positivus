import { cn } from "@/lib/utils";

/**
 * The lime (or white) "marker" highlight sitting behind a word.
 * Figma: 7px horizontal padding, 7px radius, Space Grotesk Medium.
 */
const Highlight = ({
  children,
  className,
  tone = "lime",
}: {
  children: React.ReactNode;
  className?: string;
  tone?: "lime" | "white";
}) => (
  <span
    className={cn(
      "label-highlight",
      tone === "lime" ? "bg-primary text-primary-foreground" : "bg-white text-foreground",
      className,
    )}
  >
    {children}
  </span>
);

export default Highlight;
