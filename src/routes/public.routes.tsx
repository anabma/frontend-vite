import Index from "@/pages/Index";
import Spelarutbildningsplan from "@/pages/frontpage/Spelarutbildningsplan";
import Faq from "@/pages/frontpage/Faq";
import Contact from "@/pages/frontpage/Contact";
import FreeMaterial from "@/pages/frontpage/FreeMaterial";
import Login from "@/pages/auth/Login";
import Onboarding from "@/pages/auth/Onboarding";

export const publicRoutes = [
  { index: true, element: <Index /> },
  { path: "spelarutbildningsplan", element: <Spelarutbildningsplan /> },
  { path: "contact", element: <Contact /> },
  { path: "faq", element: <Faq /> },
  { path: "free-resources", element: <FreeMaterial /> },

  { path: "/login", element: <Login /> },
  { path: "/onboarding", element: <Onboarding /> },
];
