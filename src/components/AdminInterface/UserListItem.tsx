import { Button } from "@heroui/react";

import { ITeam } from "@/types";

export default function UserListItem({
  name,
  email,
  teams,
}: {
  name: string;
  email: string;
  teams: ITeam[];
}) {
  return (
    <li className="border-2 list-none flex items-center justify-between">
      <div>
        <h6>{name}</h6>
        <p>{email}</p>
      </div>
      <div className="flex">
        <ul className="flex gap-2">
          {teams.map((team) => (
            <li key={team.gender + " " + team.year}>
              {team.gender} {team.year}
            </li>
          ))}
        </ul>
      </div>
      <Button>Se profil</Button>
    </li>
  );
}
