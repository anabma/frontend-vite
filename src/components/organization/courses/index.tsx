import { Column } from "@/components/common/DataTable/types";
import { IUser } from "@/types/models/user";
import { ITeam } from "@/types/models/team";
import DefaultLogo from "@/assets/logo_02.svg";
import { Chip } from "@heroui/react";

// Shared column definitions for coaches
export const coachColumns: Column<IUser>[] = [
  {
    uid: "name",
    name: "Tränare",
    sortable: true,
    renderCell: (coach) => (
      <div className="flex items-center gap-3">
        <img
          src={coach.profileImage || DefaultLogo}
          alt="profilbild"
          width="25"
          className="rounded-full"
        />
        <div className="font-medium">{coach.fullName}</div>
      </div>
    ),
  },
  {
    uid: "teams",
    name: "Lag",
    sortable: true,
    renderCell: (coach) => (
      <div className="font-normal text-sm text-gray-600">
        {coach.teams?.length
          ? coach.teams.map((team, index) => (
              <span key={index}>
                {team.gender} {team.year}
                {index < coach.teams!.length - 1 ? ", " : ""}
              </span>
            ))
          : "Inga lag"}
      </div>
    ),
  },
  {
    uid: "status",
    name: "Status",
    sortable: true,
    renderCell: () => (
      <Chip color="success" variant="flat" size="sm">
        Godkänd
      </Chip>
    ),
  },
  {
    uid: "actions",
    name: "Hantera",
    renderCell: () => (
      <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
        Hantera tränare
      </button>
    ),
  },
];

// Shared column definitions for teams
export const teamColumns: Column<ITeam & { coaches: IUser[] }>[] = [
  {
    uid: "name",
    name: "Lag",
    sortable: true,
    renderCell: (team) => (
      <div className="flex items-center gap-3">
        <img src={DefaultLogo} alt="lag" width="25" className="rounded-full" />
        <div className="font-medium">{`${team.gender} ${team.year}`}</div>
      </div>
    ),
  },
  {
    uid: "coaches",
    name: "Tränare",
    sortable: true,
    renderCell: (team) => (
      <div className="font-normal text-sm text-gray-600">
        {team.coaches && team.coaches.length > 0
          ? team.coaches.map((coach, index) => (
              <span key={coach.id}>
                {coach.fullName}
                {index < team.coaches.length - 1 ? ", " : ""}
              </span>
            ))
          : "Inga tränare"}
      </div>
    ),
  },
  {
    uid: "status",
    name: "Status",
    sortable: true,
    renderCell: () => (
      <Chip color="success" variant="flat" size="sm">
        Godkänd
      </Chip>
    ),
  },
  {
    uid: "actions",
    name: "Hantera",
    renderCell: () => (
      <button className="border border-gray-300 px-3 py-1 rounded-md text-sm">
        Hantera lag
      </button>
    ),
  },
];
