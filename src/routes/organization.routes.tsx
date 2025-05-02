import Coaches from "@/pages/organization/Coaches";
import Teams from "@/pages/organization/Teams";
import Subscription from "@/pages/organization/Subscription";
import Settings from "@/pages/organization/Settings";
import Courses from "@/pages/organization/Courses";

export const organizationRoutes = [
  {
    path: "/organization",
    children: [
      { path: "coaches", element: <Coaches /> },
      { path: "teams", element: <Teams /> },
      { path: "courses", element: <Courses /> },
      { path: "subscription", element: <Subscription /> },
      { path: "settings", element: <Settings /> },
    ],
  },
];
