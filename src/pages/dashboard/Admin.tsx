import { Input, Button } from "@heroui/react";

import UserListItem from "@/components/AdminInterface/UserListItem";
import WelcomeMessage from "@/components/dashboard/WelcomeMessage";
import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import { IUser } from "@/types";

export default function AdminDashboard() {
  const { user } = useUserStore();
  const api = useApi();

  const organizationId = user?.organizationId;

  const {
    data: coachesResponse,
    isLoading,
    isError,
    error,
  } = api.organizations.useOrganizationUsers(organizationId);

  if (!organizationId) {
    return (
      <Section>
        <h2>Tränare</h2>
        <p>Du är inte kopplad till någon organisation.</p>
      </Section>
    );
  }

  if (isLoading) {
    return <Section>Laddar tränare...</Section>;
  }

  if (isError) {
    return (
      <Section>
        <div className="text-danger">Ett fel uppstod: {error.message}</div>
      </Section>
    );
  }
  const coaches = coachesResponse?.data || [];

  return (
    <>
      <WelcomeMessage />
      <Section className="bg-primary text-white">
        <h2>Tränare</h2>

        <div className="flex">
          <p>Lägg till tränare</p>
          <Input isRequired className="max-w-xs" label="Name " type="text" />
          <Input isRequired className="max-w-xs" label="Email" type="email" />
          <Button>Lägg till</Button>
        </div>
        {coaches?.map((coach: IUser) => {
          return (
            <UserListItem
              key={coach.fullName}
              email={coach.email}
              name={coach.fullName || "Namn saknas"}
              teams={coach.teams || []}
            />
          );
        })}
      </Section>
    </>
  );
}
