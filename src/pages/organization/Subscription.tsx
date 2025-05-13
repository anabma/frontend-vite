import { useEffect, useState } from "react";

import Section from "@/components/layout/Section";
import AvailableSeats from "@/components/organization/AvailableSeats";
import PaymentMethod from "@/components/organization/PaymentMethod";
import PaymentsList from "@/components/organization/PaymentsList";
import PaymentsListMobile from "@/components/organization/PaymentListMobile";
import SubscriptionCost from "@/components/organization/SubscriptionCost";
import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import { IOrganization } from "@/types";

export default function Page() {
  const { user } = useUserStore();
  const orgId = user?.organizationId;
  const api = useApi();

  // Get organization data
  const {
    data: organizationData,
    isLoading,
    error,
  } = api.organizations.useById(orgId);

  // Get organization seats
  const { data: seatsData, isLoading: isLoadingSeats } =
    api.seats.useOrganizationSeats(orgId);

  const organization = organizationData?.data;
  const seats = seatsData?.data || [];

  // Create a merged organization object with seats
  const organizationWithSeats = organization
    ? {
        ...organization,
        seats: seats || organization.seats || [],
      }
    : null;

  const isError = !!error;

  if (isLoading || isLoadingSeats) return <Section>Laddar förening...</Section>;
  if (isError)
    return <Section>Fel: {error?.message || "Något gick fel"}</Section>;
  if (!organization) return <Section>Föreningen kunde inte hittas.</Section>;

  return (
    <>
      <Section>
        <h1 className="text-4xl sm:text-6xl mb-8">Hantera abonnemang</h1>
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <SubscriptionCost organization={organization} />
          <AvailableSeats
            organization={organizationWithSeats as IOrganization}
          />
        </div>
      </Section>
      <Section className="bg-primary">
        <h2 className="text-white text-3xl sm:text-5xl mb-8">
          Betalningsmetod
        </h2>
        <PaymentMethod />
        <h2 className="text-white text-3xl sm:text-5xl mb-8">
          Tidigare betalningar
        </h2>
        <PaymentsListMobile />
        <PaymentsList />
      </Section>
    </>
  );
}
