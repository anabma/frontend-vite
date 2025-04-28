import { ReactNode } from "react";
import clsx from "clsx";

interface SectionProps {
  children: ReactNode;
  maxWidth?: string;
  className?: string;
}

export default function Section({
  children,
  maxWidth = "3xl",
  className,
}: SectionProps) {
  return (
    <section className="section">
      <div
        className={clsx(
          "inner-container w-full mx-auto p-12",
          `max-w-${maxWidth}`,
          className,
        )}
      >
        {children}
      </div>
    </section>
  );
}
