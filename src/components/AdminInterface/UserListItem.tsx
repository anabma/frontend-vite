import { Button } from "@heroui/react";

export default function UserListItem() {
  return (
    <li className="border-2 list-none flex items-center justify-between">
      <div>
        <h6>Kalle Persson</h6>
        <p>kalle.persson@mejla.se</p>
      </div>
      <div className="flex">
        <p>Lag:</p>
        <ul className="flex gap-2">
          <li>Flickor 2018,</li>
          <li>Pojkar 2011</li>
        </ul>
      </div>
      <Button>Se profil</Button>
    </li>
  );
}
