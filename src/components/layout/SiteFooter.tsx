import { Link } from "@heroui/react";

import Logo from "@/assets/logo_01.svg";

export default function Footer() {
  return (
    <div className="site-footer gap-10 flex justify-around bg-branding1 text-white p-10 place-items-center">
      <div className="hidden sm:flex flex-row items-center gap-6">
        <img src={Logo} alt="logga" className="w-full max-w-[45px]" />
        <div className="font-semibold">The Players Academy</div>
      </div>

      <div className="flex gap-7 text-center items-center">
        <Link color="foreground" href="/faq" underline="hover">
          Frågor & Svar
        </Link>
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
