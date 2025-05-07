import { Input } from "@heroui/react";
import Section from "@/components/layout/Section";
import ImageUpload from "@/components/organization/ImageUpload";
import DescriptionEditor from "@/components/organization/DescriptionEditor";
import { useState } from "react";
import useUserStore from "@/store/useUserStore";
import { Button } from "@heroui/react";

export default function Page() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [description, setDescription] = useState("");
  const { user } = useUserStore();
  const organizationId = user?.organizationId;

  const handleSaveSettings = async () => {
    const formData = new FormData();

    if (selectedImage) {
      formData.append("image", selectedImage);
    }

    formData.append("introText", description);

    const URL = `${import.meta.env.VITE_BACKEND_URL}/orgprofiles/upload/${organizationId}`;

    const response = await fetch(URL, {
      method: "POST",
      body: formData,
    });
  };

  return (
    <Section
      classes={{ innerContainer: "flex justify-between flex-wrap gap-4" }}
    >
      <div className="w-full sm:w-auto">
        <h2 className="text-4xl sm:text-2xl md:text-3xl mb-4">
          Föreningsinställningar
        </h2>

        <div className="flex flex-col gap-4">
          <Input
            label="Föreningsnamn"
            labelPlacement="outside"
            type="föreningsnamn"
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
        />
      </div>

      <div className="w-full mt-4">
        <DescriptionEditor onChange={setDescription} />
      </div>
      <Button
        color="success"
        className="text-white"
        onPress={handleSaveSettings}
      >
        Spara inställningar
      </Button>
    </Section>
  );
}
