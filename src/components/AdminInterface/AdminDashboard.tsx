import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import UserListItem from "./UserListItem";

export default function AdminDashboard() {
  return (
    <div>
      <h1>Tränare</h1>

      <div className="flex">
        <p>Lägg till tränare</p>
        <Input isRequired className="max-w-xs" label="Name " type="text" />
        <Input isRequired className="max-w-xs" label="Email" type="email" />
        <Button>Lägg till</Button>
      </div>

      <UserListItem />
      <UserListItem />
      <UserListItem />
      <UserListItem />
    </div>
  );
}
