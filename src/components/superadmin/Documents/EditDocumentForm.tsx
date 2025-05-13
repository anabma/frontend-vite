import { Form, Input, Textarea, Button } from "@heroui/react";
import { useForm } from "react-hook-form";

import { useApi } from "@/services/useApi";
import GeneralModal from "@/components/common/Modal";
import { EditDocumentWithFormProps, FormData } from "@/types";

export default function EditDocumentForm({
  modalRef,
  documentData,
}: EditDocumentWithFormProps) {
  const api = useApi();

  const { register, handleSubmit, reset } = useForm<FormData>({
    defaultValues: documentData,
  });

  //UPDATE
  const { mutate: updateDocument } = api.documents.useUpdate({
    onSuccess: () => {
      modalRef.current?.close();
      reset();
    },
    onError: (error) => {
      console.error("Failed to update document:", error);
    },
  });

  const onsubmit = (formData: FormData) => {
    updateDocument({
      id: documentData.id,
      data: formData,
    });
    // }
    reset();
  };

  return (
    <GeneralModal ref={modalRef} title="Redigera dokument">
      {(data) => (
        <Form
          className="w-full flex flex-col gap-4 "
          onSubmit={handleSubmit(onsubmit)}
        >
          <div className="flex w-full gap-10">
            <div className="flex flex-col w-3/4 gap-3">
              <Input
                label="Titel"
                labelPlacement="outside"
                placeholder="Enter title"
                required={true}
                {...register("title")}
              />
              <Input
                label="Ladda upp fil"
                labelPlacement="outside"
                placeholder="Enter file URL"
                required={true}
                {...register("fileURL")}
              />
              <Textarea
                label="Beskrivning"
                labelPlacement="outside"
                placeholder="Enter your description"
                required={true}
                {...register("description")}
              />
            </div>
            <div className="flex flex-col items-end h-full gap-3 pt-5">
              <div className="w-48 h-36 bg-gray-100 rounded-2xl"></div>
              <Input
                label="Ladda upp bild"
                labelPlacement="outside"
                placeholder="Enter img URL"
                {...register("imgURL")}
              />
            </div>
          </div>
          <div className="flex flex-row justify-end w-full">
            <Button type="submit" color="success">
              Spara ändringar
            </Button>
          </div>
        </Form>
      )}
    </GeneralModal>
  );
}
