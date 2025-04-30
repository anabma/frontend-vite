import { TeamItemProps } from "@/types/models/team";

export default function TeamItem({ team }: TeamItemProps) {
  return (
    <div className="p-4 border-2 flex gap-4">
      <div>
        {team.gender} {team.year}
      </div>
      <div>
        {team.coaches.map((coach) => (
          <>
            {coach.firstName} {coach.lastName}
          </>
        ))}
      </div>
    </div>
  );
}
