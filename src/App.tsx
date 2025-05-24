import { useRoutes } from "react-router-dom";

import useUserStore from "./store/useUserStore";

import { routes } from "@/routes";

function App() {
  const { user, setUser, refreshUser } = useUserStore();

  const element = useRoutes(routes);

  return element;
}

export default App;
