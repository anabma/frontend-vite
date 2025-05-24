import type { GeneralModalRef } from "@/components/common/Modal";

import { useRef } from "react";
import { Button } from "@heroui/react";

import Section from "@/components/layout/Section";
import DocumentCard from "@/components/superadmin/Documents/DocumentCard";
import { useApi } from "@/services/useApi";
import AddingDocumentForm from "@/components/superadmin/Documents/AddingDocumentForm";

export default function Page() {
  const api = useApi();
  const modalRef = useRef<GeneralModalRef>(null);

  //READ
  const {
    data: docResponse,
    isLoading,
    isError,
    error,
  } = api.documents.useList();

  if (isLoading) return <>Laddar dokument...</>;
  if (isError) return <>Fel: {error.message}</>;

  const document = docResponse?.data || [];

  //-------------------------------------------

  //Öppna modal för lägga till dokument
  const openModalForAdding = () => {
    modalRef.current?.open();
  };
  //---------------------------

  return (
    <Section>
      <h1>Hantera dokument</h1>

      <div className="flex justify-end mb-3">
        <Button className="bg-green-600" onPress={openModalForAdding}>
          + Lägg till dokument
        </Button>
      </div>
      <article className="flex flex-col gap-3">
        {document.map((doc) => (
          <DocumentCard
            key={doc.id}
            title={doc.title}
            description={doc.description}
            fileURL={doc.fileURL}
            id={doc.id}
            imgURL={doc.imgURL}
          />
        ))}
      </article>
      <AddingDocumentForm modalRef={modalRef} />
    </Section>
  );
}
