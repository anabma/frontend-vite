import { Button } from "@heroui/react";

import { IOrgProfile } from "@/types";

export default function WelcomeUser({ logo, introText }: IOrgProfile) {
  return (
    <div>
      <h2>föreningsnamn</h2>
      <div>
        <img alt="deras logga" src={logo} />
        <h3>välkomna !</h3>
        <p>{introText}</p>
      </div>
      <div>
        <Button>Våra lag</Button>
        <Button>Våra tränare</Button>
      </div>
    </div>
  );
}
