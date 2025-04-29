import { useEffect } from "react";
import { useRoutes } from "react-router-dom";

import { routes } from "@/routes";
import useUserStore from "@/store/useUserStore";

function App() {
  const { setUser, user } = useUserStore();

  const checkAuth = async () => {
    try {
      const request = await fetch("http://localhost:3000/auth/current/log", {
        method: "GET",
        credentials: "include",
        headers: {
          "content-type": "application/json",
        },
      });
      const response = await request.json();

      if (!response.data) return;
      setUser(response.data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  useEffect(() => {
    if (!user) {
      checkAuth();
    }
  }, []);

  const element = useRoutes(routes);

  return element;
}

export default App;
