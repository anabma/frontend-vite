import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import MyCourses from "@/components/dashboard/User/MyCourses/Index";
import Section from "@/components/layout/Section";

export default function Page() {
  return (
    <>
      <WelcomeMessage />
      <Section className="bg-branding3">
        <MyCourses />
      </Section>
    </>
  );
}
