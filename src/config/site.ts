export type SiteConfig = typeof siteConfig;
import { SiteSection } from "@/types";

export const siteConfig = {
  name: "The Players Academy",
  description: "Varför Players Academy?",
  frontPage: {
    navItems: [
      { label: "Vår spelarutbildningsplan", href: "/spelarutbildningsplan" },
      { label: "Frågor & Svar", href: "/faq" },
      { label: "Kom igång", href: "/register", alignment: "right" },
      {
        label: "Logga in",
        href: "/login",
        variant: "button",
        alignment: "right",
      },
    ],
    mobileNavItems: [
      { label: "Vår spelarutbildningsplan", href: "/spelarutbildningsplan" },
      { label: "Frågor & Svar", href: "/faq" },
      { label: "Kom igång", href: "/register" },
      { label: "Logga in", href: "/login" },
    ],
  } as SiteSection,
  userDashboard: {
    navItems: [
      { label: "Dashboard", href: "/dashboard" },
      // { label: "Namn", variant: "welcome-user", alignment: "right" },
      {
        label: "Inställningar",
        href: "/my-account/settings",
        alignment: "right",
      },
      {
        label: "Logga ut",
        href: "/logout",
        variant: "button",
        alignment: "right",
      },
    ],
    mobileNavItems: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Inställningar", href: "/my-account/settings" },
      { label: "Logga ut", href: "/logout", variant: "danger" },
    ],
  } as SiteSection,
  adminDashboard: {
    navItems: [
      { label: "Dashboard", href: "/dashboard" },
      { label: "Våra tränare", href: "/organization/coaches" },
      { label: "Våra lag", href: "/organization/teams" },
      { label: "Kurser", href: "/organization/courses" },
      // { label: "Namn", variant: "welcome-user", alignment: "right", showOnMobile: false },
      {
        label: "Inställningar",
        href: "#",
        variant: "dropdown",
        alignment: "right",
        useUserName: true,
        children: [
          { label: "Mitt konto", href: "/my-account/settings" },
          { label: "Föreningsinställningar", href: "/organization/settings" },
          {
            label: "Hantera prenumeration",
            href: "/organization/subscription",
          },
          { label: "Logga ut", href: "/logout", variant: "danger" },
        ],
      },
    ],
  } as SiteSection,
  superadminDashboard: {
    navItems: [
      { label: "Dashboard", href: "/superadmin" },
      { label: "Föreningar", href: "/superadmin/organizations" },
      { label: "Namn", variant: "welcome-user", alignment: "right", showOnMobile: false },
      {
        label: "Hantera",
        href: "#",
        variant: "dropdown",
        children: [
          { label: "Material på sidor", href: "/superadmin/edit-pages" },
          { label: "Kurser", href: "/superadmin/edit-courses" },
        ],
      },
      {
        label: "Inställningar",
        href: "#",
        variant: "dropdown",
        alignment: "right",
        useUserName: true,
        children: [
          { label: "Mitt konto", href: "/my-account/settings" },
          { label: "Logga ut", href: "/logout", variant: "danger" },
        ],
      },
    ],
  } as SiteSection,
};
