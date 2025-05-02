import { useState } from "react";

interface TableActions<T> {
  handleEdit: (item: T) => void;
  handleDelete: (item: T) => void;
  handleAdd: () => void;
  handleSelectionChange: (keys: Set<string>) => void;
  selectedItems: T[];
}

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

  // Get selected items based on keys
  const selectedItems = items.filter((item) =>
    selectedKeys.has(item.id.toString()),
  );

  // Handle edit action
  const handleEdit = (item: T) => {
    if (options.onEdit) {
      options.onEdit(item);
    }
  };

  // Handle delete action
  const handleDelete = (item: T) => {
    if (options.onDelete) {
      options.onDelete(item);
    }
  };

  // Handle add action
  const handleAdd = () => {
    if (options.onAdd) {
      options.onAdd();
    }
  };

  // Handle selection change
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
