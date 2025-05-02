import { TableHeaderProps } from "./types";
import TableSearchBar from "./TableSearchBar";
import TableSelection from "./TableSelection";

export default function TableHeader<T extends Record<string, any>>({
  filterValue,
  onSearchChange,
  rowsPerPage,
  onRowsPerPageChange,
  filteredItemsCount,
  actionButtons,
  searchPlaceholder,
  setFilterValue,
  selectedKeys,
  selectionActions,
  selectedItems,
  totalItems,
  onClearSelection,
}: TableHeaderProps<T>) {
  return (
    <div className="flex flex-col gap-4">
      {/* Top row with search and actions */}
      <div className="flex justify-between items-end">
        <TableSearchBar
          value={filterValue}
          placeholder={searchPlaceholder}
          onValueChange={onSearchChange}
          onClear={() => setFilterValue("")}
        />
        <div>{actionButtons}</div>
      </div>

      {/* Selection bar */}
      {selectedKeys &&
        (selectedKeys === "all" ||
          (selectedKeys as Set<React.Key>).size > 0) && (
          <TableSelection
            selectedKeys={selectedKeys}
            selectionActions={selectionActions || []}
            selectedItems={selectedItems}
            totalItems={totalItems}
            onClearSelection={onClearSelection}
          />
        )}

      {/* Bottom row with table info */}
      <div className="flex justify-between items-center">
        <span className="text-default-400 text-sm">
          Totalt {filteredItemsCount} objekt
        </span>
        <label className="flex items-center text-default-400 text-sm">
          Rader per sida:
          <select
            className="bg-transparent outline-none text-default-400 ml-2"
            value={String(rowsPerPage)}
            onChange={onRowsPerPageChange}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="15">15</option>
            <option value="20">20</option>
          </select>
        </label>
      </div>
    </div>
  );
}
