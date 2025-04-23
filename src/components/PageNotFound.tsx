import { title } from "./primitives";

export default function Page () {

    return (
        <div className="flex flex-col">
            <p className={title()}>404</p>
            <p className={title()}>Page Not Found :{"("}</p>
        </div>
    )
}