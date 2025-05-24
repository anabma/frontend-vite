import { useEffect } from "react";
import { useRoutes } from "react-router-dom";

import useUserStore from "./store/useUserStore";

import { API_BASE_URL } from "@/config/api";
import { routes } from "@/routes";

function App() {
  const { user, setUser, refreshUser } = useUserStore();
  const apiUrl = import.meta.env.VITE_API_URL;

  useEffect(() => {
    const getUserDetails = async () => {
      try {
        const response = await fetch(`${apiUrl}/auth/current/log`, {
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

  useEffect(() => {
    fetch(`${apiUrl}/api/data`)
      .then((response) => response.json())
      .then((data) => {
        console.log("API Data:", data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  return element;
}

export default App;
