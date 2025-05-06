import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import { IOrganization } from "@/types";

export default function WelcomeMessage() {
  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;

  if (!orgId) {
    return (
      <Section>
        <h1>Välkommen</h1>
        <p>Du är inte kopplad till någon organisation.</p>
      </Section>
    );
  }

  const {
    data: orgResponse,
    isLoading,
    isError,
    error,
  } = api.organizations.useById(orgId);

  if (isLoading) return <Section>Laddar...</Section>;
  if (isError) return <Section>Fel: {error.message}</Section>;

  const org = orgResponse?.data || ({} as IOrganization);

  return (
    <Section section>
      <h1>{org.name}</h1>
      <div>
        <img alt="deras logga" src={org.profile.logo} />
        <p>{org.profile.introText}</p>
      </div>
    </Section>
  );
}
