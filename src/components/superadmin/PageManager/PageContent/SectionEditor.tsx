import { useState, useEffect } from "react";
import { Card, Button, Input, Textarea, addToast } from "@heroui/react";

import { useApi } from "@/services/useApi";

interface SectionEditorProps {
  pageId: string;
  sectionId?: string;
  section?: any;
  mode: "create" | "edit";
  onSave: (data?: any) => void;
  onDelete?: () => void;
  onCancel: () => void;
}

export default function SectionEditor({
  pageId,
  sectionId,
  section,
  mode,
  onSave,
  onDelete,
  onCancel,
}: SectionEditorProps) {
  const api = useApi();

  // State for form fields
  const [id, setId] = useState("");
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const { mutate: updateSection } = api.pages.useUpdatePageSection();

  // For edit mode, load content from API
  useEffect(() => {
    if (mode === "edit" && sectionId) {
      // Initialize with section data if available
      if (section) {
        setId(section.id || "");
        setTitle(section.title || "");
        setText(section.text || "");
      }

      // If in edit mode, we might need to fetch the actual content
      const fetchContent = async () => {
        try {
          // Get title content
          const titleContent = await api.pages
            .usePageContent(pageId, sectionId, "title")
            .refetch();

          // Get text content
          const textContent = await api.pages
            .usePageContent(pageId, sectionId, "text")
            .refetch();

          if (titleContent.data) setTitle(titleContent.data);
          if (textContent.data) setText(textContent.data);
        } catch (error) {
          console.error("Error fetching content:", error);
        }
      };

      fetchContent();
    }
  }, [mode, pageId, sectionId, section, api.pages]);

  // Update section mutation
  const handleSave = async () => {
    setLoading(true);

    if (mode === "create") {
      // Save as new section
      onSave({
        sectionId: id,
        title,
        text,
      });
    } else {
      // Update title with options
      updateSection(
        {
          page: pageId,
          sectionId: sectionId!,
          update: {
            content: "title",
            updatedData: title,
          },
        },
        {
          onSuccess: () => {
            addToast({
              title: "Uppdaterad",
              description: "Sektionen har uppdaterats",
              color: "success",
              timeout: 5000,
            });

            // Now update the text
            updateSection(
              {
                page: pageId,
                sectionId: sectionId!,
                update: {
                  content: "text",
                  updatedData: text,
                },
              },
              {
                onSuccess: () => {
                  // Only call onSave after both updates are complete
                  onSave();
                },
                onError: (error) => {
                  console.error("Error updating section text:", error);
                  addToast({
                    title: "Fel",
                    description: "Kunde inte uppdatera sektionens text",
                    color: "danger",
                    timeout: 5000,
                  });
                },
              }
            );
          },
          onError: (error) => {
            console.error("Error updating section title:", error);
            addToast({
              title: "Fel",
              description: "Kunde inte uppdatera sektionens titel",
              color: "danger",
              timeout: 5000,
            });
          },
        },
      );
    }

    setLoading(false);
  };

  return (
    <Card className="p-6">
      <h3 className="text-lg font-bold mb-4">
        {mode === "create"
          ? "Skapa ny sektion"
          : `Redigera sektion: ${sectionId}`}
      </h3>

      <div className="flex flex-col gap-4">
        {mode === "create" && (
          <Input
            isRequired
            label="Sektion ID"
            placeholder="Ange ett unikt ID för sektionen"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
        )}

        <Input
          isRequired
          label="Titel"
          placeholder="Sektionens titel"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <Textarea
          label="Text"
          placeholder="Sektionens innehåll"
          value={text}
          minRows={5}
          onChange={(e) => setText(e.target.value)}
        />

        <div className="flex justify-end gap-2 mt-4">
          <Button color="danger" variant="light" onPress={onCancel}>
            Avbryt
          </Button>

          {mode === "edit" && onDelete && (
            <Button color="danger" onPress={onDelete}>
              Ta bort
            </Button>
          )}

          <Button
            color="primary"
            isLoading={loading}
            isDisabled={mode === "create" ? !id || !title : !title}
            onPress={handleSave}
          >
            {mode === "create" ? "Skapa" : "Spara ändringar"}
          </Button>
        </div>
      </div>
    </Card>
  );
}
