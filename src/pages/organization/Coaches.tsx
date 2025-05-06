import { useEffect, useState } from "react";

import CoursesCard from "@/components/CoachesInterface/CoursesCard";
import TrainersCard from "@/components/CoachesInterface/TrainersCard";
import { title } from "@/components/primitives";
import useUserStore from "@/store/useUserStore";
import { IOrganization, ITrainer } from "@/types";
import { IInvitationCode } from "@/types/models/invitecode";
import { ReadOneOrganizationResponse } from "@/types/responses";
import SearchFilter from "@/components/CoachesInterface/SearchFilter";
import CourseFilter from "@/components/CoachesInterface/CourseFilter";
import SeatFilter from "@/components/CoachesInterface/SeatFilter";
import TrainerCard from "@/components/CoachesInterface/TrainerCard";

export default function Page() {
  const { user } = useUserStore();
  const [trainers, setTrainers] = useState<ITrainer[]>();
  const [organizationData, setOrganizationData] = useState<IOrganization>();
  const [inviteCodes, setInviteCodes] = useState<IInvitationCode[]>();
  const [seatUserIds, setSeatUserIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>();
  const [courseFilter, setCourseFilter] = useState<string>();
  const [seatFilter, setSeatFilter] = useState<boolean | null>(null);

  useEffect(() => {
    const fetchOrgData = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/organizations/${user?.organizationId}?includeSeats=true&includeUsers=true`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (response.ok) {
          const data: ReadOneOrganizationResponse = await response.json();

          if (data) {
            setTrainers(data.data?.users);
            setOrganizationData(data.data);
          }
        }
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    const fetchInviteCodes = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/organizations/${user?.organizationId}/invite`,
          {
            method: "GET",
            headers: {
              "Content-Type": "application/json",
            },
          },
        );

        if (response.ok) {
          const { message } = await response.json();

          setInviteCodes(message);
        }
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    fetchOrgData();
    fetchInviteCodes();
  }, [user?.organizationId]);

  useEffect(() => {
    if (organizationData) {
      setSeatUserIds(organizationData.seats.map((seat) => seat.userId));
    }
  }, [organizationData]);

  const isFiltered = (trainer: ITrainer) => {
    if (searchTerm) {
      const terms = searchTerm.toLowerCase().split(/\s+/);
      const fullText = [
        trainer.firstName,
        trainer.lastName,
        ...(trainer.courses ?? []),
        ...(trainer.teams?.map((t) => t.year.toString()) ?? []),
      ]
        .join(" ")
        .toLowerCase();

      if (!terms.every((term) => fullText.includes(term))) return false;
    }

    if (seatFilter === true && !seatUserIds.includes(trainer.id)) return false;
    if (seatFilter === false && seatUserIds.includes(trainer.id)) return false;

    return true;
  };

  return (
    <>
      <div>
        <h1 className={title()}>Våra tränare</h1>
        <div className="flex gap-2 justify-center p-5">
          <TrainersCard
            invitedAmount={inviteCodes?.length}
            registeredAmount={trainers?.length}
          />
          <CoursesCard
            avaliableAmount={organizationData?.subscription?.seatLimit}
            usedAmount={organizationData?.seats.length}
          />
        </div>
      </div>
      <div className="bg-green-300 p-5 flex justify-center overflow-scroll">
        <div className="grid grid-cols-7 gap-2 w-3/4">
          <SearchFilter setSearchTerm={setSearchTerm} />
          <SeatFilter setSeatFilter={setSeatFilter} />
          <CourseFilter setCourseFilter={setCourseFilter} />
          {["Markera", "Namn", "Lag", "Kurser", "Kursplats", ""].map(
            (header) => (
              <div
                key={header}
                className={`text-white ${header == "Namn" ? `col-span-2` : `col-span-1`}`}
              >
                {header}
              </div>
            ),
          )}
          {trainers
            ?.filter(isFiltered)
            .map((trainer) => (
              <TrainerCard
                key={trainer.id}
                activeCourse={seatUserIds.includes(trainer.id)}
                trainer={trainer}
              />
            ))}
        </div>
      </div>
    </>
  );
}
