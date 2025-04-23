import TrainingCard from "@/components/TrainingCard";
import { useState, useEffect } from "react";
import WelcomeUser from "@/components/WelcomeUser";
import testHelper from "@/hooks/testHelper"

export default function Page() {

  const [user, setUser] = useState<IUser | null>(null)
  const userId = "00f57706-d7c1-4ad4-aa42-0741b452a905"
  const orgId = "22bb5ea5-1b87-4b19-aeb3-56d77c12fdd6"
  const [orgProfile, setOrgProfile] = useState<IOrgProfile | null>(null);

  useEffect(() => {
    testHelper(userId, "GET", "users", setUser)
    testHelper(orgId, "GET", "orgprofiles", setOrgProfile)
  }, []);


  return (
    <div className="flex flex-col gap-4">
      <h1>Ditt konto</h1>
      <div>
        <p>Hej {user ? user?.firstName + " " + user?.lastName : "no user"}</p>
      </div>
      <WelcomeUser
        logo={orgProfile ? orgProfile.logo : "deras sdasdlogga"}
        introText={orgProfile ? orgProfile.introText : "intro om förening"}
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
