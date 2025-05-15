import { ReactNode } from "react";
import { Button } from "@heroui/react";
import clsx from "clsx";

interface Props {
  className?: string;
  children: ReactNode;
  buttons?: {
    label: string;
    classes?: string;
    action?: () => void;
  }[];
}

export default function StatsCard({ buttons, children, className }: Props) {
  return (
    <div
      className={clsx(
        "bg-branding4 p-4 rounded-[8px] flex flex-col",
        className,
      )}
    >
      <div className="flex-1">{children}</div>
      {buttons && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-4">
          {buttons.map((btn) => (
            <Button
              key={btn.label}
              color="primary"
              className={btn.classes}
              onPress={btn.action}
            >
              {btn.label}
            </Button>
          ))}
        </div>
      )}
    </div>
  );
}
