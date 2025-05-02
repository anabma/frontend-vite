import { useNavigate } from "react-router-dom";

import { createOrgTableColumns } from "./OrgTableColumns";
import { filterOrgs, sortOrgs } from "./OrgTableUtils";
// import { useTeamSelectionActions } from "./TeamSelectionActions";

import DataTable from "@/components/common/DataTable";
import { IOrganization } from "@/types/models/organization";
import { useTableActions } from "@/components/common/DataTable/hooks";

export default function OrgTable({ orgs }: { orgs: IOrganization[] }) {
  const navigate = useNavigate();

  // Setup table actions
  const { handleEdit } = useTableActions<IOrganization>(orgs, {
    onEdit: (org) => navigate(`/organizations/${org.id}`),
  });

  const columns = createOrgTableColumns(handleEdit);

  return (
    <DataTable<IOrganization>
      items={orgs}
      columns={columns}
      getRowKey={(item) => item.id}
      initialSortDescriptor={{ column: "name", direction: "ascending" }}
      title="Föreningar"
      searchPlaceholder="Sök föreningar..."
      noDataContent="Inga föreningar hittades"
      loadingContent="Laddar föreningar..."
      filterFunction={filterOrgs}
      sortFunction={sortOrgs}
      // actionButtons={actionButtons}
      selectionMode="multiple"
      // selectionActions={selectionActions}
    />
  );
}
