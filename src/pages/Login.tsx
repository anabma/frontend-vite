import { title } from "@/components/primitives";
import SwitchUser from "@/components/testing/SwitchUser";

export default function Page() {

    return (
        <div className="flex flex-col gap-10">
            <h1 className={title()}>Choose what role to log in as</h1>
            <SwitchUser />
        </div>
    );
}