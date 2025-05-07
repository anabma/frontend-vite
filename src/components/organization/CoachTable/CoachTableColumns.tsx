import { Button, Chip } from "@heroui/react";

import { Column } from "@/components/common/DataTable";
import { IUser } from "@/types/models/user";

export function createCoachTableColumns(
  onEdit: (user: IUser) => void,
): Column<IUser>[] {
  return [
    {
      name: "Namn",
      uid: "name",
      sortable: true,
      renderCell: (user) => <div className="font-medium">{user.fullName}</div>,
    },
    {
      name: "Lag",
      uid: "teams",
      sortable: true,
      renderCell: (coach) => (
        <div className="flex flex-col gap-1">
          {coach.teams && coach.teams.length > 0 ? (
            coach.teams.map((team, index) => (
              <div key={index} className="text-sm">
                {team.gender} {team.year}
              </div>
            ))
          ) : (
            <span className="text-gray-500">Inga lag</span>
          )}
        </div>
      ),
    },
    {
      name: "Åtgärder",
      uid: "actions",
      renderCell: (team) => (
        <div className="flex justify-end">
          <Button
            size="sm"
            color="primary"
            variant="light"
            onPress={() => onEdit(team)}
          >
            Hantera
          </Button>
        </div>
      ),
    },
  ];
}
