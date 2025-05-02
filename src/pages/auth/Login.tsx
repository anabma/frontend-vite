import Section from "@/components/layout/Section";
import SwitchUser from "@/components/testing/SwitchUser";

export default function Page() {
  return (
    <Section>
      <h1>Choose what role to log in as</h1>
      <SwitchUser />
    </Section>
  );
}
