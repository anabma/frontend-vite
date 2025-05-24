import { useEffect, useState } from "react";

import Section from "@/components/layout/Section";
import AvailableSeats from "@/components/organization/cards/AvailableSeats";
import PaymentMethod from "@/components/organization/PaymentMethod";
import PaymentsList from "@/components/organization/PaymentsList";
import PaymentsListMobile from "@/components/organization/PaymentListMobile";
import SubscriptionCost from "@/components/organization/cards/SubscriptionCost";
import useUserStore from "@/store/useUserStore";
import { IOrganization } from "@/types";

export default function Page() {
  const { user } = useUserStore();
  const organization = user?.organization;

  return (
    <>
      <Section>
        <h1 className="mb-8">Hantera abonnemang</h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          <SubscriptionCost />
          <AvailableSeats />
        </div>
      </Section>

      <Section className="bg-branding3">
        <h2 className="text-white mb-4">Betalningsmetod</h2>
        <PaymentMethod />
        <h2 className="text-white mb-4">Tidigare betalningar</h2>
        <PaymentsListMobile />
        <PaymentsList />
      </Section>
    </>
  );
}
