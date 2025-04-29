import DefaultLayout from "@/layouts/DefaultLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import Logout from "@/pages/LogoutPage";
import Index from "@/pages/Index";
import Contact from "@/pages/Contact";
import Pricing from "@/pages/Pricing";
import Register from "@/pages/Register";
import PaymentPage from "@/pages/PaymentPage";
import PaymentSuccess from "@/pages/PaymentSuccess";
import Login from "@/pages/Login";
import Why from "@/pages/Why";
import Coaches from "@/pages/organization/Coaches";
import Teams from "@/pages/organization/Teams";
import EditCourses from "@/pages/superadmin/EditCourses";
import EditPages from "@/pages/superadmin/EditPages";
import Organizations from "@/pages/superadmin/Organizations";
import Dashboard from "@/pages/dashboards/Index";
import UserDashboard from "@/pages/dashboards/User";
import AdminDashboard from "@/pages/dashboards/Admin";
import SuperAdminDashboard from "@/pages/dashboards/SuperAdmin";
import PageNotFound from "@/components/PageNotFound";
import Settings from "./pages/organization/Settings";

export const routes = [
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      { index: true, element: <Index /> },
      { path: "*", element: <PageNotFound /> },
      { path: "contact", element: <Contact /> },
      { path: "pricing", element: <Pricing /> },
      { path: "register", element: <Register /> },
      { path: "payment-page", element: <PaymentPage /> },
      { path: "payment-success", element: <PaymentSuccess /> },
      { path: "login", element: <Login /> },
      { path: "why", element: <Why /> },
      { path: "organization/coaches", element: <Coaches /> },
      { path: "organization/teams", element: <Teams /> },
      { path: "organization/settings", element: <Settings /> },
      { path: "superadmin/edit-courses", element: <EditCourses /> },
      { path: "superadmin/edit-pages", element: <EditPages /> },
      { path: "superadmin/organizations", element: <Organizations /> },
    ],
  },
  {
    path: "/dashboard",
    element: <DashboardLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "user", element: <UserDashboard /> },
      { path: "admin", element: <AdminDashboard /> },
      { path: "superadmin", element: <SuperAdminDashboard /> },
    ],
  },
  {
    path: "/logout",
    element: <Logout />,
  },
];
