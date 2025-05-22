import UserSettings from "@/pages/my-account/UserSettings";
import ConsumeInviteCode from "@/pages/auth/RegisterToOrg";

export const myAccountRoutes = [
  {
    path: "/my-account",
    children: [
      { path: "settings", element: <UserSettings /> },
      { path: ":inviteCode", element: <ConsumeInviteCode /> },
    ],
  },
];
