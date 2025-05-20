import { Outlet } from "react-router-dom";
// import { useEffect, useState } from "react";

import Header from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/SiteFooter";
import FeedBackButton from "@/components/Feedback/FeedbackButton";

export default function Layout() {
  // const location = useLocation();
  // const { pathname } = location;
  // const [isScrolled, setIsScrolled] = useState(false);

  // const transparentHeaderRoutes = ["/"];
  // const shouldBeTransparent = transparentHeaderRoutes.includes(pathname);

  // // Track scroll position
  // useEffect(() => {
  //   const handleScroll = () => {
  //     const scrolled = window.scrollY > 10;

  //     setIsScrolled(scrolled);
  //   };

  //   window.addEventListener("scroll", handleScroll);
  //   handleScroll();

  //   return () => {
  //     window.removeEventListener("scroll", handleScroll);
  //   };
  // }, []);

  // // Determine the current background
  // const headerBg =
  //   shouldBeTransparent && !isScrolled ? "transparent" : undefined;

  return (
    <div className="relative flex flex-col min-h-screen">
      {/* <Header
        bg={headerBg}
        className="transition-colors duration-300"
        navType="frontPage"
      /> */}
      <Header className="transition-colors duration-300" navType="frontPage" />
      <main className="flex-1">
        <Outlet />
      </main>
      <FeedBackButton />
      <Footer />
    </div>
  );
}
