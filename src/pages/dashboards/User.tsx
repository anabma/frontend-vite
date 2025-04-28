import { useState, useEffect } from "react";

import WelcomeUser from "@/components/dashboard/User/WelcomeUser";
import useUserStore from "@/store/useUserStore";
import { IOrgProfile, IOrganization } from "@/types";
import MyCourses from "@/components/dashboard/User/MyCourses/Index";

export default function Page() {
  const [orgProfile, setOrgProfile] = useState<IOrgProfile | null>(null);
  const { user } = useUserStore();

  useEffect(() => {
    fetchOrgProfile();
  }, []);

  const fetchOrgProfile = async () => {
    try {
      const response = await fetch(
        `http://localhost:3000/orgprofiles/${user?.organization?.id}`,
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
    <div className="flex flex-col gap-4 items-center">
      <WelcomeUser
        introText={orgProfile ? orgProfile.introText : "intro om förening"}
        logo={orgProfile ? orgProfile.logo : "deras sdasdlogga"}
      />
      <MyCourses/>
    </div>
  );
}
