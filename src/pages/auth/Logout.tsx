import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useUserStore from "@/store/useUserStore";

export default function LogoutPage() {
  const { clearUser, refreshUser } = useUserStore();
  const navigate = useNavigate();
  const apiUrl = import.meta.env.VITE_API_URL;

  const clearCookies = async () => {
    try {
      const response = await fetch(`${apiUrl}/auth/logout`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });

    } catch (error) {
      console.error("Error: ", error);
    }
  }



  useEffect(() => {
    clearUser();
    clearCookies();
    refreshUser();
    const timeout = setTimeout(() => {
      navigate("/");
    }, 500);

    
    return () => clearTimeout(timeout);
  }, [clearUser, navigate]);

  return (
    <div className="flex items-center justify-center h-screen">
      <p className="text-2xl font-semibold">Loggar ut...</p>
    </div>
  );
}
