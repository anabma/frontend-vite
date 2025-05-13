import { useState, useRef } from "react";

import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import { IOrganization, ITrainer, IInvitationCode } from "@/types";
import { ReadOneOrganizationResponse } from "@/types/responses";
import Section from "@/components/layout/Section";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import StatsCard from "@/components/common/StatsCard";
import CoachTable from "@/components/organization/CoachTable";
import InvitesModal from "@/components/organization/InvitesModal";
import SendInviteModal from "@/components/organization/SendInviteModal";

export default function Page() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  // Get coaches
  const { data: usersResponse } = api.users.useFilterUsers({
    organizationId: user?.organizationId,
    role: "USER",
  });

  // Get seats
  const { data: seatsResponse } = api.seats.useOrganizationSeats(orgId);

  // Get invite codes
  const { data: invitesResponse } =
    api.organizations.useOrganizationInvites(orgId);

  const coaches = usersResponse?.data || [];
  const invites = invitesResponse?.data || [];
  const coachesAmount = usersResponse?.meta?.total || 0;
  const invitesAmount = invitesResponse?.meta?.total || 0;
  const usedSeatsAmount = seatsResponse?.data.length || 0;
  const seatLimit = user?.organization?.subscription?.seatLimit || 0;

  // Modals
  const invitesModalRef = useRef<GeneralModalRef>(null);
  const sendInviteModalRef = useRef<GeneralModalRef>(null);

  // Old useState
  const [trainers, setTrainers] = useState<ITrainer[]>();
  const [organizationData, setOrganizationData] = useState<IOrganization>();
  const [inviteCodes, setInviteCodes] = useState<IInvitationCode[]>();
  // const [seatUserIds, setSeatUserIds] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState<string>();
  const [courseFilter, setCourseFilter] = useState<string>();
  const [seatFilter, setSeatFilter] = useState<boolean | null>(null);

  // useEffect(() => {
  //   const fetchInviteCodes = async () => {
  //     try {
  //       const response = await fetch(
  //         `http://localhost:3000/organizations/${user?.organizationId}/invite`,
  //         {
  //           method: "GET",
  //           headers: {
  //             "Content-Type": "application/json",
  //           },
  //         }
  //       );

  //       if (response.ok) {
  //         const { message } = await response.json();

  //         setInviteCodes(message);
  //       }
  //     } catch (error) {
  //       console.error("Error: ", error);
  //     }
  //   };

  //   fetchInviteCodes();
  // }, [user?.organizationId]);

  // useEffect(() => {
  //   if (organizationData) {
  //     setSeatUserIds(organizationData.seats.map((seat) => seat.userId));
  //   }
  // }, [organizationData]);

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
          {/* Tränare */}
          <StatsCard
            buttons={[
              {
                label: "Bjud in tränare",
                action: () => sendInviteModalRef.current?.open(),
              },
              {
                label: "Visa inbjudningar",
                action: () => invitesModalRef.current?.open(),
              },
            ]}
          >
            <div className="text-lg font-bold">Tränare</div>
            <div>
              <span>Registrerade: </span> {coachesAmount}
            </div>
            <div>
              <span>Inbjudna: </span> {invitesAmount}
            </div>
          </StatsCard>

          {/* Kursplatser */}
          <StatsCard buttons={[{ label: "Ändra abonnemang" }]}>
            <div className="text-lg font-bold">Kursplatser</div>
            <div>
              <span>Tillgängliga: </span> {seatLimit}
            </div>
            <div>
              <span>Använda: </span> {usedSeatsAmount}
            </div>
            <div>
              <span>Lediga: </span> {seatLimit! - usedSeatsAmount!}
            </div>
          </StatsCard>
        </div>
      </div>

      <CoachTable coaches={coaches} />

      {/* Modal: Inbjudningar */}
      <GeneralModal ref={invitesModalRef} title="Inbjudningar">
        {(data) => <InvitesModal />}
      </GeneralModal>

      {/* Modal: Skicka inbjudningar */}
      <GeneralModal ref={sendInviteModalRef} title="Bjud in till föreningen">
        {(data) => <SendInviteModal />}
      </GeneralModal>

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
