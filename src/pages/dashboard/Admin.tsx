import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import Section from "@/components/layout/Section";
import StatisticsCard from "@/components/organization/cards/StatisticsCard";
import SeatsCard from "@/components/organization/cards/SeatsCard";
import ChangeRole from "@/components/MyAccount/ChangeRole";
import MyCourses from "@/components/dashboard/User/UserCourses";

export default function AdminDashboard() {
  return (
    <>
      <WelcomeMessage />
      <Section>
        <ChangeRole />
      </Section>
      <Section className="bg-branding3">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <StatisticsCard />
          <SeatsCard className="bg-white" />
        </div>
      </Section>
      <Section className="bg-branding3">
        <MyCourses />
      </Section>
    </>
  );
}
