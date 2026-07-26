import { forwardRef } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "dark" | "outline" | "lime";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

/**
 * The single button component from the Figma library.
 * 35px / 20px padding, 14px radius, 20px Space Grotesk Regular.
 *
 * Motion: a light sweep crosses the face on hover and the button presses
 * 2px into the page on click.
 */
const variants: Record<ButtonVariant, string> = {
  dark: "bg-dark text-dark-foreground border border-dark hover:bg-dark/90",
  outline:
    "border border-dark text-foreground bg-transparent hover:bg-dark hover:text-dark-foreground",
  lime: "bg-primary text-primary-foreground border border-primary hover:bg-primary/85",
};

const shine: Record<ButtonVariant, string> = {
  dark: "bg-white/25",
  outline: "bg-dark/10",
  lime: "bg-white/45",
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "dark", type = "button", children, ...props }, ref) => (
    <button
      ref={ref}
      type={type}
      className={cn(
        "group relative isolate inline-flex items-center justify-center overflow-hidden whitespace-nowrap rounded-button",
        "px-6 py-4 text-base leading-7 sm:px-[35px] sm:py-5 sm:text-[20px]",
        "press transition-colors duration-200",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
        variants[variant],
        className,
      )}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 -left-1/3 -z-10 w-1/3 -skew-x-[20deg] opacity-0",
          "transition-all duration-700 ease-smooth",
          "group-hover:left-[115%] group-hover:opacity-100",
          shine[variant],
        )}
      />
      {children}
    </button>
  ),
);
Button.displayName = "Button";

export default Button;
