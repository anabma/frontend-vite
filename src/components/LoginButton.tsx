import {
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Button,
} from "@heroui/react";

export default function LoginButton() {
  return (
    <Dropdown>
      <DropdownTrigger>
        <Button variant="bordered" className="ml-auto">
          Login
        </Button>
      </DropdownTrigger>
      <DropdownMenu aria-label="Static Actions">
        <DropdownItem key="copy" href="/dashboard/user">
          Din profil
        </DropdownItem>
        <DropdownItem key="new">Inställningar</DropdownItem>
        <DropdownItem key="edit">Hantera konto</DropdownItem>
        <DropdownItem key="delete" className="text-danger" color="danger">
          Logga ut
        </DropdownItem>
      </DropdownMenu>
    </Dropdown>
  );
}
