import { ReactNode } from "react";
import clsx from "clsx";
import { Icon } from "@iconify/react";

interface FeatureCardProps {
  children?: ReactNode;
  className?: string;
  title?: string;
  textContent?: string;
  icon?: string;
  bg?: string;
  button?: {
    label: string;
    action: () => {};
  };
}

export default function FeatureCard({
  children,
  className,
  title,
  textContent,
  icon,
  button,
  bg = "bg-yellow-500",
}: FeatureCardProps) {
  return (
    <div className={clsx("feature-card", bg, className)}>
      {children ? (
        children
      ) : (
        <>
          {icon && <Icon icon={icon} />}
          {title && <div className="title">{title}</div>}
          {textContent && <div className="text-content">{textContent}</div>}
          {button && <div>{button.label}</div>}
        </>
      )}
    </div>
  );
}
