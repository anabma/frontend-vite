import { Navigate } from "react-router-dom";

import UserDashboard from "./User";
import AdminDashboard from "./Admin";

import useUserStore from "@/store/useUserStore";

export default function Dashboard() {
  const { user } = useUserStore();

  // Redirect to login if no user is logged in
  if (!user) {
    return <Navigate replace to="/login" />;
  }

  if (user.role === "ADMIN") {
    return <AdminDashboard />;
  }

  return <UserDashboard />;
}
