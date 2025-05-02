import { SortDescriptor } from "@heroui/react";

/**
 * Default filter function for table data
 */
export function defaultFilterFunction<T extends Record<string, any>>(
  item: T,
  filterValue: string,
): boolean {
  const lowercasedFilter = filterValue.toLowerCase().trim();

  if (!lowercasedFilter) return true;

  return Object.values(item).some((value) => {
    // Handle different value types
    if (value === null || value === undefined) return false;
    if (typeof value === "object") return false;

    return String(value).toLowerCase().includes(lowercasedFilter);
  });
}

/**
 * Default sort function for table data
 */
export function defaultSortFunction<T extends Record<string, any>>(
  items: T[],
  descriptor: SortDescriptor,
): T[] {
  if (!descriptor.column) return items;

  return [...items].sort((a, b) => {
    const columnKey = descriptor.column as keyof T;

    const aValue = a[columnKey];
    const bValue = b[columnKey];

    // Handle different value types
    const cmp =
      typeof aValue === "number" && typeof bValue === "number"
        ? aValue - bValue
        : String(aValue || "").localeCompare(String(bValue || ""));

    return descriptor.direction === "descending" ? -cmp : cmp;
  });
}

/**
 * Get default cell renderer
 */
export function defaultCellRenderer<T>(
  item: T,
  columnKey: React.Key,
): React.ReactNode {
  // Get the value safely
  const value = (item as any)[String(columnKey)];

  if (value === null || value === undefined) {
    return "";
  }

  // If it's an object, convert it to a string representation
  if (typeof value === "object") {
    return JSON.stringify(value);
  }

  return String(value);
}
