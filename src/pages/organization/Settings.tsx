import { useState, useEffect } from "react";
import { Input, Button, addToast } from "@heroui/react";

import Section from "@/components/layout/Section";
import ImageUpload from "@/components/organization/ImageUpload";
import DescriptionEditor from "@/components/organization/DescriptionEditor";
import useUserStore from "@/store/useUserStore";
import { useApi } from "@/services/useApi";

export default function Page() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { user, setUser } = useUserStore();
  const api = useApi();

  const organizationId = user?.organization?.id;

  useEffect(() => {
    if (user?.organization?.profile?.introText) {
      setDescription(user.organization.profile.introText);
    }
  }, [user?.organization?.profile?.introText]);

  const { mutate: uploadLogo } = api.organizations.useUploadLogo();
  // const { refetch: refetchUser } = api.users.useMe();

  const handleSaveSettings = async () => {
    setIsLoading(true);

    if (!organizationId) {
      addToast({
        title: "Error",
        description: "Föreningens ID kunde inte hittas",
        color: "danger",
      });

      return;
    }

    // Check if file is selected
    if (
      selectedImage === null &&
      description === user?.organization?.profile?.introText
    ) {
      addToast({
        title: "Finns inget att spara",
        color: "warning",
      });

      return;
    }

    setIsLoading(true);

    try {
      const logo = uploadLogo(
        {
          orgId: organizationId!,
          file: selectedImage as File,
          introText: description,
        },
        {
          onSuccess: (result) => {
            console.log("Successfully uploaded image");
            addToast({
              title: "Inställningar sparade",
              timeout: 3000,
              icon: "mingcute:check-circle-fill",
            });
            setSelectedImage(null);

            if (user && result.data) {
              const updatedUser = { ...user };

              if (
                updatedUser.organization &&
                updatedUser.organization.profile
              ) {
                updatedUser.organization.profile = {
                  ...updatedUser.organization.profile,
                  logo: result.data.logo,
                  introText: result.data.introText,
                };
                setUser(updatedUser);
              }
            }
            setIsLoading(false);
          },
          onError: (error) => {
            addToast({
              title: "Misslyckades att spara inställningar",
              timeout: 3000,
              color: "danger",
            });
            console.error("Failed to update settings:", error);
          },
          onSettled: () => {
            setIsLoading(false);
          },
        }
      );

      console.log(logo);
    } catch (error) {
      console.error("Error updating settings:", error);
      setIsLoading(false);
    }
  };

  return (
    <Section
      classes={{ innerContainer: "flex justify-between flex-wrap gap-4" }}
    >
      <div className="w-full sm:w-auto">
        <h1 className="text-4xl sm:text-2xl md:text-3xl mb-4">
          Föreningsinställningar
        </h1>

        <div className="flex flex-col gap-4">
          <Input
            label="Föreningsnamn"
            labelPlacement="outside"
            type="text"
            isDisabled
            defaultValue={user?.organization?.name}
            variant="bordered"
            radius="sm"
          />
          <Input
            label="Email för kontakt"
            labelPlacement="outside"
            type="email"
            isDisabled
            defaultValue={user?.email}
            variant="bordered"
            radius="sm"
            className="mb-4"
          />
        </div>
      </div>

      <div>
        <ImageUpload
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
          currentLogo={user?.organization?.profile?.logo}
        />
      </div>

      <div className="w-full mt-4">
        <DescriptionEditor
          onChange={setDescription}
          initialValue={user?.organization?.profile.introText || ""}
        />
      </div>
      <Button
        color="success"
        className="text-white"
        onPress={handleSaveSettings}
        isLoading={isLoading}
        isDisabled={isLoading || !organizationId}
      >
        Spara inställningar
      </Button>
    </Section>
  );
}
