import { Button } from "@heroui/react";
import { useNavigate } from "react-router-dom";

import useUserStore from "@/store/useUserStore";
import { user, admin, superadmin } from "@/utils/dummyUsers.ts";

export default function SwitchUser() {
  const { setUser, clearUser } = useUserStore();
  const navigate = useNavigate();

  const fetchUser = async (userType: string) => {
    try {
      const response = await fetch(`http://localhost:3000/test/${userType}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (response.ok) {
        const { data } = await response.json();

        return data;
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  const handleSetUser = async (userType: string) => {
    switch (userType) {
      case "user":
        const userData = await fetchUser("user");

        setUser(userData);
        navigate("/dashboard/user");

        break;
      case "admin":
        const adminData = await fetchUser("admin");

        setUser(adminData);
        navigate("/dashboard/admin");

        break;
      case "superadmin":
        const superAdminData = await fetchUser("superadmin");

        setUser(superAdminData);
        navigate("/dashboard/superadmin");
        break;
      case "guest":
      default:
        clearUser();
        navigate("/");
        break;
    }
  };

  return (
    <div className="flex mb-4 gap-2 justify-center">
      <Button onPress={() => handleSetUser("guest")}>guest</Button>
      <Button onPress={() => handleSetUser("user")}>user</Button>
      <Button onPress={() => handleSetUser("admin")}>admin</Button>
      <Button onPress={() => handleSetUser("superadmin")}>superadmin</Button>
    </div>
  );
}
