import { useRef } from "react";

import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import EditSubscriptionModal from "@/components/organization/modals/EditSubscriptionModal";
import SeatsModal from "@/components/organization/modals/SeatsModal";
import StatsCard from "@/components/common/StatsCard";

export default function SeatsCard() {
  const api = useApi();
  const { user } = useUserStore();
  const orgId = user?.organizationId;

  // Modals
  const seatsModalRef = useRef<GeneralModalRef>(null);
  const subscriptionModalRef = useRef<GeneralModalRef>(null);

  const { data: seatsResponse } = api.seats.useOrganizationSeats(orgId);

  const usedSeatsAmount = seatsResponse?.data.length || 0;
  const seatLimit = user?.organization?.subscription?.seatLimit || 0;

  return (
    <>
      <StatsCard
        buttons={[
          {
            label: "Hantera kursplatser",
            action: () => seatsModalRef.current?.open(),
          },
          {
            label: "Ändra abonnemang",
            action: () => subscriptionModalRef.current?.open(),
          },
        ]}
      >
        <div className="text-xl font-bold">Kursplatser</div>
        <div>
          <span className="font-semibold">Tillgängliga:</span> {seatLimit} st
        </div>
        <div>
          <span className="font-semibold">Använda:</span> {usedSeatsAmount} st
        </div>
        <div>
          <span className="font-semibold">Lediga:</span> {seatLimit! - usedSeatsAmount!} st
        </div>
      </StatsCard>

      {/* Modal: Hantera kursplatser */}
      <GeneralModal ref={seatsModalRef} title="Hantera kursplatser">
        {(data) => <SeatsModal />}
      </GeneralModal>

      {/* Modal: Ändra abonnemang */}
      <GeneralModal ref={subscriptionModalRef} title="Ändra abonnemang">
        {(data) => <EditSubscriptionModal />}
      </GeneralModal>
    </>
  );
}
