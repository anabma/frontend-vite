import { SortDescriptor, Selection } from "@heroui/react";

export interface Column<T> {
  name: string;
  uid: string;
  sortable?: boolean;
  renderCell?: (item: T, columnKey: React.Key) => React.ReactNode;
}

export interface SelectionAction<T> {
  label: string;
  icon?: string;
  color?: "primary" | "success" | "warning" | "danger";
  variant?: "solid" | "bordered" | "light" | "flat" | "ghost";
  onClick: (selectedItems: T[]) => void;
}

export interface DataTableProps<T extends Record<string, any>> {
  // Data and structure
  items: T[];
  columns: Column<T>[];
  getRowKey: (item: T) => React.Key;

  // Optional table configuration
  initialSortDescriptor?: SortDescriptor;
  initialRowsPerPage?: number;
  selectionMode?: "none" | "single" | "multiple";

  // Optional UI elements
  title?: string;
  searchPlaceholder?: string;
  noDataContent?: React.ReactNode;
  loadingContent?: React.ReactNode;

  // Custom filtering and sorting
  filterFunction?: (item: T, filterValue: string) => boolean;
  sortFunction?: (items: T[], descriptor: SortDescriptor) => T[];

  // Actions
  actionButtons?: React.ReactNode;
  onSelectionChange?: (keys: Selection) => void;
  isLoading?: boolean;
  selectionActions?: SelectionAction<T>[];
}

export interface TableHeaderProps<T> {
  filterValue: string;
  onSearchChange: (value: string) => void;
  rowsPerPage: number;
  onRowsPerPageChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  filteredItemsCount: number;
  actionButtons?: React.ReactNode;
  searchPlaceholder: string;
  setFilterValue: (value: string) => void;
  // Add these new props:
  selectedKeys?: Selection;
  selectionActions?: SelectionAction<T>[];
  selectedItems: T[];
  totalItems: number;
  onClearSelection: () => void;
}

export interface TablePaginationProps {
  page: number;
  pages: number;
  setPage: (page: number) => void;
  itemCount: number;
  selectedKeys: Selection;
  selectionMode: "none" | "single" | "multiple";
}

export interface TableSelectionProps<T> {
  selectedKeys: Selection;
  selectionActions: SelectionAction<T>[];
  selectedItems: T[];
  totalItems: number;
  onClearSelection: () => void;
}

export interface TableSearchBarProps {
  value: string;
  onValueChange: (value: string) => void;
  onClear: () => void;
  placeholder: string;
}