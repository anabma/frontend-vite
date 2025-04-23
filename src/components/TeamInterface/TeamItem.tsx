interface TeamItemProps {
  team: ITeam;
}

export default function TeamItem({ team }: TeamItemProps) {
  return (
    <li className="p-4 border-2 flex gap-4">
      <span>Hammarby IK</span>
      <span>{team.gender}</span>
    </li>
  );
}
