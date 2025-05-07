import { Input, Button} from "@heroui/react";
import { useRef } from "react";
import useUserStore from "@/store/useUserStore";
import { avatars } from "@/config/avatar";
import { useApi } from "@/services/useApi";
import GeneralModal, { GeneralModalRef } from "../common/Modal";
import { IUser } from "@/types";


export default function MyAccount() {
    const { user, setUser } = useUserStore();
    const modalRef = useRef<GeneralModalRef>(null);
    const api = useApi();

    const {
        data: userData
    } = api.users.useList(user ? { id: user.id } : undefined)

    const { mutate: updateProfileImage } = api.users.useUpdate({
        onSuccess: (updatedUser: any) => {
            setUser(updatedUser.data as IUser);
            modalRef.current?.close();
            console.log("Successfully updated profile image", updatedUser)
        },
        onError: (error) => {
            console.error("Failed to update profile image", error)
        }
    })
    const handleAvatarSelect = (img: string) => {
        if(!user) return null;

        updateProfileImage({ 
            id: user.id, 
            data: { profileImage: img },
        });
    };

    const avatarOptions = [
        user?.organization?.profile.logo,
        ...avatars,
    ].filter(Boolean) as string[];

    const fullName = `${user?.firstName ?? ""} ${user?.lastName ?? ""}`.trim();

    return (
            <div className="flex flex-col gap-4 md:flex-row">
            <div className="flex flex-col items-center justify-center gap-4 border-solid border-small max-w-44 max-h-44 p-5 mr-2">
            <img 
                src={user?.profileImage || user?.organization?.profile.logo}
                alt={fullName || "User Avatar"}
                className="w-20 rounded-full"/>
            <Button className="bg-green-600 text-white"
            onPress={() => modalRef.current?.open()}>
                Välj profilbild
            </Button>
            </div>
            <div className="flex flex-col gap-3 md: w-full">
                <p className="font-semibold ">Namn</p>
                <Input
                isDisabled
                className=""
                defaultValue={fullName}
                type="text"
                />
                <p className="font-semibold ">Email</p>
                <Input
                    isDisabled
                    className=""
                    defaultValue={user?.email}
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
                <GeneralModal ref={modalRef} title="Välj en profilbild">
                    {() => (
                        <div className="flex flex-wrap gap-4 justify-center p-4">
                            {avatarOptions.map((avatar, index) => (
                                <div key={index} className="flex flex-col items-center">
                                    <img
                                        src={avatar}
                                        alt={`Avatar ${index}`}
                                        className="w-20 h-20 rounded-full cursor-pointer hover:ring-2 hover:ring-red-800"
                                        onClick={() => handleAvatarSelect(avatar)}
                                    />
                                    {avatar === user?.organization?.profile.logo && (
                                        <span className="text-xs text-gray-500">Föreningens logga</span>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}
                </GeneralModal>
            </div>
    );
}