import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useUserStore from "@/store/useUserStore";

export default function LogoutPage() {
  const clearUser = useUserStore((state) => state.clearUser);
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
      
      if (response.ok) {
        const data = await response.json();

      }
    } catch (error) {
      console.error("Error: ", error);
    }
  }

  const clearCookies = async () => {
    try {
      const response = await fetch(`http://localhost:3000/auth/logout`, {
        method: "GET",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
        },
      });
      
      if (response.ok) {
        const data = await response.json();

      }
    } catch (error) {
      console.error("Error: ", error);
    }
  }

  useEffect(() => {
    clearUser();
    clearCookies();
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
