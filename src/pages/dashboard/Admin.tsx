import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import Section from "@/components/layout/Section";
import StatisticsCard from "@/components/organization/cards/StatisticsCard";
import AvailableSeats from "@/components/organization/cards/AvailableSeats";
import ChangeRole from "@/components/MyAccount/ChangeRole";

export default function AdminDashboard() {
  return (
    <>
      <WelcomeMessage />
      <Section>
        <ChangeRole />
      </Section>
      <div className="bg-branding3">
        <Section>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <StatisticsCard />
            <AvailableSeats className="bg-white" />
          </div>
        </Section>
      </div>
    </>
  );
}
