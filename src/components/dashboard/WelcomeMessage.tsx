import { useState } from "react";

import { useState } from "react";

import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";
import Section from "@/components/layout/Section";
import { IOrganization } from "@/types";
import Logo from "@/assets/logo_01.svg";
import Logo from "@/assets/logo_01.svg";

export default function WelcomeMessage() {
  const { user } = useUserStore();
  const api = useApi();
  const orgId = user?.organization?.id;
  const [logoError, setLogoError] = useState(false);
  const [logoError, setLogoError] = useState(false);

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

  const logoSrc = logoError || !org.profile?.logo ? Logo : org.profile.logo;
  console.log(logoSrc);

  return (
    <Section section>
      <div className="flex gap-10">
        <img
          alt="deras logga"
          src={logoSrc}
          className="max-w-[180px] w-[20vw] min-w-[100px]"
          onError={() => setLogoError(true)}
        />
        <div>
          <h1 className="text-4xl">{org.name}</h1>
          <p>{org.profile.introText || "Välkommen till vår förening!"}</p>
        </div>
      <div className="flex gap-10">
        <img
          alt="deras logga"
          src={logoSrc}
          className="max-w-[180px] w-[20vw] min-w-[100px]"
          onError={() => setLogoError(true)}
        />
        <div>
          <h1 className="text-4xl">{org.name}</h1>
          <p>{org.profile.introText || "Välkommen till vår förening!"}</p>
        </div>
      </div>
    </Section>
  );
}
