import { useState, useMemo } from "react";

import { getValueByPath } from "./utils";
import { TableActions } from "./types";

/**
 * Hook that provides common table action handlers and selection state management
 *
 * Manages selection state and provides standardized handlers for edit, delete,
 * add, and selection change events that can be used with DataTable components.
 *
 * @template T - Type of data items, must include an id property
 */
export function useTableActions<T extends { id: string }>(
  items: T[],
  options: {
    onEdit?: (item: T) => void;
    onDelete?: (item: T) => void;
    onAdd?: () => void;
    onSelectionChange?: (selectedItems: T[]) => void;
  },
): TableActions<T> {
  const [selectedKeys, setSelectedKeys] = useState<Set<string>>(new Set());

  /**
   * Filtered items based on the current selection state
   */
  const selectedItems = items.filter((item) =>
    selectedKeys.has(item.id.toString()),
  );

  /**
   * Handles edit action for an item, invoking the provided onEdit callback
   */
  const handleEdit = (item: T) => {
    if (options.onEdit) {
      options.onEdit(item);
    }
  };

  /**
   * Handles delete action for an item, invoking the provided onDelete callback
   */
  const handleDelete = (item: T) => {
    if (options.onDelete) {
      options.onDelete(item);
    }
  };

  /**
   * Handles add action, invoking the provided onAdd callback
   */
  const handleAdd = () => {
    if (options.onAdd) {
      options.onAdd();
    }
  };

  /**
   * Updates selected keys and notifies parent components via onSelectionChange callback
   */
  const handleSelectionChange = (keys: Set<string>) => {
    setSelectedKeys(keys);

    if (options.onSelectionChange) {
      const selected = items.filter((item) => keys.has(item.id.toString()));

      options.onSelectionChange(selected);
    }
  };

  return {
    handleEdit,
    handleDelete,
    handleAdd,
    handleSelectionChange,
    selectedItems,
  };
}

/**
 * Hook to create and manage data table filters
 *
 * Extracts unique values from specified fields in the data items to create
 * filter options, manages filter state, and returns filtered items based on
 * the current filter selections.
 *
 * @template T - Type of data items to filter
 */
export function useDataTableFilters<T extends Record<string, any>>(
  items: T[],
  filterConfig: {
    filters: {
      id: string;
      label: string;
      field: keyof T | string;
      sortFn?: (a: string, b: string) => number;
    }[];
  },
) {
  /**
   * State holding the current value for each filter
   */
  const [filterValues, setFilterValues] = useState<Record<string, string>>(
    Object.fromEntries(filterConfig.filters.map((filter) => [filter.id, ""])),
  );

  /**
   * Creates filter select components with options extracted from the data
   */
  const filterSelects = useMemo(() => {
    return filterConfig.filters.map((filter) => {
      // Extract field values, handling potential dot notation
      const values = items.map((item) =>
        filter.field.toString().includes(".")
          ? getValueByPath(item, filter.field.toString())
          : item[filter.field as keyof T],
      );

      // Get unique values
      const uniqueValues = new Set(values.map(String));

      // Convert to options array
      let options = Array.from(uniqueValues).map((value) => ({
        label: value,
        value: value,
      }));

      // Apply custom sort if provided
      if (filter.sortFn) {
        options = options.sort((a, b) => filter.sortFn!(a.value, b.value));
      }

      return {
        id: filter.id,
        label: filter.label,
        options,
        onSelectionChange: (value: string) => {
          setFilterValues((prev) => ({ ...prev, [filter.id]: value }));
        },
      };
    });
  }, [items, filterConfig]);

  /**
   * Filters items based on the current filter values
   */
  const filteredItems = useMemo(() => {
    return items.filter((item) => {
      return filterConfig.filters.every((filter) => {
        const filterValue = filterValues[filter.id];

        if (!filterValue) return true;

        const itemValue = filter.field.toString().includes(".")
          ? String(getValueByPath(item, filter.field.toString()))
          : String(item[filter.field as keyof T]);

        return itemValue === filterValue;
      });
    });
  }, [items, filterValues, filterConfig.filters]);

  return {
    filterSelects,
    filteredItems,
    filterValues,
    setFilterValues,
    /**
     * Resets all filters to their initial empty state
     */
    resetFilters: () =>
      setFilterValues(
        Object.fromEntries(
          filterConfig.filters.map((filter) => [filter.id, ""]),
        ),
      ),
  };
}
