import { useState } from "react";
import { DescriptionEditorProps } from "@/types";
import { Button } from "@heroui/react";

export default function DescriptionEditor({
  initialValue = "",
  onSave,
}: DescriptionEditorProps) {
  const [description, setDescription] = useState<string>(initialValue);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
  };

  const handleSave = () => {
    onSave(description);
  };

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="description" className="font-semibold">
        Föreningspresentation
      </label>

      <textarea
        id="description"
        value={description}
        onChange={handleChange}
        className="border border-gray-300 rounded-lg p-3 h-40 resize-y"
        placeholder="Skriv din text här..."
      />

      <Button
        className="w-fit text-white self-end"
        color="success"
        onPress={handleSave}
      >
        Spara uppgifter
      </Button>
    </div>
  );
}
