import TrainingCard from "@/components/TrainingCard";
import { useState, useEffect } from "react";
import WelcomeUser from "@/components/WelcomeUser";

export default function Page() {

  const [user, setUser] = useState<IUser | null>(null)
  const userId = "00f57706-d7c1-4ad4-aa42-0741b452a905"
  const orgId = "22bb5ea5-1b87-4b19-aeb3-56d77c12fdd6"
  const [orgProfile, setOrgProfile] = useState<IOrgProfile | null>(null);

  useEffect(() => {
    fetchUser();
    fetchOrgProfile();
  }, []);

  const fetchUser = async () => {
    try {
      const response = await fetch(`http://localhost:3000/users/${userId}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (response.ok) {
        const { data } = await response.json();
        console.log("Data: ", data);
        setUser(data);
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };
  const fetchOrgProfile = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/orgprofiles/${orgId}`,
        {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      if (response.ok) {
        const { data } = await response.json();
        console.log("orgProfile", data);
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
