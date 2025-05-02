import useUserStore from "@/store/useUserStore";
import Section from "@/components/layout/Section";
import TeamTable from "@/components/organization/TeamTable";
import { useApi } from "@/services/useApi";

export default function TeamPage() {
  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;

  const {
    data: teamsResponse,
    isLoading,
    isError,
    error,
  } = api.teams.useByOrganization(orgId);

  if (!orgId) return <Section>Föreningen kunde inte hittas.</Section>;
  if (isLoading) return <Section>Laddar lag...</Section>;
  if (isError) return <Section>Fel: {error.message}</Section>;

  const teams = teamsResponse?.data || [];

  return (
    <Section>
      <h1 className="mb-0">Våra lag</h1>
      <p className="mb-4 font-bold">{user?.organization?.name}</p>

      <div className="flex">
        <TeamTable teams={teams} />
      </div>
    </Section>
  );
}
