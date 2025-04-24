import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import useUserStore from "@/store/useUserStore";

export default function LogoutPage() {
  const clearUser = useUserStore((state) => state.clearUser);
  const navigate = useNavigate();

  useEffect(() => {
    clearUser();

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
