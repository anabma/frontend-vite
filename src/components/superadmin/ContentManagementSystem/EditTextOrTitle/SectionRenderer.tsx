import { ButtonGroup, Button } from "@heroui/react";
import { IConfigBackendSection } from "@/types/configBackend";
import { useState } from "react";
import UpdateSection from "@/components/superadmin/ContentManagementSystem/EditTextOrTitle/UpdateSection";

interface SectionRendererProps {
    page: string;
    section: IConfigBackendSection;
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
            const response = await fetch(`${import.meta.env.VITE_API_URL}/pages/${page}?content=${str}&id=${section.id}`, {
                method: "GET",
                headers: {
                    "Content-Type": "application/json",
                }
            });
            const { data } = await response.json();
            return data;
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
                    Text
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
                <UpdateSection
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