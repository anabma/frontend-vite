import { useState, useRef } from "react";
import { Selection } from "@heroui/react";
import { useNavigate } from "react-router-dom";
import { useQueryClient } from "@tanstack/react-query";

import { createCoachTableColumns } from "./CoachTableColumns";
import { filterCoaches, sortCoaches } from "./CoachTableUtils";
// import { useCoachSelectionActions } from "./CoachSelectionActions";
import CoachTableModal from "./CoachTableModal";

import DataTable from "@/components/common/DataTable";
import { useDataTableFilters } from "@/components/common/DataTable/hooks";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { IUser } from "@/types/models/user";
import { useTableActions } from "@/components/common/DataTable/hooks";

export default function CoachTable({ coaches }: { coaches: IUser[] }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const modalRef = useRef<GeneralModalRef>(null);
  const [selectedCoach, setSelectedCoach] = useState<IUser | null>(null);

  //Setup table actions
  const { handleEdit } = useTableActions<IUser>(coaches, {
    onEdit: (user) => {
      setSelectedCoach(user);
      modalRef.current?.open();
    },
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
        {(data) => <CoachTableModal user={selectedCoach as IUser} />}
      </GeneralModal>
    </>
  );
}
