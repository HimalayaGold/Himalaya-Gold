import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  children: ReactNode;
  align?: "center" | "left";
  tone?: "red" | "light";
  className?: string;
}

/**
 * The recurring section title from the design ("Check the Process",
 * "Products", ...). Always an <h2>: the page's single <h1> lives in the
 * Hero, so this keeps the heading hierarchy correct.
 *
 * Typeface: Montserrat SemiBold, inherited from --font-sans.
 * Do NOT add `font-display` here - the design sets section titles in
 * Montserrat. Amita is opt-in for specific display text only.
 */
export function SectionHeading({
  children,
  align = "center",
  tone = "red",
  className,
}: SectionHeadingProps) {
  return (
    <h2
      className={cn(
        "text-3xl leading-tight font-semibold sm:text-4xl lg:text-5xl",
        align === "center" && "text-center",
        tone === "red" ? "text-brick-500" : "text-cream-50",
        className
      )}
    >
      {children}
    </h2>
  );
}