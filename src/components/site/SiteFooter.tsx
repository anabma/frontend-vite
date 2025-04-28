import { Link } from "@heroui/react";

export default function Footer() {
  return (
    <div className="site-footer grid grid-cols-3 gap-10 bg-green-700 text-white p-10 place-items-center mt-16">
      <div className="flex flex-col">
        <div className="font-semibold">The Players Academy</div>
      </div>

      <div className="flex flex-col">
        <Link color="foreground" href="#" underline="hover">
          Om Oss
        </Link>
        <Link color="foreground" href="#" underline="hover">
          Villkor
        </Link>
        <Link color="foreground" href="#" underline="hover">
          Frågor & Svar
        </Link>
      </div>

      <div className="flex flex-col">
        <Link color="foreground" href="#" underline="hover">
          Vår Spelarutbildningsplan
        </Link>
        <Link color="foreground" href="/free-material" underline="hover">
          Gratis material
        </Link>
      </div>
    </div>
  );
}
