import {
  Navbar,
  NavbarContent,
  NavbarMenuToggle,
  NavbarBrand,
  Link,
} from "@heroui/react";

import { useNavigation } from "./useNavigation";
import DesktopNav from "./DesktopNav";
import MobileNav from "./MobileNav";

import { siteConfig } from "@/config/site";

export default function SiteHeader() {
  const { navItems, mobileNavItems } = useNavigation();

  return (
    <Navbar maxWidth="xl" position="sticky">
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-3 max-w-fit">
          <Link className="flex justify-start items-center gap-1" href="/">
            <p className="font-bold text-inherit">{siteConfig.name}</p>
          </Link>
        </NavbarBrand>
      </NavbarContent>

      {/* Desktop navigation with left/right aligned items */}
      <NavbarContent className="hidden sm:flex basis-4/5" justify="center">
        <DesktopNav navItems={navItems} />
      </NavbarContent>

      {/* Mobile navigation toggle */}
      <NavbarContent className="sm:hidden basis-1 pl-4" justify="end">
        <NavbarMenuToggle />
      </NavbarContent>

      <MobileNav mobileNavItems={mobileNavItems} />
    </Navbar>
  );
}
