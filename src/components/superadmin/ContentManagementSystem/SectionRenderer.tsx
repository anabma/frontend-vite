import { ButtonGroup, Button } from "@heroui/react";
import { IconfigBackendSection } from "@/types/configBackend";
import { useState } from "react";
import PopUpInput from "./PopupInputField";

interface SectionRendererProps {
    page: string;
    section: IconfigBackendSection;
    onSave: () => void;
}
export default function SectionRenderer({ page, section, onSave }: SectionRendererProps) {
    const [editPage, setEditPage] = useState(false);
    const [content, setContent] = useState("");
    const [label, setLabel] = useState("");
    const [titleOrText, setTitleOrText] = useState("");

    const handleCancel = () => {
        setEditPage(false);
        setTitleOrText("");
    };

    const fetchContent = async (str: string) => {
        try {
            const response = await fetch(`http://localhost:3000/pages/${page}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                // credentials: "include",
                body: JSON.stringify({
                    titleOrText: str,
                    id: section.id
                }),
            });

            if (response.ok) {
                const { data } = await response.json();
                return data;
            }
        } catch (error) {
            console.error("Error: ", error);
        }
    }
    return (
        <div className="mt-4 p-4 border rounded bg-gray-50 flex flex-col text-center">
            <h4>{page + " - " + section.id + (titleOrText ? " - " + titleOrText : "")}</h4>
            {!editPage ? (<ButtonGroup>
                <Button
                    color="primary"
                    onPress={async () => {
                        setTitleOrText("text");
                        setLabel(`Ändrar ${section.id} texten på ${page}`);
                        const data = await fetchContent("text");
                        setContent(data);
                        setEditPage(true);
                    }}
                >
                    Content
                </Button>
                <Button
                    color="primary"
                    onPress={async () => {
                        setTitleOrText("title")
                        setLabel(`Ändrar ${section.id} titeln på ${page}`);
                        const data = await fetchContent("title");
                        setContent(data);
                        setEditPage(true);
                    }}
                >
                    Title
                </Button>
            </ButtonGroup>) : (
                <PopUpInput
                    onCancel={handleCancel}
                    onSave={onSave}
                    sectionId={section.id}
                    titleOrText={titleOrText}
                    page={page}
                    label={label}
                    content={content}
                />
            )}
        </div>
    );
}