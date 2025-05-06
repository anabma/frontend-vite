import { Input, Button} from "@heroui/react";
import Section from "@/components/layout/Section";
import useUserStore from "@/store/useUserStore";


export default function MyAccount() {
    const { user } = useUserStore();
    

    return (
        <Section>
            <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex flex-col items-center justify-center gap-4 border-solid border-small max-w-44 max-h-44 p-5 mr-2">
            <img 
                src="/Players_icon.png"
                // src={user?.organization?.logo}
                alt={user?.fullName || "User Avatar"}
                className="w-20"/>
            <Button className="bg-green-600 text-white">
                Välj profilbild
            </Button>
            </div>
            <div className="flex flex-col gap-3 md: w-full">
                <p className="font-semibold ">Namn</p>
                <Input
                isDisabled
                className=""
                defaultValue={user?.fullName}
                // label="Namn"
                type="text"
                />
                <p className="font-semibold ">Email</p>
                <Input
                    isDisabled
                    className=""
                    defaultValue={user?.email}
                    // label="Email"
                    type="email"
                    />
                <p className="font-semibold">Inloggning</p>
                <Button className="bg-blue-500 text-white">
                    <img src="/g_logo.svg" alt="Google logo" className="w-6"/>
                    Konto kopplat till Google
                </Button>
                <Button className="bg-green-600 text-white">
                    Gå till Learnifier
                </Button>
                </div>
            </div>
        </Section>
    );
}