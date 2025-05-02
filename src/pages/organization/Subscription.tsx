import Section from "@/components/layout/Section";
import AvailibleSeats from "@/components/organization/AvailibleSeats";
import PaymentMethod from "@/components/organization/PaymentMethod";
import PaymentsList from "@/components/organization/PaymentsList";
import PaymentsListMobile from "@/components/organization/PaymentListMobile";
import SubscriptionCost from "@/components/organization/SubscriptionCost";

export default function Page() {
  return (
    <>
      <Section>
        <h1 className="text-3xl sm:text-5xl mb-8">Hantera abonnemang</h1>
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <SubscriptionCost />
          <AvailibleSeats />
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
