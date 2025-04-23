import { NavbarItem } from "@heroui/react";

import NavItem from "./NavItem";

import { SiteHeaderNavItem } from "@/types";

interface DesktopNavProps {
  navItems: SiteHeaderNavItem[];
}

export default function DesktopNav({ navItems }: DesktopNavProps) {
  const leftItems = navItems.filter((item) => item.alignment !== "right");
  const rightItems = navItems.filter((item) => item.alignment === "right");

  return (
    <div className="hidden sm:flex w-full">
      {/* Left-aligned items */}
      <ul className="flex gap-4 justify-start items-center ml-2">
        {leftItems.map((item: SiteHeaderNavItem, index: number) => (
          <NavbarItem key={`${item.href}-${item.label}-${index}`}>
            <NavItem item={item} />
          </NavbarItem>
        ))}
      </ul>

      {/* Spacer that pushes right items to the end */}
      <div className="flex-grow" />

      {/* Right-aligned items */}
      <ul className="flex gap-4 justify-end items-center mr-2">
        {rightItems.map((item: SiteHeaderNavItem, index: number) => (
          <NavbarItem key={`${item.href}-${item.label}-${index}`}>
            <NavItem item={item} />
          </NavbarItem>
        ))}
      </ul>
    </div>
  );
}
