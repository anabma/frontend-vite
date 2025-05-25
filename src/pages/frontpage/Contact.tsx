import Section from "@/components/layout/Section";
import ContactRequestForm from "@/components/Onboarding/ContactRequestForm";

export default function Page() {
  return (
    <Section className="bg-branding3 p-4">
      <h1 className="text-white mb-3">Skicka intresseanmälan</h1>
      <ContactRequestForm />
    </Section>
  );
}
