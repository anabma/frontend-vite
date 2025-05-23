import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import MyCourses from "@/components/dashboard/User/MyCourses/Index";
import Section from "@/components/layout/Section";
import ChangeRole from "@/components/MyAccount/ChangeRole";

export default function Page() {
  return (
    <>
      <WelcomeMessage />
      <Section>
        <ChangeRole />
      </Section>
      <Section className="bg-branding3">
        <MyCourses />
      </Section>
    </>
  );
}
