import { useState } from "react";
import { Button } from "@heroui/react";

const validTypes = ["image/jpeg", "image/png"];

export default function ImageUpload() {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [fileFormatStatus, setFileFormatStatus] = useState<"ok" | "error">(
    "ok"
  );

  const resetImage = () => {
    setSelectedImage(null);
    setPreview(null);
    setFileFormatStatus("ok");
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (validTypes.includes(file.type)) {
      setSelectedImage(file);
      setPreview(URL.createObjectURL(file));
      setFileFormatStatus("ok");
    } else {
      resetImage();
      setFileFormatStatus("error");
    }
  };

  return (
    <div className="flex flex-col items-center gap-">
      <h4>Logga</h4>
      {preview ? (
        <div className="border p-12 rounded-md">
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

      <p className={fileFormatStatus === "ok" ? "text-black" : "text-red-500"}>
        {fileFormatStatus == "ok"
          ? "Filformat: JPG, PNG"
          : "Fel filformat! Använd: JPG, PNG"}
      </p>

      <div className="flex gap-4">
        <label className="cursor-pointer bg-[#1ac964] text-white p-2 rounded-xl text-md">
          Ladda upp bild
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
