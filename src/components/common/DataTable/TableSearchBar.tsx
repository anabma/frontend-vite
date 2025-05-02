import { Input } from "@heroui/react";
import { Icon } from "@iconify/react";

import { TableSearchBarProps } from "./types";

/**
 * TableSearchBar component for DataTable
 *
 * Provides a search input field with an icon and clear button functionality.
 * Used for filtering table data by user input, with configurable placeholder text.
 * Automatically handles value changes and clear actions through provided callbacks.
 */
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
