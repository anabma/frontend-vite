import { Button, ButtonGroup } from "@heroui/react";
import { title } from "@/components/primitives";
import { useNavigate } from "react-router-dom";

export default function Page() {

    const navigate = useNavigate();

    return (
        <div className="flex flex-col gap-10">
            <h1 className={title()}>Choose what role to log in as</h1>
            <ButtonGroup>
                <Button onPress={() => alert("Under construction :)")}>Superadmin</Button>
                <Button onPress={() => navigate("/dashboard/admin")}>Admin</Button>
                <Button onPress={() => navigate("/dashboard/user")}>User{" (Trainer)"}</Button>
            </ButtonGroup>
        </div>
    );
}