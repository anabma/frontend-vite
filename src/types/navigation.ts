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
  children?: SiteHeaderNavItem[];
  alignment?: NavItemAlignment;
  showOnMobile?: boolean;
}

export interface SiteSection {
  navItems: SiteHeaderNavItem[];
  mobileNavItems?: SiteHeaderNavItem[];
}
