import { Button } from "@heroui/react";

import { ITrainer } from "@/types";

export default function TrainerCard({
  trainer,
  activeCourse,
}: {
  trainer: ITrainer;
  activeCourse: boolean;
}) {
  return (
    <div className="col-span-7 bg-white rounded-[6px] grid grid-cols-7  items-center">
      <input className="h-1/2" type="checkbox" />
      <div key={trainer.firstName + trainer.lastName} className="col-span-2">
        {trainer.firstName + " " + trainer.lastName}
      </div>
      <div>
        {trainer.teams &&
          trainer.teams.map((team) => {
            return <>{team.gender + " " + team.year}</>;
          })}
      </div>
      <div>&lt;Courses Placeholder&gt;</div>
      <div className="text-center">{activeCourse ? "✓" : ""}</div>
      <div>
        <Button>Hantera</Button>
      </div>
    </div>
  );
}
