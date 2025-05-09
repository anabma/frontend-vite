import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { createCoachTableColumns } from "./CoachTableColumns";
// import { filterCoaches, sortCoaches } from "./CoachTableUtils";
// import { useCoachSelectionActions } from "./CoachSelectionActions";

import DataTable from "@/components/common/DataTable";
import { useDataTableFilters } from "@/components/common/DataTable/hooks";
import { IUser } from "@/types/models/user";
import { useTableActions } from "@/components/common/DataTable/hooks";

export default function CoachTable({ coaches }: { coaches: IUser[] }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  //Setup table actions
  const { handleEdit } = useTableActions<IUser>(coaches, {
    onEdit: (user) => navigate(`/users/${user.id}`),
  });

  // Get selection actions with callback for refreshing data
  // const selectionActions = useCoachSelectionActions({
  //   onSuccess: () => {
  //     // Invalidate team queries to refresh the data
  //     queryClient.invalidateQueries({ queryKey: ["users"] });
  //   },
  //   onError: (error: any) => {
  //     console.error("Selection action failed:", error);
  //   },
  // });

  // Setup filters with our new helper hook
  const { filterSelects, filteredItems } = useDataTableFilters(coaches, {
    filters: [
      {
        id: "gender",
        label: "Kön",
        field: "gender",
      },
      {
        id: "year",
        label: "Årskull",
        field: "year",
        sortFn: (a, b) => Number(b) - Number(a),
      },
    ],
  });

  return (
    <DataTable<IUser>
      items={filteredItems}
      columns={createCoachTableColumns(handleEdit)}
      getRowKey={(team) => team.id}
      initialSortDescriptor={{ column: "name", direction: "ascending" }}
      title="Tränare"
      searchPlaceholder="Sök tränare..."
      noDataContent="Inga tränare hittades"
      loadingContent="Laddar tränare..."
      // filterFunction={filterCoaches}
      // sortFunction={sortCoaches}
      // filterSelects={filterSelects}
      selectionMode="multiple"
      // selectionActions={selectionActions}
    />
  );
}
