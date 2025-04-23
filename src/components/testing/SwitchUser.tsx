import { Button } from "@heroui/react";

import useUserStore from "@/store/useUserStore";
import { user, admin, superadmin } from "@/utils/dummyUsers.ts";
import { useNavigate } from "react-router-dom";

export default function SwitchUser() {
  const { setUser, clearUser } = useUserStore();
  const navigate = useNavigate();

  const handleSetUser = (userType: string) => {
    switch (userType) {
      case "user":
        setUser({ ...user, role: "USER" });
        navigate("/dashboard/user");
        break;
      case "admin":
        setUser({ ...admin, role: "ADMIN" });
        navigate("/dashboard/admin");
        break;
      case "superadmin":
        setUser({ ...superadmin, role: "SUPERADMIN" });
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
