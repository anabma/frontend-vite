import { Button } from "@heroui/react"

export interface OrgProfileProps {

    introText: string,
    colors?: string,
    logo: string
}

export default function WelcomeUser ({logo, introText}: OrgProfileProps) {

    return (
        <div>
            <h2>föreningsnamn</h2>
            <div>
                <img src={logo} alt="deras logga" />
                <h3>välkomna !</h3>
                <p>{introText}</p>
            </div>
            <div>
                <Button>Våra lag</Button>
                <Button>Våra tränare</Button>
            </div>
        </div>
    )
}