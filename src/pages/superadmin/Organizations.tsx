import Section from "@/components/layout/Section";
import OrgTable from "@/components/superadmin/OrgTable";
import { useApi } from "@/services/useApi";

export default function Page() {
  const api = useApi();

  const {
    data: orgsResponse,
    isLoading,
    isError,
    error,
  } = api.organizations.useList();

  if (isLoading) return <Section>Laddar föreningar...</Section>;
  if (isError) return <Section>Fel: {error.message}</Section>;

  const orgs = orgsResponse?.data || [];

  return (
    <Section>
      <h1>Föreningar</h1>
      <OrgTable orgs={orgs} />
    </Section>
  );
}
