import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { createTeamTableColumns } from "./TeamTableColumns";
import { filterTeams, sortTeams } from "./TeamTableUtils";
import { useTeamSelectionActions } from "./TeamSelectionActions";

import DataTable from "@/components/common/DataTable";
import { useDataTableFilters } from "@/components/common/DataTable/hooks";
import { TeamTableProps, ITeam } from "@/types/models/team";
import { useTableActions } from "@/components/common/DataTable/hooks";

export default function TeamTable({ teams }: TeamTableProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  // Setup table actions
  const { handleEdit } = useTableActions<ITeam>(teams, {
    onEdit: (team) => navigate(`/teams/${team.id}`),
  });

  // Get selection actions with callback for refreshing data
  const selectionActions = useTeamSelectionActions({
    onSuccess: () => {
      // Invalidate team queries to refresh the data
      queryClient.invalidateQueries({ queryKey: ["teams"] });
    },
    onError: (error: any) => {
      console.error("Selection action failed:", error);
    },
  });

  // Setup filters with our new helper hook
  const { filterSelects, filteredItems } = useDataTableFilters(teams, {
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

  // Action button for adding a new team
  const actionButtons = (
    <Button
      color="primary"
      variant="solid"
      onPress={() => navigate("/teams/new")}
    >
      + Lägg till lag
    </Button>
  );

  return (
    <DataTable<ITeam>
      items={filteredItems}
      columns={createTeamTableColumns(handleEdit)}
      getRowKey={(team) => team.id}
      initialSortDescriptor={{ column: "name", direction: "ascending" }}
      title="Lagöversikt"
      searchPlaceholder="Sök lag..."
      noDataContent="Inga lag hittades"
      loadingContent="Laddar lag..."
      filterFunction={filterTeams}
      sortFunction={sortTeams}
      actionButtons={actionButtons}
      filterSelects={filterSelects}
      selectionMode="multiple"
      selectionActions={selectionActions}
    />
  );
}
