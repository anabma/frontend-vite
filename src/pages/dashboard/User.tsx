import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import MyCourses from "@/components/dashboard/User/MyCourses/Index";
import Section from "@/components/layout/Section";

export default function Page() {
  return (
    <>
      <WelcomeMessage />
      <Section className="bg-primary">
        <MyCourses />
      </Section>
    </>
  );
}
