import MyAccount from "@/components/MyAccount/my-account";
import Section from "@/components/layout/Section";

export default function Page() {
  return (
    <Section>
      <h1 className="mb-10">Mitt konto</h1>
      <MyAccount />
    </Section>
  )
}
