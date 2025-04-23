import { Outlet } from "react-router-dom";

import Header from "@/components/site/SiteHeader/index";
import Footer from "@/components/site/SiteFooter";

export default function Layout() {
  return (
    <div className="relative flex flex-col h-screen">
      <Header />
      <main className="container mx-auto max-w-7xl pt-16 px-6 flex-grow">
        <div className="flex flex-col items-center justify-center gap-4 py-8 md:py-10">
          <div className="inline-block max-w-lg text-center justify-center">
            <Outlet />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
