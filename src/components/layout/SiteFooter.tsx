import { Link } from "@heroui/react";

import Logo from "@/assets/logo_01.svg";

export default function Footer() {
  return (
    <div className="site-footer grid grid-cols-2 sm:grid-cols-3 gap-10 bg-branding1 text-white p-10 place-items-center">
      <div className="hidden sm:flex flex-row items-center gap-6">
        <img src={Logo} alt="logga" className="w-full max-w-[100px]" />
        <div className="font-semibold">The Players Academy</div>
      </div>

      <div className="flex flex-col">
        <Link color="foreground" href="/about" underline="hover">
          Om Oss
        </Link>
        <Link color="foreground" href="/terms" underline="hover">
          Villkor
        </Link>
        <Link color="foreground" href="/faq" underline="hover">
          Frågor & Svar
        </Link>
      </div>

      <div className="flex flex-col">
        <Link
          color="foreground"
          href="/spelarutbildningsplan"
          underline="hover"
        >
          Vår Spelarutbildningsplan
        </Link>
        <Link color="foreground" href="/free-resources" underline="hover">
          Gratis material
        </Link>
      </div>
    </div>
  );
}
