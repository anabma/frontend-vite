import { Link } from "@heroui/react";

export default function Footer() {
  return (
    <div className="grid grid-cols-4 gap-10 bg-slate-400 p-10 place-items-center mt-16">
      <Link color="foreground" href="/register" underline="hover">
        Vanliga Frågor
      </Link>
      <Link color="foreground" href="#" underline="hover">
        Kontakta Oss
      </Link>
      <Link color="foreground" href="#" underline="hover">
        Ditt konto
      </Link>
      <Link color="foreground" href="#" underline="hover">
        Lorem
      </Link>
      {/* <Link href="#" underline="hover">
            Focus
        </Link> */}
    </div>
  );
}
