import SuperAdminDashboard from "@/pages/superadmin/Dashboard";
import EditCourses from "@/pages/superadmin/EditCourses";
import EditPages from "@/pages/superadmin/EditPages";
import Organizations from "@/pages/superadmin/Organizations";
import Inbox from "@/pages/superadmin/Inbox";
import EditFreeResources from "@/pages/superadmin/EditFreeResources";

export const superadminRoutes = [
  {
    path: "/superadmin",
    children: [
      { index: true, element: <SuperAdminDashboard /> },
      { path: "edit-courses", element: <EditCourses /> },
      { path: "edit-pages", element: <EditPages /> },
      { path: "organizations", element: <Organizations /> },
      { path: "inbox", element: <Inbox /> },

      { path: "edit-free-resources", element: <EditFreeResources /> },
    ],
  },
];
