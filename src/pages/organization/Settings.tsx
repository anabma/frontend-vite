import { Input } from "@heroui/react";
import Section from "@/components/layout/Section";
import ColorCircle from "@/components/organization/ColorCircle";
import ImageUpload from "@/components/organization/ImageUpload";
import DescriptionEditor from "@/components/organization/DescriptionEditor";
import { useCallback } from "react";

export default function Page() {
  const handleSaveDescription = useCallback((newDescription: string) => {
    console.log("Data sparad", newDescription);
  }, []);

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
        <ImageUpload />
      </div>

      <div className="w-full mt-4">
        <DescriptionEditor onSave={handleSaveDescription} />
      </div>
    </Section>
  );
}
