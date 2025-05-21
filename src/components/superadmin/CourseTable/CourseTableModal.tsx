import { useEffect, useState } from "react";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { ICourse } from "@/types/models/course";
import { Button, Input, Textarea } from "@heroui/react";
import { createCourseApiHooks } from "@/services/api/entities/courses";
import { useQueryClient } from "@tanstack/react-query";
import { addToast } from "@heroui/react";

export default function CourseTableModal({
  modalRef,
}: {
  modalRef: React.RefObject<GeneralModalRef>;
}) {
  const queryClient = useQueryClient();
  const { useUpdate, useCreate } = createCourseApiHooks(queryClient);
  const { mutateAsync: updateCourse } = useUpdate();
  const { mutateAsync: createCourse } = useCreate();

  return (
    <div>
      <GeneralModal ref={modalRef} title="Kurs">
        {(data) => {
          const isEditMode = !!data;
          const [name, setName] = useState("");
          const [description, setDescription] = useState("");
          const [learnifierId, setLearnifierId] = useState("");

          useEffect(() => {
            if (data) {
              setName((data as ICourse).name);
              setDescription((data as ICourse).description);
              setLearnifierId((data as ICourse).learnifierId);
            } else {
              setName("");
              setDescription("");
              setLearnifierId("");
            }
          }, [data]);

          const handleSave = async () => {
            try {
              if (data) {
                // Update existing course
                await updateCourse({
                  id: (data as ICourse).id,
                  data: {
                    name,
                    description,
                    learnifierId,
                  },
                });
                addToast({
                  title: "Kursen uppdaterad!",
                  description: "Ändringarna har sparats",
                  color: "success",
                  timeout: 3000,
                });
              } else {
                // Create new course
                await createCourse({
                  name,
                  description,
                  learnifierId,
                  playerCount: 0,
                  trainerCount: 0,
                  image: "",
                });
                addToast({
                  title: "Ny kurs skapad!",
                  description: "Kursen har skapats",
                  color: "success",
                  timeout: 3000,
                });
              }
              modalRef.current?.close();
            } catch (err) {
              console.error("Fel vid sparande:", err);
              addToast({
                title: "Fel vid sparande",
                description: "Något gick fel. Försök igen.",
                color: "danger",
                timeout: 3000,
              });
            }
          };

          return (
            <div className="flex flex-col gap-4">
              <div>
                <label className="font-medium">Titel:</label>
                <Input
                  value={name}
                  onValueChange={setName}
                  placeholder="Ange kursens titel"
                  className="w-full"
                />
              </div>

              <div>
                <label className="font-medium">Beskrivning:</label>
                <Textarea
                  value={description}
                  onValueChange={setDescription}
                  placeholder="Ange kursens beskrivning"
                  className="w-full"
                />
              </div>

              <div>
                <label className="font-medium">Learnifier ID:</label>
                <Input
                  value={learnifierId}
                  onValueChange={setLearnifierId}
                  placeholder="Ange Learnifier ID"
                  className="w-full"
                />
              </div>

              <div className="flex gap-2 justify-end">
                <Button size="sm" color="success" onPress={handleSave}>
                  {isEditMode ? "Spara" : "Skapa"}
                </Button>
              </div>
            </div>
          );
        }}
      </GeneralModal>
    </div>
  );
}
