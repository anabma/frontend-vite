import { Button, Chip } from "@heroui/react";
import { Icon } from "@iconify/react";

import { useApi } from "@/services/useApi";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { ITeam, IUser, ICourse } from "@/types";
import Logo from "@/assets/logo_02.svg";

export default function CoachModal({ user }: { user: IUser }) {
  const api = useApi();

  function getFormatById(id: string) {
    const { data: formatResponse } = api.gameformats.useById(id);

    return formatResponse?.data;
  }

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
      <div className="font-bold">Lag</div>
      {user.teams && user.teams.length > 0 ? (
        <div>
          {user.teams.map((team: ITeam) => (
            <div key={team.id} className="list-card flex gap-2 items-center">
              <Icon icon="famicons:football-outline" fontSize={30} />
              <div className="mr-auto">
                {team.gender} {team.year}
              </div>
              {
                <Chip size="sm" variant="bordered">
                  Spelformat: {getFormatById(team?.gameFormatId ?? "")?.name}
                </Chip>
              }
            </div>
          ))}
        </div>
      ) : (
        <div>Inga lag.</div>
      )}
      <div className="font-bold">Kurser</div>
      {user.courses && user.courses.length > 0 ? (
        <div>
          {user.courses.map((course: ICourse) => (
            <div key={course.id} className="list-card flex gap-2 items-center">
              <Icon icon="ri:progress-2-line" fontSize={30} />
              <div className="mr-auto">{course.name}</div>
              {<Button size="sm">Visa kurs</Button>}
            </div>
          ))}
        </div>
      ) : (
        <div>Inga kurser.</div>
      )}
    </>
  );
}
