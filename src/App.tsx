import { useEffect } from "react";
import { useRoutes } from "react-router-dom";

import { routes } from "@/routes";

function App() {
  const element = useRoutes(routes);

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL;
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
