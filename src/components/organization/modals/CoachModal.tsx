import { useState, useRef } from "react";
import { Button, Chip, Tooltip, addToast } from "@heroui/react";
import { Icon } from "@iconify/react";

import { useApi } from "@/services/useApi";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import AddTeamModal from "@/components/organization/modals/AddTeamModal";
import { ITeam, IUser, ICourse } from "@/types";
import Logo from "@/assets/logo_02.svg";

export default function CoachModal({ user }: { user: IUser }) {
  const api = useApi();
  const [isRemoving, setIsRemoving] = useState(false);
  const [selectedTeam, setSelectedTeam] = useState<ITeam | null>(null);
  const addTeamModalRef = useRef<GeneralModalRef>(null);

  const { mutate: removeCoach } = api.teams.useRemoveCoach();
  const { refetch: refetchUser } = api.users.useById(user.id);

  function getFormatById(id: string) {
    const { data: formatResponse } = api.gameformats.useById(id);

    return formatResponse?.data;
  }

  function handleRemoveTeam(teamId: string) {
    setIsRemoving(true);

    removeCoach(
      { teamId, userId: user.id },
      {
        onSuccess: () => {
          addToast({
            title: "Tränare borttagen",
            description: `${user.fullName} har tagits bort från laget.`,
            timeout: 5000,
          });
          setIsRemoving(false);
          refetchUser();
        },
        onError: (error) => {
          addToast({
            title: "Fel",
            description: "Kunde inte ta bort tränaren från laget.",
            color: "danger",
            timeout: 5000,
          });
          setIsRemoving(false);
        },
      }
    );
  }

  const onTeamAdded = () => {
    addTeamModalRef.current?.close();
    refetchUser();
  };

  return (
    <>
      {/* User info */}
      <div className="flex w-full gap-4">
        <img
          src={user.profileImage || Logo}
          alt="Profile"
          className="circle-img max-w-[50px]"
        />
        <div className="flex-1">
          <div className="font-bold text-xl">{user.fullName}</div>
          <div className="text-gray-500">{user.email}</div>
        </div>
        <div className="flex flex-col gap-2">
          <Button size="sm">Kursplats</Button>
          <Button size="sm">Lägg till kursplats</Button>
        </div>
      </div>
      {/* Teams */}
      <div className="flex items-center gap-2 justify-between mt-4">
        <div className="font-bold text-xl">Lag</div>
        <Button
          size="sm"
          variant="light"
          endContent={<Icon icon="fluent:add-12-filled" />}
          onPress={() => addTeamModalRef.current?.open()}
        >
          Lägg till
        </Button>
      </div>
      {user.teams && user.teams.length > 0 ? (
        <div>
          {user.teams.map((team: ITeam) => (
            <div key={team.id} className="list-card flex gap-2 items-center">
              <Icon icon="famicons:football-outline" fontSize={30} />
              <div className="mr-auto">
                {team.gender} {team.year}
              </div>

              <Chip size="sm" variant="bordered">
                Spelformat: {getFormatById(team?.gameFormatId ?? "")?.name}
              </Chip>

              <Tooltip content="Ta bort lag">
                <Button
                  isIconOnly
                  size="sm"
                  className="p-[5px] text-cyan-800"
                  variant="light"
                  radius="full"
                  aria-label="Ta bort från lag"
                  onPress={() => handleRemoveTeam(team.id)}
                >
                  <Icon icon="gg:remove" fontSize={32} />
                </Button>
              </Tooltip>
            </div>
          ))}
        </div>
      ) : (
        <div>Inga lag.</div>
      )}
      {/* Courses */}
      <div className="flex items-center gap-2 justify-between mt-4">
        <div className="font-bold text-xl">Kurser</div>
        <Button
          size="sm"
          variant="light"
          endContent={<Icon icon="fluent:add-12-filled" />}
        >
          Lägg till
        </Button>
      </div>
      {user.courses && user.courses.length > 0 ? (
        <div>
          {user.courses.map((course: ICourse) => (
            <div key={course.id} className="list-card flex gap-2 items-center">
              <Icon icon="ri:progress-2-line" fontSize={30} />
              <div className="mr-auto">{course.name}</div>
              <Tooltip content="Ta bort kurs">
                <Button
                  isIconOnly
                  size="sm"
                  className="p-[5px] text-cyan-800"
                  variant="light"
                  radius="full"
                  aria-label="Ta bort från lag"
                  // onPress={handleRemoveTeam}
                >
                  <Icon icon="gg:remove" fontSize={32} />
                </Button>
              </Tooltip>
            </div>
          ))}
        </div>
      ) : (
        <div>Inga kurser.</div>
      )}

      {/* Modal: Add team */}
      <GeneralModal ref={addTeamModalRef} title="Lägg till lag" size="md">
        {(data) => <AddTeamModal user={user} />}
      </GeneralModal>
    </>
  );
}
