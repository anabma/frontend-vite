import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useUserStore from "@/store/useUserStore";

export default function LogoutPage() {
  const clearUser = useUserStore((state) => state.clearUser);
  const navigate = useNavigate();
  const logout = async () => {
    console.log("destroying session");
    try {
      const request = await fetch("http://localhost:3000/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
      });
      const response = await request.json();
      console.log(response);
    } catch (error) {
      console.error("Failed to destroy sesh", error);
    }
  };

  useEffect(() => {
    clearUser();
    logout();
    const timeout = setTimeout(() => {
      navigate("/");
    }, 1500);

    return () => clearTimeout(timeout);
  }, [clearUser, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-2xl font-semibold">Loggar ut...</p>
    </div>
  );
}
