import { Button, Chip } from "@heroui/react";

import { Column } from "@/components/common/DataTable";
import { IOrganization } from "@/types/models/organization";

export function createOrgTableColumns(
  onEdit: (org: IOrganization) => void,
): Column<IOrganization>[] {
  return [
    { name: "Namn", uid: "name", sortable: true },
    {
      name: "Admin",
      uid: "owner.fullName",
      sortable: true,
      renderCell: (org) => <>{org.owner.fullName}</>,
    },
    {
      name: "Åtgärder",
      uid: "actions",
      renderCell: (item) => (
        <div className="flex justify-end">
          <Button
            size="sm"
            color="primary"
            variant="light"
            onPress={() => onEdit(item)}
          >
            Hantera
          </Button>
        </div>
      ),
    },
  ];
}
