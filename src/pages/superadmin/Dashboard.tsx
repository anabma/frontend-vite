import Section from "@/components/layout/Section";
import InfoCard from "@/components/superadmin/Dashboard/InfoCard";
import RevenueStats from "@/components/superadmin/Dashboard/RevenueStats";

export default function Page() {
  return (
    <Section>
      <h1>Superadmin {"(WIP)"}</h1>
      <article className="flex flex-col sm:flex-row gap-2 w-full mb-4">
        <InfoCard title="Föreningar" number={55} footerText="registrerade" />
        <InfoCard title="Användare" number={235} footerText="registrerade" />
        <InfoCard title="Kursplatser" number={532} footerText="slutförda" />
      </article>
      <article className="flex flex-col gap-2">
        <RevenueStats title="Betalande" number={600} unit="st" />
        <RevenueStats title="Total inkomst" number={570000} unit="kr/år" />
      </article>
    </Section>
  );
}
