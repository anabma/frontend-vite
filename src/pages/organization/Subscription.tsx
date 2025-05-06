import { useEffect, useState } from "react";

import Section from "@/components/layout/Section";
import AvailibleSeats from "@/components/organization/AvailibleSeats";
import PaymentMethod from "@/components/organization/PaymentMethod";
import PaymentsList from "@/components/organization/PaymentsList";
import PaymentsListMobile from "@/components/organization/PaymentListMobile";
import SubscriptionCost from "@/components/organization/SubscriptionCost";
import { IOrganization } from "@/types";

export default function Page() {
  const [organization, setOrganization] = useState<IOrganization | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<any>(null);

  const orgId = "2bb4c395-6dcf-482a-9ce4-445405e89718";

  useEffect(() => {
    const fetchOrganization = async () => {
      try {
        const response = await fetch(
          `http://localhost:3000/organizations/${orgId}?includeSeats=true`
        );

        if (!response.ok) {
          throw new Error("Något gick fel när data hämtades.");
        }

        const data = await response.json();

        setOrganization(data.data);
        setIsLoading(false);
      } catch (error) {
        setIsError(true);
        setError(error);
        setIsLoading(false);
      }
    };

    fetchOrganization();
  }, [orgId]);

  if (isLoading) return <div>Laddar organisation...</div>;
  if (isError) return <div>Fel: {error?.message}</div>;
  if (!organization) return <div>Organisationen kunde inte hittas.</div>;

  return (
    <>
      <Section>
        <h1 className="text-4xl sm:text-6xl mb-8">Hantera abonnemang</h1>
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <SubscriptionCost organization={organization} />
          <AvailibleSeats organization={organization} />
        </div>
      </Section>
      <Section className="bg-green-700">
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
