import Section from "@/components/layout/Section";
import PageManager from "@/app/superadmin/PageManager";

export default function Page() {
  return (
    <Section>
      <h1>Hantera sidor</h1>
      <PageManager />
    </Section>
  );
}
