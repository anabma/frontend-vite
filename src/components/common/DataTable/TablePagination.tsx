import { Pagination } from "@heroui/react";

import { TablePaginationProps } from "./types";

export default function TablePagination({
  page,
  pages,
  setPage,
  itemCount,
  selectedKeys,
  selectionMode,
}: TablePaginationProps) {
  return (
    <div className="py-2 px-2 flex justify-between items-center">
      <Pagination
        showControls
        color="primary"
        page={page}
        total={pages}
        className="mr-2"
        onChange={setPage}
      />
      {selectionMode !== "none" && (
        <span className="text-small text-default-400">
          {selectedKeys === "all"
            ? "Allt är markerat"
            : `${selectedKeys.size} av ${itemCount} markerade`}
        </span>
      )}
    </div>
  );
}
