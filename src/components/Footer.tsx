import { Link } from "@heroui/react"

export default function Footer() {

    return (
        <div className="grid grid-cols-4 gap-10 bg-slate-400 p-10 place-items-center mt-16">
        <Link href="/register" color="foreground" underline="hover">
            Vanliga Frågor
        </Link>
        <Link href="#" color="foreground" underline="hover">
            Kontakta Oss
        </Link>
        <Link href="#" color="foreground" underline="hover">
            Ditt konto
        </Link>
        <Link href="#" color="foreground" underline="hover">
            Lorem
        </Link>
        {/* <Link href="#" underline="hover">
            Focus
        </Link> */}
        </div>
    )
}