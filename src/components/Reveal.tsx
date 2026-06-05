import type { HTMLAttributes, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "section" | "article" | "li";
} & HTMLAttributes<HTMLElement>;

export function Reveal({
  children,
  className,
  as = "div",
  delay: _delay,
  ...props
}: RevealProps) {
  void _delay;

  if (as === "section") {
    return (
      <section className={className} {...props}>
        {children}
      </section>
    );
  }

  if (as === "article") {
    return (
      <article className={className} {...props}>
        {children}
      </article>
    );
  }

  if (as === "li") {
    return (
      <li className={className} {...props}>
        {children}
      </li>
    );
  }

  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
}
