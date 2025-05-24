import { Navigate } from "react-router-dom";

import UserDashboard from "./User";
import AdminDashboard from "./Admin";

import Page from "../superadmin/Dashboard";

import useUserStore from "@/store/useUserStore";

export default function Dashboard() {
  const { user, refreshUser } = useUserStore();
  // Redirect to login if no user is logged in
  console.log(user);
  if (!user) {
    refreshUser();
    return;
  }
  if (user.role === "SUPERADMIN") {
    return <Navigate replace to="/login" />;
  }
  if (!user.organizationId) {
    return <Navigate replace to="/register" />;
  }

  if (user.role === "ADMIN") {
    return <AdminDashboard />;
  }

  return <UserDashboard />;
}
