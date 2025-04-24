import { useState, useEffect } from "react";

import TrainingCard from "@/components/TrainingCard";
import WelcomeUser from "@/components/WelcomeUser";
import useUserStore from "@/store/useUserStore";
import { IOrgProfile } from "@/types";

export default function Page() {
  const [orgProfile, setOrgProfile] = useState<IOrgProfile | null>(null);
  const { user } = useUserStore();

  useEffect(() => {
    fetchOrgProfile();
  }, []);

  const fetchOrgProfile = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/orgprofiles/${user?.organizationId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        },
      );

      if (response.ok) {
        const { data } = await response.json();

        setOrgProfile(data);
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <h1>Ditt konto</h1>
      <div>
        <p>Hej {user ? user?.firstName + " " + user?.lastName : "no user"}</p>
      </div>
      <WelcomeUser
        introText={orgProfile ? orgProfile.introText : "intro om förening"}
        logo={orgProfile ? orgProfile.logo : "deras sdasdlogga"}
      />
      <TrainingCard
        description="Fördjupa dina kunskaper i speluppbyggnad, press och positionsspel"
        link="https://svenskfotboll.learnifier.se/a1/catalog/selfreg/v1-30979-37e4540ea7478b72/overview"
        progress={50}
        tags={["Grundnivå", "3v3", "Speluppbyggnad"]}
        title="Spelförståelse"
      />

      <TrainingCard
        description="Fördjupa dina kunskaper i ledarskap"
        link="https://google.com"
        progress={70}
        tags={["Avancerad", "3v3", "Ledarskap"]}
        title="Ledarskap"
      />
    </div>
  );
}
