import { Button } from "@heroui/react";
import { useQueryClient } from "@tanstack/react-query";
import { useRef, useState } from "react";

import { createTeamTableColumns } from "./TeamTableColumns";
import { filterTeams, sortTeams } from "./TeamTableUtils";
import { useTeamSelectionActions } from "./TeamSelectionActions";
import AddTeamModal from "./AddTeamModal";
import ManageTeamModal from "./ManageTeamModal";

import DataTable from "@/components/common/DataTable";
import { useDataTableFilters } from "@/components/common/DataTable/hooks";
import { TeamTableProps, ITeam } from "@/types/models/team";
import { useTableActions } from "@/components/common/DataTable/hooks";
import { GeneralModalRef } from "@/components/common/Modal";

export default function TeamTable({ teams }: TeamTableProps) {
  const queryClient = useQueryClient();
  const addTeamModalRef = useRef<GeneralModalRef>(null);
  const manageTeamModalRef = useRef<GeneralModalRef>(null);
  const [selectedTeam, setSelectedTeam] = useState<ITeam | null>(null);

  // Setup table actions
  const { handleEdit } = useTableActions<ITeam>(teams, {
    onEdit: (team) => {
      setSelectedTeam(team);
      manageTeamModalRef.current?.open(team);
    },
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
      onPress={() => addTeamModalRef.current?.open()}
    >
      + Lägg till lag
    </Button>
  );

  return (
    <>
      <DataTable<ITeam>
        items={filteredItems}
        columns={createTeamTableColumns(handleEdit)}
        getRowKey={(team) => team.id}
        initialSortDescriptor={{ column: "coaches", direction: "ascending" }}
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
      <AddTeamModal modalRef={addTeamModalRef} />
      <ManageTeamModal modalRef={manageTeamModalRef} team={selectedTeam} />
    </>
  );
}
