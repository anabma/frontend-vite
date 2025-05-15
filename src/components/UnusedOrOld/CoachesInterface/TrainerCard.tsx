import { Button } from "@heroui/react";
import { useRef } from "react";

import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { ITrainer } from "@/types";

export default function TrainerCard({
  trainer,
  activeCourse,
}: {
  trainer: ITrainer;
  activeCourse: boolean;
}) {
  const modalRef = useRef<GeneralModalRef>(null);

  const handleOpenCourse = (trainer: ITrainer) => {
    modalRef.current?.open(trainer);
  };

  function TrainerModal({ trainer }: { trainer: ITrainer }) {
    console.log(trainer);

    return (
      <div>
        <p className="flex text-xl font-semibold">
          {trainer.firstName + " " + trainer.lastName}
        </p>
        <p className="flex text-xl">{trainer.email}</p>
        {trainer.teams &&
          trainer.teams.map((team) => {
            return <div key={team.id}>{team.gender + " " + team.year}</div>;
          })}
        {trainer.courses &&
          trainer.courses.map((course) => {
            return <>{course}</>;
          })}
      </div>
    );
  }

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
        <Button onPress={() => handleOpenCourse(trainer)}>Hantera</Button>
      </div>
      <GeneralModal ref={modalRef}>
        {(trainer) => <TrainerModal trainer={trainer as ITrainer} />}
      </GeneralModal>
    </div>
  );
}
