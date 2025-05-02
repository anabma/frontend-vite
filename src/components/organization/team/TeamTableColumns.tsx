import { Button, Chip } from "@heroui/react";

import { Column } from "@/components/common/DataTable";
import { ITeam } from "@/types/models/team";

export function createTeamTableColumns(
  onEdit: (team: ITeam) => void,
): Column<ITeam>[] {
  return [
    {
      name: "Lagnamn",
      uid: "name",
      sortable: true,
      renderCell: (team) => (
        <div className="font-medium">
          {team.gender} {team.year}
        </div>
      ),
    },
    {
      name: "Årskull",
      uid: "year",
      sortable: true,
    },
    {
      name: "Tränare",
      uid: "coaches",
      sortable: true,
      renderCell: (team) => (
        <div className="flex flex-col gap-1">
          {team.coaches && team.coaches.length > 0 ? (
            team.coaches.map((coach, index) => (
              <div key={index} className="text-sm">
                {coach.firstName} {coach.lastName}
              </div>
            ))
          ) : (
            <span className="text-gray-500">Ingen tränare</span>
          )}
        </div>
      ),
    },
    {
      name: "Spelform",
      uid: "format",
      sortable: true,
      renderCell: (team) => (
        <Chip size="sm" variant="flat" color="primary" className="capitalize">
          {team.format?.name || "Ej angiven"}
        </Chip>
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
