import RegisterForm from "@/components/RegisterForm";
import OnboardingForm from "@/components/OnboardingForm";
import Section from "@/components/layout/Section";

export default function Page() {
  return (
    <Section>
      <h1>Kom igång</h1>
      <RegisterForm />
      <OnboardingForm />
    </Section>
  );
}
