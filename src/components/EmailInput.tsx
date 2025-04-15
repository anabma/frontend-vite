import { Input } from "@heroui/react";
import { Button } from "@heroui/react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";


export default function EmailInput() {

    const [email, setEmail] = useState<string | null>("");
    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/register", { state: { email } });
    }

    return (
        <div className="flex justify-center items-center mb-16">
            <Input
                className="max-w-xs"
                defaultValue=""
                label="Email"
                type="email"
                onChange={(e) => setEmail(e.target.value)}
            />
            <Button onPress={handleClick}>Gå till register</Button>
        </div>
    )
}