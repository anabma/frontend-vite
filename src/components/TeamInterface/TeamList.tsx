import TeamItem from "./TeamItem";

export default function TeamList({ teams }: Props) {
  return (
    <ul className="flex flex-col gap-8">
      {teams.map((team) => (
        <TeamItem key={team.id} team={team} />
      ))}
    </ul>
  );
}
