import { useState } from "react";
import { Button } from "@heroui/react";
import { ImageUploadProps } from "@/types";

const validTypes = ["image/jpeg", "image/png"];

export default function ImageUpload({
  selectedImage,
  setSelectedImage,
}: ImageUploadProps) {
  const [preview, setPreview] = useState<string | null>(null);
  const [fileFormatStatus, setFileFormatStatus] = useState<
    "ok" | "error" | null
  >(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (validTypes.includes(file.type)) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setFileFormatStatus("ok");
    } else {
      setFileFormatStatus("error");
      setSelectedImage(null);
      setPreview(null);
    }
  };

  const resetImage = () => {
    setSelectedImage(null);
    setPreview(null);
    setFileFormatStatus(null);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <h4 className="text-lg font-semibold">Logga</h4>

      {preview ? (
        <div className="border p-8 rounded-md">
          <img
            src={preview}
            alt="Preview"
            className="w-32 h-32 rounded-full object-cover"
          />
        </div>
      ) : (
        <div className="p-16 rounded-md bg-gray-200 flex items-center justify-center text-gray-500">
          Ingen bild vald
        </div>
      )}

      <p
        className={`text-sm ${
          fileFormatStatus === "error" ? "text-red-500" : "text-black"
        }`}
      >
        {fileFormatStatus === "error"
          ? "❌ Fel filformat! Använd JPG eller PNG."
          : "Filformat: JPG eller PNG"}
      </p>

      <div className="flex gap-4">
        <label className="cursor-pointer bg-[#016fee] text-white p-2 rounded-xl text-md">
          {selectedImage ? "Ändra bild" : "Ladda upp bild"}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            className="hidden"
          />
        </label>

        <Button color="danger" className="text-white" onPress={resetImage}>
          Ta bort
        </Button>
      </div>
    </div>
  );
}
