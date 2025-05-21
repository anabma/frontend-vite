import { useRef } from "react";
import { Input, Button } from "@heroui/react";

import useUserStore from "@/store/useUserStore";
import { avatars } from "@/config/avatar";
import { useApi } from "@/services/useApi";
import GeneralModal, { GeneralModalRef } from "@/components/common/Modal";
import { IUser } from "@/types";
import DefaultLogo from "@/assets/logo_02.svg";

export default function MyAccount() {
  const { user, setUser } = useUserStore();
  const modalRef = useRef<GeneralModalRef>(null);
  const api = useApi();

  const { mutate: updateProfileImage } = api.users.useUpdate({
    onSuccess: (updatedUser: any) => {
      setUser(updatedUser.data as IUser);
      modalRef.current?.close();
      console.log("Successfully updated profile image:", updatedUser);
    },
    onError: (error) => {
      console.error("Failed to update profile image:", error);
    },
  });

  const handleAvatarSelect = (img: string) => {
    if (!user?.id) {
      console.error("Cannot update profile - user ID is missing");
      return;
    }

    updateProfileImage({
      id: user.id,
      data: { profileImage: img },
    });
  };

  const profileImageSrc =
    user?.profileImage || user?.organization?.profile?.logo || DefaultLogo;

  let avatarOptions = [...avatars];

  // Only add organization logo if it exists and user has an organization
  if (user?.organization?.profile?.logo) {
    avatarOptions = [user.organization.profile.logo, ...avatarOptions];
  }

  return (
    <div className="flex flex-col gap-4 md:flex-row">
      <div className="flex flex-col items-center justify-center gap-4 border-solid border-small max-w-44 max-h-44 p-5 mr-2">
        <img
          src={profileImageSrc}
          alt={user?.fullName || "User Avatar"}
          className="w-20 rounded-full"
          onError={(e) => {
            e.currentTarget.src = avatars[0];
          }}
        />
        <Button
          className="bg-green-600 text-white"
          onPress={() => modalRef.current?.open()}
        >
          Välj profilbild
        </Button>
      </div>
      <div className="flex flex-col gap-3 md: w-full">
        <p className="font-semibold ">Namn</p>
        <Input
          isDisabled
          className=""
          defaultValue={user?.fullName}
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
          <img src="/g_logo.svg" alt="Google logo" className="w-6" />
          Konto kopplat till Google
        </Button>
        <Button className="bg-green-600 text-white">Gå till Learnifier</Button>
      </div>
      <GeneralModal ref={modalRef} title="Välj en profilbild">
        {() => (
          <div className="flex flex-wrap gap-4 justify-center p-4">
            {avatarOptions.map((avatar, index) => (
              <div key={index} className="flex flex-col items-center">
                <button onClick={() => handleAvatarSelect(avatar)}>
                  <img
                    src={avatar}
                    alt={`Avatar ${index}`}
                    className="w-28 h-28 rounded-full cursor-pointer hover:ring-2 hover:ring-red-800"
                  />
                </button>
                {avatar === user?.organization?.profile.logo && (
                  <span className="text-xs text-gray-500">
                    Föreningens logga
                  </span>
                )}
              </div>
            ))}
          </div>
        )}
      </GeneralModal>
    </div>
  );
}
