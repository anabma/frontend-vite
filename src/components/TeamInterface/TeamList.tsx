import TeamItem from "./TeamItem";

import { TeamListProps } from "@/types/models/team";

export default function TeamList({ teams }: TeamListProps) {
  return (
    <ul className="flex flex-col gap-8">
      {teams.map((team) => (
        <TeamItem key={team.id} team={team} />
      ))}
    </ul>
  );
}
