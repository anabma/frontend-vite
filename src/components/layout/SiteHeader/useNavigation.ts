import { siteConfig } from "@/config/site";
import useUserStore from "@/store/useUserStore";
import { SiteHeaderNavItem } from "@/types";

export function useNavigation(
  navType: "frontPage" | "dashboard" | "auto" = "auto",
) {
  const { user } = useUserStore();

  const getNavigationItems = (
    viewType: "desktop" | "mobile" = "desktop",
  ): SiteHeaderNavItem[] => {
    const navKey = viewType === "mobile" ? "mobileNavItems" : "navItems";

    // Force frontPage navigation regardless of user state
    if (navType === "frontPage") {
      // For mobile, fall back to desktop nav items if mobile not specified
      return siteConfig.frontPage[navKey] || siteConfig.frontPage.navItems;
    }

    // Force dashboard navigation based on user role
    if (navType === "dashboard") {
      if (!user)
        return siteConfig.frontPage[navKey] || siteConfig.frontPage.navItems;

      const role = user.role.toLowerCase();
      const dashboardKey = `${role}Dashboard` as
        | "userDashboard"
        | "adminDashboard"
        | "superadminDashboard";

      // Return the appropriate nav items with fallback
      return (
        siteConfig[dashboardKey]?.[navKey] ||
        siteConfig[dashboardKey]?.navItems ||
        siteConfig.frontPage.navItems
      );
    }

    // Default "auto" behavior based on user state
    if (!user)
      return siteConfig.frontPage[navKey] || siteConfig.frontPage.navItems;

    const role = user.role.toLowerCase();
    const dashboardKey = `${role}Dashboard` as
      | "userDashboard"
      | "adminDashboard"
      | "superadminDashboard";

    // Return the appropriate nav items with fallback
    return (
      siteConfig[dashboardKey]?.[navKey] ||
      siteConfig[dashboardKey]?.navItems ||
      siteConfig.frontPage.navItems
    );
  };

  return {
    navItems: getNavigationItems("desktop"),
    mobileNavItems: getNavigationItems("mobile"),
    isAuthenticated: !!user,
  };
}
