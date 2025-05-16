import { useState, useRef, useEffect } from "react";
import { Selection } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import CoachModal from "../modals/CoachModal";

import { createCoachTableColumns } from "./CoachTableColumns";
import { filterCoaches, sortCoaches } from "./CoachTableUtils";
// import { useCoachSelectionActions } from "./CoachSelectionActions";

import DataTable from "@/components/common/DataTable";
import { useDataTableFilters } from "@/components/common/DataTable/hooks";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { IUser } from "@/types/models/user";
import { useTableActions } from "@/components/common/DataTable/hooks";

interface CoachTableProps {
  coaches: IUser[];
  isLoading?: boolean;
  onCoachChange?: () => void;
}

export default function CoachTable({
  coaches,
  isLoading,
  onCoachChange,
}: CoachTableProps) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const modalRef = useRef<GeneralModalRef>(null);
  const [selectedCoach, setSelectedCoach] = useState<IUser | null>(null);

  const [refreshKey, setRefreshKey] = useState(0);

  //Setup table actions
  const { handleEdit } = useTableActions<IUser>(coaches, {
    onEdit: (user) => {
      setSelectedCoach(user);
      modalRef.current?.open();
    },
  });

  // Handle team changes
  const handleTeamChange = () => {
    // Invalidate queries to refresh data
    queryClient.invalidateQueries({ queryKey: ["filtered-users"] });

    // Also invalidate the specific user if selected
    if (selectedCoach) {
      queryClient.invalidateQueries({ queryKey: ["users", selectedCoach.id] });
    }

    // Call the parent's refresh callback
    if (onCoachChange) onCoachChange();
  };

  useEffect(() => {
    if (selectedCoach) {
      const updatedCoach = coaches.find((c) => c.id === selectedCoach.id);

      if (updatedCoach) {
        setSelectedCoach(updatedCoach);
        setRefreshKey((prev) => prev + 1);
      }
    }
  }, [coaches, selectedCoach?.id]);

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

  // function selectCoach(selection: Selection) {
  //   modalRef.current?.open();
  // }

  return (
    <>
      <DataTable<IUser>
        items={coaches}
        columns={createCoachTableColumns(handleEdit)}
        getRowKey={(team) => team.id}
        initialSortDescriptor={{ column: "name", direction: "ascending" }}
        title="Tränare"
        searchPlaceholder="Sök tränare..."
        noDataContent="Inga tränare hittades"
        loadingContent="Laddar tränare..."
        filterFunction={filterCoaches}
        sortFunction={sortCoaches}
        // filterSelects={filterSelects}
        // selectionActions={selectionActions}
        // onSelectionChange={selectCoach}
        selectionMode="multiple"
      />
      <GeneralModal ref={modalRef} title="Hantera tränare">
        {() => (
          <CoachModal
            key={`coach-modal-${selectedCoach?.id}-${refreshKey}`}
            user={selectedCoach as IUser}
            onTeamChange={handleTeamChange}
          />
        )}
      </GeneralModal>
    </>
  );
}
