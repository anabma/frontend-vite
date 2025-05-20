import Index from "@/pages/Index";
import Spelarutbildningsplan from "@/pages/frontpage/Spelarutbildningsplan";
import FragorSvar from "@/pages/frontpage/FragorSvar";
import About from "@/pages/frontpage/About";
import Terms from "@/pages/Terms";
import Contact from "@/pages/frontpage/Contact";
import FreeMaterial from "@/pages/frontpage/FreeMaterial";
import Login from "@/pages/auth/Login";
import Onboarding from "@/pages/auth/Onboarding";
import PaymentPage from "@/pages/payment/PaymentPage";
import PaymentSuccess from "@/pages/payment/PaymentSuccess";
import Register from "@/pages/auth/Register";

export const publicRoutes = [
  { index: true, element: <Index /> },
  { path: "spelarutbildningsplan", element: <Spelarutbildningsplan /> },
  { path: "contact", element: <Contact /> },
  { path: "faq", element: <FragorSvar /> },
  { path: "about", element: <About /> },
  { path: "terms", element: <Terms /> },
  { path: "free-resources", element: <FreeMaterial /> },

  { path: "/login", element: <Login /> },
  { path: "/onboarding", element: <Onboarding /> },
  { path: "/register", element: <Register /> },

  { path: "payment-page", element: <PaymentPage /> },
  { path: "payment-success", element: <PaymentSuccess /> },
];
