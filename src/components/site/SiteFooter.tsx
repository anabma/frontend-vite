import { Link } from "@heroui/react";

export default function Footer() {
  return (
    <div className="site-footer grid grid-cols-3 gap-10 bg-green-700 text-white p-10 place-items-center">
      <div className="flex flex-col">
        <div className="font-semibold">The Players Academy</div>
      </div>

      <div className="flex flex-col">
        <Link color="foreground" href="/about" underline="hover">
          Om Oss
        </Link>
        <Link color="foreground" href="/terms" underline="hover">
          Villkor
        </Link>
        <Link color="foreground" href="/fragor-svar" underline="hover">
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
        <Link color="foreground" href="/gratis-material" underline="hover">
          Gratis material
        </Link>
      </div>
    </div>
  );
}
