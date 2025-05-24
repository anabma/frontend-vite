import SuperAdminDashboard from "@/pages/superadmin/Dashboard";
import EditCourses from "@/pages/superadmin/EditCourses";
import EditPrices from "@/pages/superadmin/EditPrices";
import EditPages from "@/pages/superadmin/EditPages";
import Organizations from "@/pages/superadmin/Organizations";
import Inbox from "@/pages/superadmin/Inbox";
import EditFreeResources from "@/pages/superadmin/EditFreeResources";

export const superadminRoutes = [
  {
    path: "/superadmin",
    children: [
      { index: true, element: <SuperAdminDashboard /> },
      { path: "inbox", element: <Inbox /> },
      { path: "edit-prices", element: <EditPrices /> },
      { path: "edit-pages", element: <EditPages /> },
      { path: "edit-courses", element: <EditCourses /> },
      { path: "organizations", element: <Organizations /> },
      { path: "edit-free-resources", element: <EditFreeResources /> },
    ],
  },
];
