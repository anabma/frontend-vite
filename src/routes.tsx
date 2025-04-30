import DefaultLayout from "@/layouts/DefaultLayout";
import DashboardLayout from "@/layouts/DashboardLayout";
import Index from "@/pages/Index";
import Spelarutbildningsplan from "@/pages/Spelarutbildningsplan";
import FragorSvar from "@/pages/FragorSvar";
import About from "@/pages/About";
import Terms from "@/pages/Terms";
import Contact from "@/pages/Contact";
import Login from "@/pages/Login";
import Logout from "@/pages/Logout";
import Register from "@/pages/Register";
import PaymentPage from "@/pages/PaymentPage";
import PaymentSuccess from "@/pages/PaymentSuccess";
import UserSettings from "@/pages/my-account/UserSettings";
import Coaches from "@/pages/organization/Coaches";
import Teams from "@/pages/organization/Teams";
// import Courses from "@/pages/organization/Courses";
import Subscription from "@/pages/organization/Subscription";
import Organizations from "@/pages/superadmin/Organizations";
import EditCourses from "@/pages/superadmin/EditCourses";
import EditPages from "@/pages/superadmin/EditPages";
import Dashboard from "@/pages/dashboards/Index";
import UserDashboard from "@/pages/dashboards/User";
import AdminDashboard from "@/pages/dashboards/Admin";
import SuperAdminDashboard from "@/pages/dashboards/SuperAdmin";
import PageNotFound from "@/pages/PageNotFound";
import Settings from "./pages/organization/Settings";
import FreeMaterial from "@/pages/FreeMaterial";

export const routes = [
  {
    path: "/",
    element: <DefaultLayout />,
    children: [
      { index: true, element: <Index /> },
      { path: "spelarutbildningsplan", element: <Spelarutbildningsplan /> },
      { path: "contact", element: <Contact /> },
      { path: "login", element: <Login /> },
      { path: "register", element: <Register /> },
      { path: "fragor-svar", element: <FragorSvar /> },
      { path: "about", element: <About /> },
      { path: "terms", element: <Terms /> },
      { path: "payment-page", element: <PaymentPage /> },
      { path: "payment-success", element: <PaymentSuccess /> },
      { path: "login", element: <Login /> },
      { path: "why", element: <Why /> },
      { path: "organization/coaches", element: <Coaches /> },
      { path: "organization/teams", element: <Teams /> },
      { path: "superadmin/edit-courses", element: <EditCourses /> },
      { path: "superadmin/edit-pages", element: <EditPages /> },
      { path: "superadmin/organizations", element: <Organizations /> },
      { path: "free-material", element: <FreeMaterial /> },
    ],
  },
  {
    path: "/",
    element: <DashboardLayout />,
    children: [
      {
        path: "/dashboard",
        children: [
          { index: true, element: <Dashboard /> },
          { path: "user", element: <UserDashboard /> },
          { path: "admin", element: <AdminDashboard /> },
        ],
      },
      {
        path: "/my-account",
        children: [{ path: "settings", element: <UserSettings /> }],
      },
      {
        path: "/organization",
        children: [
          { path: "coaches", element: <Coaches /> },
          { path: "teams", element: <Teams /> },
          // { path: "courses", element: <Courses /> },
          { path: "subscription", element: <Subscription /> },
          { path: "settings", element: <Settings /> },
        ],
      },
      {
        path: "/superadmin",
        children: [
          { index: true, element: <SuperAdminDashboard /> },
          { path: "edit-courses", element: <EditCourses /> },
          { path: "edit-pages", element: <EditPages /> },
          { path: "organizations", element: <Organizations /> },
        ],
      },
    ],
  },
  { path: "/logout", element: <Logout /> },
  { path: "*", element: <PageNotFound /> },
];
