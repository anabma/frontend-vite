export type NavItemVariant =
  | "default"
  | "button"
  | "highlight"
  | "danger"
  | "welcome-user"
  | "dropdown";

export type NavItemAlignment = "left" | "right";

export interface SiteHeaderNavItem {
  label: string;
  href: string;
  variant?: NavItemVariant;
  alignment?: NavItemAlignment;
  showOnMobile?: boolean;
  children?: SiteHeaderNavItem[];
  useUserName?: boolean;
}

export interface SiteSection {
  navItems: SiteHeaderNavItem[];
  mobileNavItems?: SiteHeaderNavItem[];
}
