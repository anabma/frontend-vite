import {
  Button,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
} from "@heroui/react";
import clsx from "clsx";

import { SiteHeaderNavItem } from "@/types";
import { Icon } from "@iconify/react/dist/iconify.js";

interface DropdownNavItemProps {
  item: SiteHeaderNavItem;
}

export default function DropdownNavItem({ item }: DropdownNavItemProps) {
  return (
    <Dropdown className="ml-auto">
      <DropdownTrigger>
        <Button className="bg-white text-black" variant="flat" radius="full">
          {item.label}
          <Icon icon="fe:arrow-down" />
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label={`${item.label} Options`}>
        {item.children?.map((child: SiteHeaderNavItem, index: number) => (
          <DropdownItem
            key={`${item.label}-${child.href}-${child.label}-${index}`}
            href={child.href}
            className={clsx({
              "text-primary font-medium": child.variant === "highlight",
              "text-danger": child.variant === "danger",
            })}
          >
            {child.label}
          </DropdownItem>
        )) || []}
        {/* Above: Return empty array if there are no children */}
      </DropdownMenu>
    </Dropdown>
  );
}
