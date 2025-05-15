import { useState, useRef } from "react";

import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import { IOrganization, ITrainer, IInvitationCode } from "@/types";
import { ReadOneOrganizationResponse } from "@/types/responses";
import Section from "@/components/layout/Section";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import StatsCard from "@/components/common/StatsCard";
import CoachTable from "@/components/organization/CoachTable";
import SeatsCard from "@/components/organization/SeatsCard";
import CoachesCard from "@/components/organization/CoachesCard";

export default function Page() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  // Get coaches
  const { data: usersResponse } = api.users.useFilterUsers({
    organizationId: user?.organizationId,
    role: "USER",
  });
  const coaches = usersResponse?.data || [];

  // Old useState
  const [trainers, setTrainers] = useState<ITrainer[]>();
  const [organizationData, setOrganizationData] = useState<IOrganization>();
  const [inviteCodes, setInviteCodes] = useState<IInvitationCode[]>();
  // const [seatUserIds, setSeatUserIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>();
  const [courseFilter, setCourseFilter] = useState<string>();
  const [seatFilter, setSeatFilter] = useState<boolean | null>(null);

  // const isFiltered = (trainer: ITrainer) => {
  //   if (searchTerm) {
  //     const terms = searchTerm.toLowerCase().split(/\s+/);
  //     const fullText = [
  //       trainer.firstName,
  //       trainer.lastName,
  //       ...(trainer.courses ?? []),
  //       ...(trainer.teams?.map((t) => t.year.toString()) ?? []),
  //     ]
  //       .join(" ")
  //       .toLowerCase();

  //     if (!terms.every((term) => fullText.includes(term))) return false;
  //   }

  //   if (seatFilter === true && !seatUserIds.includes(trainer.id)) return false;
  //   if (seatFilter === false && seatUserIds.includes(trainer.id)) return false;

  //   return true;
  // };

  return (
    <Section>
      <div>
        <h1>Våra tränare</h1>
        <div className="grid grid-cols-2 gap-2 justify-center pb-6">
          <CoachesCard />
          <SeatsCard />
        </div>
      </div>

      <CoachTable coaches={coaches} />

      {/* <div className="bg-green-300 p-5 flex justify-center overflow-scroll">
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
            )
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
      </div> */}
    </Section>
  );
}
