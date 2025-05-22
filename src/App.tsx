import { useRoutes } from "react-router-dom";
import { useEffect } from "react";

import useUserStore from "./store/useUserStore";

import { routes } from "@/routes";

function App() {
  const { user, setUser, refreshUser } = useUserStore();

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const response = await fetch(`http://localhost:3000/auth/current/log`, {
          method: "GET",
          credentials: "include",
          headers: {
            "Content-Type": "application/json",
          },
        });
        const { data } = await response.json();

        setUser(data);
        refreshUser();

        return data;
      } catch (error) {
        console.error("Error: ", error);
      }
    };

    getUserDetails();
  }, []);

  const element = useRoutes(routes);

  return element;
}

export default App;
