import { Input } from "@heroui/react";
import { Icon } from "@iconify/react";

import { TableSearchBarProps } from "./types";

export default function TableSearchBar({
  value,
  onValueChange,
  onClear,
  placeholder,
}: TableSearchBarProps) {
  return (
    <Input
      isClearable
      placeholder={placeholder}
      startContent={
        <Icon icon="mingcute:search-line" className="text-default-300" />
      }
      value={value}
      className="w-full md:max-w-[40%]"
      onValueChange={onValueChange}
      onClear={onClear}
    />
  );
}
