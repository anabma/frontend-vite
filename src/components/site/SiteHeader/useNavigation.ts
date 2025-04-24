import { siteConfig } from "@/config/site";
import useUserStore from "@/store/useUserStore";

export function useNavigation() {
  const { user } = useUserStore();

  const getNavItems = () => {
    if (!user) return siteConfig.frontPage.navItems;

    switch (user.role) {
      case "ADMIN":
        return siteConfig.adminDashboard.navItems;
      case "SUPERADMIN":
        return siteConfig.superAdminDashboard.navItems;
      case "USER":
      default:
        return siteConfig.userDashboard.navItems;
    }
  };

  const getMobileNavItems = () => {
    if (!user) {
      return (
        siteConfig.frontPage.mobileNavItems || siteConfig.frontPage.navItems
      );
    }

    switch (user.role) {
      case "ADMIN":
        return (
          siteConfig.adminDashboard.mobileNavItems ||
          siteConfig.adminDashboard.navItems
        );
      case "SUPERADMIN":
        return (
          siteConfig.superAdminDashboard.mobileNavItems ||
          siteConfig.superAdminDashboard.navItems
        );
      case "USER":
      default:
        return (
          siteConfig.userDashboard.mobileNavItems ||
          siteConfig.userDashboard.navItems
        );
    }
  };

  return {
    navItems: getNavItems(),
    mobileNavItems: getMobileNavItems(),
    isAuthenticated: !!user,
  };
}
