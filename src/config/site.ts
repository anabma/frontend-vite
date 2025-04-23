export type SiteConfig = typeof siteConfig;
import { SiteSection } from "@/types";

export const siteConfig = {
  name: "The Players Academy",
  description: "Varför Players Academy?",
  frontPage: {
    navItems: [
      { label: "Varför?", href: "/why" },
      { label: "Priser", href: "/pricing" },
      { label: "Kontakta oss", href: "/contact" },
      { label: "Skapa konto", href: "/register", alignment: "right" },
      {
        label: "Logga in",
        href: "/login",
        variant: "button",
        alignment: "right",
      },
    ],
    mobileNavItems: [
      { label: "Priser", href: "/pricing" },
      { label: "Kontakta oss", href: "/contact" },
      { label: "Skapa konto", href: "/register" },
      { label: "Logga in", href: "/login" },
    ],
  } as SiteSection,
  userDashboard: {
    navItems: [
      { label: "Dashboard", href: "/dashboard/user" },
      { label: "Våra tränare", href: "/organization/coaches" },
      { label: "Våra lag", href: "/organization/teams" },
      { label: "Admin", href: "/dashboard/admin" },
      { label: "Namn", variant: "welcome-user", alignment: "right" },
      {
        label: "Mitt konto",
        href: "#",
        variant: "dropdown",
        alignment: "right",
        children: [
          { label: "Min profil", href: "/my-account/profile" },
          { label: "Inställningar", href: "/my-account/settings" },
          { label: "Logga ut", href: "/logout", variant: "danger" },
        ],
      },
    ],
  } as SiteSection,
  adminDashboard: {
    navItems: [
      { label: "Dashboard", href: "/dashboard/admin" },
      { label: "Våra tränare", href: "/organization/coaches" },
      { label: "Våra lag", href: "/organization/teams" },
      { label: "Namn", variant: "welcome-user", alignment: "right" },
      {
        label: "Mitt konto",
        href: "#",
        variant: "dropdown",
        alignment: "right",
        children: [
          { label: "Min profil", href: "/my-account/profile" },
          { label: "Inställningar", href: "/my-account/settings" },
          { label: "Logga ut", href: "/logout", variant: "danger" },
        ],
      },
    ],
  } as SiteSection,
  superAdminDashboard: {
    navItems: [
      { label: "Dashboard", href: "/dashboard/superadmin" },
      { label: "Föreningar", href: "/superadmin/organizations" },
      { label: "Ändra sidor", href: "/superadmin/edit-pages" },
      { label: "Ändra kurser", href: "/superadmin/edit-courses" },
      { label: "Namn", variant: "welcome-user", alignment: "right" },
      {
        label: "Mitt konto",
        href: "#",
        variant: "dropdown",
        alignment: "right",
        children: [
          { label: "Min profil", href: "/my-account/profile" },
          { label: "Inställningar", href: "/my-account/settings" },
          { label: "Logga ut", href: "/logout", variant: "danger" },
        ],
      },
    ],
  } as SiteSection,
};
