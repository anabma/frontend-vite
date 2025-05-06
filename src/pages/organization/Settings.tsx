import { Input } from "@heroui/react";
import Section from "@/components/layout/Section";
import ColorCircle from "@/components/organization/ColorCircle";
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

  const handleSaveDescription = (newDescription: string) => {
    setDescription(newDescription);
  };

  const handleSaveSettings = async () => {
    if (selectedImage) {
      const formData = new FormData();
      formData.append("image", selectedImage);
      const URL = `${import.meta.env.VITE_BACKEND_URL}/orgprofiles/upload/${organizationId}`;
      console.log(URL);
      const response = await fetch(URL, {
        method: "POST",
        body: formData,
      });

      if (response.ok) {
        console.log("Introtext sparad!");
      }
    }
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
            defaultValue="Hammarby IF"
            variant="bordered"
            radius="sm"
          />
          <Input
            label="Email för kontakt"
            labelPlacement="outside"
            isDisabled
            defaultValue="erikandersson@gmail.com"
            title="Du kan inte ändra din e-postadress."
            type="email"
            variant="bordered"
            radius="sm"
            className="mb-4"
          />
        </div>

        <div className="flex flex-col gap-2">
          <p>Bakgrundsfärg</p>
          <ColorCircle />
          <p>Accentfärg</p>
          <ColorCircle />
        </div>
      </div>

      <div>
        <ImageUpload
          selectedImage={selectedImage}
          setSelectedImage={setSelectedImage}
        />
      </div>

      <div className="w-full mt-4">
        {/* <DescriptionEditor onSave={handleSaveDescription} /> */}
      </div>
      <Button onPress={handleSaveSettings}>Spara inställningar</Button>
    </Section>
  );
}
