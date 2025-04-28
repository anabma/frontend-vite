import { ReactNode } from "react";
import clsx from "clsx";

interface HeroProps {
  children: ReactNode;
  className?: string;
  minHeight?: "sm" | "md" | "lg" | "xl" | "2xl" | "screen";
  top?: boolean;
  dark?: boolean;
  light?: boolean;
  bgImg?: string;
  overlay?: string;
  imageFilter?: string;
}

export default function Hero({
  children,
  className,
  minHeight,
  top = false,
  dark,
  light,
  bgImg,
  overlay, // e.g. "bg-green-700/50"
  imageFilter,
}: HeroProps) {
  const minHeightClasses = {
    xs: "min-h-[16rem]",
    sm: "min-h-[24rem]",
    md: "min-h-[32rem]",
    lg: "min-h-[40rem]",
    xl: "min-h-[48rem]",
    "2xl": "min-h-[56rem]",
    full: "min-h-full",
    screen: "min-h-screen",
  };

  return (
    <div
      className={clsx(
        "hero relative",
        {
          "text-white": dark,
          "text-black": light,
          top: top,
        },
        minHeight && minHeightClasses[minHeight],
        className
      )}
    >
      {bgImg && (
        <>
          {/* Background image */}
          <div
            className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-fixed"
            style={{
              backgroundImage: `url(${bgImg})`,
              filter: imageFilter || "none",
            }}
          />

          {/* Color overlay */}
          {overlay && <div className={clsx("absolute inset-0 z-1", overlay)} />}
        </>
      )}
      {/* Content */}
      <div className="relative z-10 h-full">{children}</div>
    </div>
  );
}
