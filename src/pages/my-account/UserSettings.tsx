import MyAccount from "@/components/MyAccount/my-account";
import Section from "@/components/layout/Section";
import ChangeRole from "@/components/MyAccount/ChangeRole";

export default function Page() {
  return (
    <Section>
      <h1>Mitt konto</h1>
      <div className="mb-6">
        <ChangeRole />
      </div>
      <MyAccount />
    </Section>
  );
}
