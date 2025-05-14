import { useRef, useState } from "react";
import { Button, Card } from "@heroui/react";

import EditDocumentForm from "./EditDocumentForm";

import { GeneralModalRef } from "@/components/common/Modal";
import { IDocument, FormData } from "@/types";

import defaultImage from "@/assets/images/tobias-flyckt-5yNJx9NO3Yc-unsplash.jpg";

export default function DocumentCard({
  id,
  title,
  description,
  fileURL,
  imgURL,
}: FormData) {
  const modalRef = useRef<GeneralModalRef>(null);
  const [documentData, setDocumentData] = useState<IDocument>({
    id,
    title,
    description,
    fileURL,
    imgURL,
  });

  //DELETE
  const handleDeleteDocument = async () => {
    try {
      const response = await fetch(`http://localhost:3000/documents/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        const errorData = await response.json();

        throw new Error(
          errorData.error || "Something went wrong while deleting"
        );
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  };

  //ÖPPNA MODAL FÖR REDIGERING
  const openModalForEditing = () => {
    modalRef.current?.open();
    setDocumentData({
      id,
      title,
      description,
      fileURL,
      imgURL,
    });
  };

  return (
    <>
      <Card key={id} className="p-6 gap-2">
        <div className="flex flex-col md:flex-row justify-between">
          <div className="flex-1">
            <h5>{title}</h5>
            <p className="line-clamp-5">{description}</p>
          </div>
          <div className="md:w-64 h-44 md:h-auto min-h-28 mt-6 md:mt-0">
            <img
              // src={imgURL || defaultImage}
              src={defaultImage}
              alt=""
              className="rounded-lg object-cover w-full h-40"
            />
          </div>
        </div>

        <div className="flex flex-row justify-between">
          <a href={fileURL}>
            <Button isIconOnly color="success" className=" rounded-full">
              <img
                src="/Download_icon.svg"
                alt="download-icon"
                className="w-6"
              />
            </Button>
          </a>

          <div className="flex gap-2 md:w-64">
            <Button
              onPress={openModalForEditing}
              className="bg-yellow-500 w-full"
            >
              Redigera
            </Button>
            <Button
              onPress={handleDeleteDocument}
              className="border-medium border-red-800 bg-white w-full"
            >
              Ta bort
            </Button>
          </div>
        </div>
      </Card>
      <EditDocumentForm modalRef={modalRef} documentData={documentData} />
    </>
  );
}
