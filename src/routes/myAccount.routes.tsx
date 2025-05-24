import UserSettings from "@/pages/my-account/UserSettings";

export const myAccountRoutes = [
  {
    path: "/my-account",
    children: [{ path: "settings", element: <UserSettings /> }],
  },
];
