import { Outlet } from "react-router-dom";

import Header from "@/components/layout/SiteHeader";
import Footer from "@/components/layout/SiteFooter";

export default function Layout() {
  return (
    <div className="relative flex flex-col h-screen">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
