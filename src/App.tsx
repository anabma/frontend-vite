import { Route, Routes } from "react-router-dom";

import Logout from "@/pages/LogoutPage";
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
import Why from "@/pages/Why";
import Coaches from "@/pages/organization/Coaches";
import Teams from "@/pages/organization/Teams";
import SuperAdminDashboard from "@/pages/dashboard/SuperAdmin";
import EditCourses from "@/pages/superadmin/Edit-Courses";
import EditPages from "@/pages/superadmin/Edit-Pages";
import Organizations from "@/pages/superadmin/Organizations";
import PageNotFound from "@/components/PageNotFound";

function App() {
  return (
    <Routes>
      {/* DefaultLayout */}
      <Route element={<DefaultLayout />} path="/">
        <Route index element={<Index />} />
        <Route element={<PageNotFound />} path="*" />
        <Route element={<Contact />} path="contact" />
        <Route element={<Pricing />} path="pricing" />
        <Route element={<Register />} path="register" />
        <Route element={<PaymentPage />} path="payment-page" />
        <Route element={<PaymentSuccess />} path="payment-success" />
        <Route element={<Login />} path="login" />
        <Route element={<Why />} path="why" />
        <Route element={<Coaches />} path="organization/coaches" />
        <Route element={<Teams />} path="organization/teams" />
        <Route element={<EditCourses />} path="superadmin/edit-courses" />
        <Route element={<EditPages />} path="superadmin/edit-pages" />
        <Route element={<Organizations />} path="superadmin/organizations" />
      </Route>

      {/* DashboardLayout */}
      <Route element={<DashboardLayout />} path="/dashboard">
        <Route index element={<Dashboard />} />
        <Route element={<UserDashboard />} path="user" />
        <Route element={<AdminDashboard />} path="admin" />
        <Route element={<SuperAdminDashboard />} path="superadmin" />
      </Route>
      <Route element={<Logout />} path="/logout" />
    </Routes>
  );
}

export default App;
