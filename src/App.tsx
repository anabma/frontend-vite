import { Route, Routes } from "react-router-dom";

import DefaultLayout from "@/layouts/DefaultLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import Index from "@/pages/Index";
import Contact from "@/pages/Contact";
import Dashboard from "@/pages/dashboard/Index";
import UserDashboard from "@/pages/dashboard/User";
import Pricing from "@/pages/Pricing";
import Register from "@/pages/Register";
import PaymentPage from "@/pages/PaymentPage";
import PaymentSuccess from "@/pages/PaymentSuccess";
import AdminDashboard from "@/pages/dashboard/AdminTemporary";
import Login from "@/pages/Login";
import Logout from "./pages/LogoutPage";
import TeamPage from "./components/TeamInterface/TeamPage";

function App() {
  return (
    <Routes>
      {/* DefaultLayout */}
      <Route element={<DefaultLayout />} path="/">
        <Route index element={<Index />} />
        <Route element={<Contact />} path="contact" />
        <Route element={<Pricing />} path="pricing" />
        <Route element={<Register />} path="register" />
        <Route element={<PaymentPage />} path="payment-page" />
        <Route element={<PaymentSuccess />} path="payment-success" />
      </Route>

      {/* DashboardLayout */}
      <Route element={<DashboardLayout />} path="/dashboard">
        <Route index element={<Dashboard />} />
        <Route element={<UserDashboard />} path="user" />
        <Route element={<AdminDashboard />} path="admin" />
      </Route>
      <Route element={<Pricing />} path="/pricing" />
      <Route element={<Register />} path="/register" />
      <Route element={<PaymentPage />} path="/payment-page" />
      <Route element={<PaymentSuccess />} path="/payment-success" />
      <Route element={<Login />} path="/login" />
      <Route element={<Logout />} path="/logout" />
      <Route element={<TeamPage />} path="/dashboard/team" />
    </Routes>
  );
}

export default App;
